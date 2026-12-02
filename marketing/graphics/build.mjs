// Builds the Healths.ng WhatsApp Status graphics (1080x1920) as HTML, then renders PNGs with headless Chrome.
// Usage:  node marketing/graphics/build.mjs
import { writeFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const SRC = resolve(here, 'src')
const PNG = resolve(here, 'png')
mkdirSync(SRC, { recursive: true })
mkdirSync(PNG, { recursive: true })

const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const PHONE = '+234 703 051 5183'

const css = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px}
body{font-family:'Segoe UI','Helvetica Neue',Arial,sans-serif;color:#12332B;position:relative;overflow:hidden}
.bg-light{background:linear-gradient(180deg,#F4FBF8 0%,#E3F5EE 100%)}
.bg-dark{background:linear-gradient(165deg,#064E3B 0%,#0B6B52 55%,#0F9D74 130%);color:#fff}
.wrap{position:absolute;inset:0;padding:110px 90px 100px;display:flex;flex-direction:column}
.logo{background:#fff;border-radius:28px;padding:22px 34px;display:inline-flex;align-self:flex-start;box-shadow:0 10px 40px rgba(6,78,59,.12)}
.logo img{height:92px;display:block}
.kicker{margin-top:auto;font-size:30px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#0F9D74}
.dark .kicker,.bg-dark .kicker{color:#7DE3BE}
h1{font-size:104px;line-height:1.04;font-weight:800;letter-spacing:-.02em;margin-top:28px}
h1 em{font-style:normal;color:#0F9D74}
.bg-dark h1 em{color:#F5C04A}
.sub{font-size:44px;line-height:1.35;margin-top:44px;color:#2D5249;font-weight:500}
.bg-dark .sub{color:#D7F3E8}
ul.pts{list-style:none;margin-top:44px}
ul.pts li{font-size:42px;line-height:1.25;padding:20px 0 20px 64px;position:relative;font-weight:600;border-bottom:2px solid rgba(15,157,116,.18)}
.bg-dark ul.pts li{border-bottom-color:rgba(255,255,255,.2)}
ul.pts li::before{content:'';position:absolute;left:0;top:30px;width:34px;height:34px;border-radius:50%;background:#0F9D74}
.bg-dark ul.pts li::before{background:#F5C04A}
.cta{margin-top:56px;background:#0F9D74;color:#fff;font-size:44px;font-weight:800;padding:34px 44px;border-radius:26px;align-self:flex-start;line-height:1.2}
.bg-dark .cta{background:#F5C04A;color:#064E3B}
.foot{margin-top:56px;padding-top:34px;border-top:3px solid rgba(15,157,116,.3);display:flex;justify-content:space-between;font-size:30px;font-weight:700;color:#0B6B52}
.bg-dark .foot{border-top-color:rgba(255,255,255,.3);color:#D7F3E8}
.tag{font-size:30px;font-weight:600;color:#0B6B52;margin-top:14px}
.bg-dark .tag{color:#BFEBDB}
.deco{position:absolute;right:-220px;top:-220px;width:700px;height:700px;border-radius:50%;background:rgba(15,157,116,.10)}
.bg-dark .deco{background:rgba(255,255,255,.07)}
.deco2{position:absolute;left:-260px;bottom:260px;width:560px;height:560px;border-radius:50%;background:rgba(245,192,74,.10)}
.frame{margin-top:46px;border-radius:26px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45);border:3px solid rgba(255,255,255,.25);background:#0b2a6b}
.frame .bar{height:56px;background:#e9edf2;display:flex;align-items:center;gap:12px;padding:0 22px}
.frame .bar i{width:16px;height:16px;border-radius:50%;background:#c7ccd3;display:block}
.frame .bar span{margin-left:14px;font-size:22px;color:#51606f;background:#fff;border-radius:12px;padding:6px 20px}
.frame img{display:block;width:100%}
.chips{display:flex;flex-wrap:wrap;gap:14px;margin-top:34px}
.chips span{font-size:30px;font-weight:700;padding:14px 26px;border-radius:999px;background:rgba(255,255,255,.14);border:2px solid rgba(255,255,255,.28)}
.grid5{margin-top:40px;display:flex;flex-direction:column;gap:18px}
.grid5 div{background:#fff;border-radius:24px;padding:26px 34px;font-size:40px;font-weight:700;display:flex;align-items:center;gap:26px;box-shadow:0 6px 24px rgba(6,78,59,.08)}
.grid5 b{width:62px;height:62px;border-radius:18px;background:#0F9D74;color:#fff;display:flex;align-items:center;justify-content:center;font-size:34px;flex-shrink:0}
`

const logo = `<div class="logo"><img src="../assets/logo-full.png" alt="Healths.ng Media Limited"></div>`
const footer = `<div class="foot"><span>healths.ng</span><span>WhatsApp ${PHONE}</span></div>`

const footerPinned = footer.replace('class="foot"', 'class="foot" style="margin-top:auto"')

function page({ theme = 'light', body }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head>
<body class="${theme === 'dark' ? 'bg-dark' : 'bg-light'}"><div class="deco"></div><div class="deco2"></div>
<div class="wrap">${logo}${body}</div></body></html>`
}

const graphics = [
  {
    file: 'HNGL_Brand_Intro_Status_01',
    theme: 'dark',
    body: `<div class="kicker">A new chapter</div>
<h1>Introducing <em>Healths.ng</em> Media Limited</h1>
<p class="sub">Making health knowledge accessible, professionals visible, and healthcare organisations digitally stronger.</p>
<p class="tag" style="margin-top:50px;font-size:36px">Health Media · Digital Visibility · Healthcare Transformation</p>
${footer}`,
  },
  {
    file: 'HNGL_Problem_We_Solve_Status_02',
    theme: 'light',
    body: `<div class="kicker">The problem we solve</div>
<h1>Great work can still be <em>hard to find</em> online.</h1>
<ul class="pts">
<li>A great hospital with a weak digital presence</li>
<li>A researcher whose work is difficult to discover</li>
<li>An association with an excellent event but no clear online home</li>
</ul>
<p class="sub" style="margin-top:36px">These are digital problems, and we help solve them.</p>
${footer}`,
  },
  {
    file: 'HNGL_Healthcare_Websites_Status_03',
    theme: 'light',
    body: `<div class="kicker">Hospitals · Clinics · Laboratories</div>
<h1>If someone searches for your facility, <em>what do they find?</em></h1>
<ul class="pts">
<li>Professional website</li>
<li>Services, team and location</li>
<li>Contact and enquiry system</li>
<li>Hosting and maintenance</li>
</ul>
<div class="cta">Request a Digital Presence Review</div>
${footer}`,
  },
  {
    file: 'HNGL_Professional_Visibility_Status_04',
    theme: 'dark',
    body: `<div class="kicker">Researchers · Academics · Professionals</div>
<h1>Your expertise should not be <em>invisible online.</em></h1>
<ul class="pts">
<li>LinkedIn optimisation</li>
<li>ORCID and research profiles</li>
<li>Personal professional website</li>
<li>Research communication</li>
</ul>
<div class="cta">Build your professional visibility</div>
${footer}`,
  },
  {
    file: 'HNGL_ASM_CaseStudy_Status_05',
    theme: 'dark',
    body: `<div class="kicker" style="margin-top:50px">A recent project</div>
<h1 style="font-size:84px">ASM Nigeria Conference 2026</h1>
<div class="frame"><div class="bar"><i></i><i></i><i></i><span>asmnigeriaconference.com.ng</span></div><img src="../assets/asm-site.png" alt=""></div>
<div class="chips"><span>Website design &amp; development</span><span>Hosting &amp; deployment</span><span>Technical support</span><span>Digital Media Partner</span></div>
<p class="tag" style="font-size:30px;margin-top:30px">Maiden ASM Nigeria Conference · Abuja · 22–25 November 2026</p>
${footerPinned}`,
  },
  {
    file: 'HNGL_Conference_Institutional_Status_06',
    theme: 'light',
    body: `<div class="kicker">Conferences · Associations · Institutions</div>
<h1>Behind every successful event is a <em>digital system that works.</em></h1>
<ul class="pts">
<li>Conference and event websites</li>
<li>Association and institutional websites</li>
<li>Hosting, deployment and technical support</li>
</ul>
<div class="cta">Plan your conference website</div>
${footer}`,
  },
  {
    file: 'HNGL_Training_Status_07',
    theme: 'dark',
    body: `<div class="kicker">Training &amp; capacity building</div>
<h1>Healthcare expertise is essential. <em>Digital skills amplify it.</em></h1>
<ul class="pts">
<li>Digital visibility and LinkedIn</li>
<li>AI and digital productivity</li>
<li>Research communication</li>
<li>Customised team workshops</li>
</ul>
<div class="cta">Ask about training for your team</div>
${footer}`,
  },
  {
    file: 'HNGL_Services_Contact_Status_08',
    theme: 'light',
    body: `<div class="kicker" style="margin-top:50px">What can we help you build?</div>
<div class="grid5">
<div><b>1</b>Healthcare Digital Presence</div>
<div><b>2</b>Professional &amp; Researcher Visibility</div>
<div><b>3</b>Conference &amp; Institutional Platforms</div>
<div><b>4</b>Health Media &amp; Communication</div>
<div><b>5</b>Training &amp; Capacity Building</div>
</div>
<div class="cta" style="margin-top:50px">Let&rsquo;s discuss your project</div>
${footerPinned}`,
  },
]

for (const g of graphics) {
  const htmlPath = resolve(SRC, `${g.file}.html`)
  const pngPath = resolve(PNG, `${g.file}.png`)
  writeFileSync(htmlPath, page(g), 'utf8')
  execFileSync(CHROME, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--force-device-scale-factor=1',
    '--window-size=1080,1920',
    '--virtual-time-budget=4000',
    `--screenshot=${pngPath}`,
    `file:///${htmlPath.replace(/\\/g, '/')}`,
  ], { stdio: 'ignore' })
  console.log('rendered', g.file)
}
