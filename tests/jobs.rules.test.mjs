// Tests for the job listing rules. They run the rules file directly.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { closesOn, feeWarning, isOpen, isVisible, lagosToday, parseApply, plain, slugFor } from '../lib/jobs/rules.ts'

test('a listing is visible only when published and not closed', () => {
  const today = '2026-12-17'
  assert.equal(isVisible({ published: true, closes: '2026-12-17' }, today), true, 'closes today')
  assert.equal(isVisible({ published: true, closes: '2026-12-16' }, today), false, 'closed yesterday')
  assert.equal(isVisible({ published: false, closes: '2027-01-30' }, today), false, 'not approved')
  assert.equal(isVisible({ published: 'true', closes: '2027-01-30' }, today), false, 'only a real yes counts')
  assert.equal(isVisible({ closes: '2027-01-30' }, today), false, 'no approval at all')
  assert.equal(isVisible({ published: true }, today), false, 'no closing date')
  assert.equal(isOpen('soon', today), false, 'not a date')
})

test('closing dates are counted from today', () => {
  assert.equal(closesOn('2 weeks', '2026-12-17'), '2026-12-31')
  assert.equal(closesOn('1 month', '2026-12-17'), '2027-01-16')
  assert.equal(closesOn('2 months', '2026-12-17'), '2027-02-15')
  assert.equal(closesOn('forever', '2026-12-17'), null)
  assert.match(lagosToday(), /^\d{4}-\d{2}-\d{2}$/)
})

test('only safe ways to apply become links', () => {
  assert.deepEqual(parseApply('hr@clinic.ng'), { kind: 'email', value: 'hr@clinic.ng', href: 'mailto:hr@clinic.ng' })
  assert.equal(parseApply('+234 703 000 0000')?.href, 'tel:+2347030000000')
  assert.equal(parseApply('0703 000 0000')?.href, 'tel:07030000000')
  assert.equal(parseApply('https://clinic.ng/careers')?.href, 'https://clinic.ng/careers')
  for (const bad of ['javascript:alert(1)', 'JaVaScRiPt:alert(1)', 'data:text/html,<b>x</b>', 'http://clinic.ng', 'https://user:pass@clinic.ng', 'https://localhost', 'ftp://clinic.ng', 'apply at the front desk', '', '   ', 'a@b', '<a@b.com>', 'x'.repeat(301)]) {
    assert.equal(parseApply(bad), null, `should refuse: ${bad}`)
  }
})

test('listings that ask for money are flagged for a closer look', () => {
  assert.ok(feeWarning('Applicants must pay a registration fee of 5000 naira'))
  assert.ok(feeWarning('Send money to secure your slot'))
  assert.ok(feeWarning('Pay via bitcoin'))
  assert.ok(feeWarning('Guaranteed visa for all nurses'))
  assert.equal(feeWarning('Night shift nurse for a small clinic in Lagos. Send your CV by email.'), null)
  assert.equal(feeWarning('We pay on the 28th of each month.'), null)
})

test('file names and text are tidied', () => {
  assert.equal(slugFor('Night-shift Nurse!', 'Ṣàláàmù Clinic', 'HNGJ-7F3K9Q'), 'night-shift-nurse-salaamu-clinic-7f3k9q')
  assert.equal(slugFor('???', '???', 'HNGJ-AB12CD'), 'job-ab12cd')
  assert.equal(plain('a\u0000b\n\n\n\nc d', 100), 'ab\n\ncd')
  assert.equal(plain('x'.repeat(50), 10).length, 10)
})
