// Checks the built site: run `npm run build` first.
import { test, before, after } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { startSite } from './server.mjs'

let site
before(async () => (site = await startSite('start', 3917)))
after(() => site?.stop())

const get = (path) => fetch(site.url + path, { redirect: 'manual' })

test('main pages load', async () => {
  const pages = ['/', '/articles', '/about', '/services', '/source', '/source/request', '/spotlights', '/contact', '/free-review', '/get-featured', '/privacy-policy', '/terms']
  for (const path of pages) {
    const res = await get(path)
    assert.equal(res.status, 200, path)
    assert.match(await res.text(), /<h1[\s>]/, `${path} has no main heading`)
  }
})

test('every article loads', async () => {
  const slugs = fs.readdirSync('content/articles')
  assert.ok(slugs.length > 0)
  for (const slug of slugs) assert.equal((await get(`/articles/${slug}`)).status, 200, slug)
})

test('search engine and share files are served', async () => {
  for (const path of ['/sitemap.xml', '/robots.txt', '/llms.txt', '/og/default-og.jpg', '/.well-known/security.txt']) {
    assert.equal((await get(path)).status, 200, path)
  }
})

test('the content editor is off on the live site', async () => {
  for (const path of ['/keystatic', '/keystatic/collection/articles', '/api/keystatic/tree']) {
    assert.equal((await get(path)).status, 404, path)
  }
})

test('security headers are set', async () => {
  const { headers } = await get('/')
  assert.equal(headers.get('x-frame-options'), 'DENY')
  assert.equal(headers.get('x-content-type-options'), 'nosniff')
  assert.match(headers.get('content-security-policy') ?? '', /frame-ancestors 'none'/)
})

test('the hiring test page is hidden', async () => {
  const page = await get('/hire')
  assert.equal(page.status, 200)
  const html = await page.text()
  assert.match(html, /<meta name="robots" content="noindex/)
  assert.match(html, /Tell us who you need/)
  assert.match(await (await get('/privacy-policy')).text(), /Hiring requests/)
  assert.ok(!(await (await get('/sitemap.xml')).text()).includes('/hire'), 'listed in the sitemap')
  for (const path of ['/', '/about', '/services', '/source', '/articles']) {
    assert.ok(!(await (await get(path)).text()).includes('href="/hire"'), `linked from ${path}`)
  }
})

test('the job pages are hidden until opened', async () => {
  for (const path of ['/jobs', '/jobs/post']) {
    const page = await get(path)
    assert.equal(page.status, 200, path)
    assert.match(await page.text(), /<meta name="robots" content="noindex/, path)
  }
  assert.equal((await get('/jobs/not-a-real-listing')).status, 404)
  assert.ok(!(await (await get('/sitemap.xml')).text()).includes('/jobs'), 'listed in the sitemap')
  for (const path of ['/', '/about', '/services', '/source', '/articles']) {
    assert.ok(!(await (await get(path)).text()).includes('href="/jobs'), `linked from ${path}`)
  }
})

// One valid submission per form. None of the checks below may reach the email step.
const person = { fullName: 'Test Person', email: 'test@example.com' }
const forms = {
  '/api/contact': (extra) => ({ kind: 'contact', values: { ...person, ...extra } }),
  '/api/booking': (extra) => ({ ...person, phone: '08000000000', serviceType: 'general', ...extra }),
  '/api/newsletter': (extra) => ({ email: person.email, ...extra }),
  '/api/source': (extra) => ({ kind: 'request', values: { ...person, ...extra } }),
}

// Each call gets its own visitor address, so the rate limit does not interfere.
let visitor = 0
const post = (path, body, { origin = site.url, ip = `10.0.0.${++visitor}` } = {}) =>
  fetch(site.url + path, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-real-ip': ip, ...(origin && { origin }) },
    body: JSON.stringify(body),
  })

for (const [path, form] of Object.entries(forms)) {
  test(`${path} refuses scripts and spam`, async () => {
    assert.equal((await post(path, form(), { origin: null })).status, 403, 'no origin')
    assert.equal((await post(path, form(), { origin: 'https://example.com' })).status, 403, 'another site')

    const tooFast = await post(path, form({ elapsed: 200 }))
    assert.equal(tooFast.status, 400)
    assert.match((await tooFast.json()).error, /wait a few seconds/)

    // The hidden field is answered with a quiet "success" and nothing is sent.
    const trapped = await post(path, form({ company_fax: 'x', elapsed: 200 }))
    assert.equal(trapped.status, 200)
    assert.deepEqual(await trapped.json(), { success: true })
  })

  test(`${path} limits repeated attempts`, async () => {
    const statuses = []
    for (let i = 0; i < 10; i++) statuses.push((await post(path, form({ elapsed: 200 }), { ip: '10.1.1.1' })).status)
    assert.equal(statuses.at(-1), 429, statuses.join(' '))
  })
}

test('/api/source hiring requests refuse spam and bad answers', async () => {
  const hiring = (extra) => ({ kind: 'hiring', values: { fullName: 'Test Person', email: 'test@example.com', ...extra } })
  const tooFast = await post('/api/source', hiring({ elapsed: 200 }))
  assert.equal(tooFast.status, 400)
  assert.match((await tooFast.json()).error, /wait a few seconds/)

  const trapped = await post('/api/source', hiring({ company_fax: 'x', elapsed: 200 }))
  assert.deepEqual(await trapped.json(), { success: true })

  // Past the timing check, an incomplete request is turned away before anything is sent.
  const incomplete = await post('/api/source', hiring({ elapsed: 60_000, worker: 'Nurse', role: '' }))
  assert.equal(incomplete.status, 400)
  assert.match((await incomplete.json()).error, /Describe the role/)
  const noPromise = await post('/api/source', hiring({ elapsed: 60_000, worker: 'Nurse', role: 'Night shift nurse', workType: 'Contract', place: 'Lagos', urgency: 'Within a week', consent: 'yes' }))
  assert.equal(noPromise.status, 400)
  assert.match((await noPromise.json()).error, /no candidate will be asked for a fee/)
})

test('/api/jobs refuses scripts, spam and unsafe links', async () => {
  const job = (extra) => ({ values: { title: 'Night shift nurse', employer: 'Test Clinic', worker: 'Nurse', workType: 'Contract', place: 'Lagos', details: 'A night shift nurse for a small clinic, three nights a week.', apply: 'hr@example.com', closesIn: '1 month', fullName: 'Test Person', email: 'test@example.com', allowed: 'yes', consent: 'yes', ...extra } })
  assert.equal((await post('/api/jobs', job({ elapsed: 60_000 }), { origin: null })).status, 403, 'no origin')
  assert.equal((await post('/api/jobs', job({ elapsed: 60_000 }), { origin: 'https://example.com' })).status, 403, 'another site')

  const tooFast = await post('/api/jobs', job({ elapsed: 200 }))
  assert.equal(tooFast.status, 400)
  assert.match((await tooFast.json()).error, /wait a few seconds/)
  assert.deepEqual(await (await post('/api/jobs', job({ company_fax: 'x', elapsed: 200 }))).json(), { success: true })

  // Each of these is turned away before anything is sent.
  for (const [extra, message] of [
    [{ apply: 'javascript:alert(1)' }, /How to apply/],
    [{ apply: 'http://example.com' }, /How to apply/],
    [{ apply: 'https://user:pass@example.com' }, /How to apply/],
    [{ allowed: '' }, /real job/],
    [{ consent: '' }, /show the job/],
    [{ details: 'Too short' }, /at least 30/],
    [{ closesIn: 'forever' }, /when applications close/],
    [{ email: '', phone: '' }, /email address or WhatsApp/],
  ]) {
    const res = await post('/api/jobs', job({ elapsed: 60_000, ...extra }))
    assert.equal(res.status, 400, JSON.stringify(extra))
    assert.match((await res.json()).error, message)
  }
})

test('the event pages are hidden until opened', async () => {
  for (const path of ['/events', '/events/post']) {
    const page = await get(path)
    assert.equal(page.status, 200, path)
    assert.match(await page.text(), /<meta name="robots" content="noindex/, path)
  }
  assert.equal((await get('/events/not-a-real-event')).status, 404)
  assert.ok(!(await (await get('/sitemap.xml')).text()).includes('/events'), 'listed in the sitemap')
  for (const path of ['/', '/about', '/services', '/source', '/articles']) {
    assert.ok(!(await (await get(path)).text()).includes('href="/events'), `linked from ${path}`)
  }
})

test('/api/events refuses scripts, spam, bad dates and unsafe links', async () => {
  const day = (n) => new Date(Date.now() + n * 86_400_000).toISOString().slice(0, 10)
  const event = (extra) => ({ values: { title: 'Free blood pressure checks', organiser: 'Test Clinic', type: 'Meetup', format: 'In person', place: 'Lagos', venue: '1 Test Road, Ikeja', date: day(30), time: '10 am', details: 'Free blood pressure checks for anyone, run by nurses at our clinic.', cost: 'Free', link: 'hello@example.com', fullName: 'Test Person', email: 'test@example.com', allowed: 'yes', consent: 'yes', ...extra } })
  assert.equal((await post('/api/events', event({ elapsed: 60_000 }), { origin: null })).status, 403, 'no origin')
  assert.equal((await post('/api/events', event({ elapsed: 60_000 }), { origin: 'https://example.com' })).status, 403, 'another site')

  const tooFast = await post('/api/events', event({ elapsed: 200 }))
  assert.equal(tooFast.status, 400)
  assert.match((await tooFast.json()).error, /wait a few seconds/)
  assert.deepEqual(await (await post('/api/events', event({ company_fax: 'x', elapsed: 200 }))).json(), { success: true })

  for (const [extra, message] of [
    [{ link: 'javascript:alert(1)' }, /How to join/],
    [{ link: 'http://example.com' }, /How to join/],
    [{ link: 'https://user:pass@example.com' }, /How to join/],
    [{ date: day(-2) }, /date from today/],
    [{ date: day(400) }, /date from today/],
    [{ date: '2026-02-31' }, /date from today/],
    [{ date: '' }, /date from today/],
    [{ venue: '' }, /needs a state and a place/],
    [{ allowed: '' }, /real event/],
    [{ consent: '' }, /show the event/],
    [{ details: 'Too short' }, /at least 30/],
    [{ cost: 'Maybe' }, /free or paid/],
    [{ email: '', phone: '' }, /email address or WhatsApp/],
  ]) {
    const res = await post('/api/events', event({ elapsed: 60_000, ...extra }))
    assert.equal(res.status, 400, JSON.stringify(extra))
    assert.match((await res.json()).error, message)
  }
})
