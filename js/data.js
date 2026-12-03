/* ═══════════════════════════════════════════════════════════════
   YOUR CONTENT LIVES HERE.
   Edit this file to make the site yours — nothing else required.

   IMAGES: WebP throughout. `img` is the full-size card image; `thumb` is the
   small copy used by the hero strip only. Everything below the fold is fetched
   lazily, so adding projects costs nothing until someone scrolls to them.
   Leave img: '' and a generated gradient placeholder is shown instead.
   ═══════════════════════════════════════════════════════════════ */

window.SITE = {

  /* ── Profile links used across the site ── */
  links: {
    email:     'mansi.chaniyara24122002@gmail.com',
    dribbble:  'https://dribbble.com/Mansi_chaniyara',
    behance:   'https://www.behance.net/mansichaniyara',
    instagram: 'https://www.instagram.com/inframe.mansi',
    linkedin:  'https://www.linkedin.com/in/mansi-chaniyara-4ab155358/'
  },

  /* ── Marquee of products, platforms and brands ── */
  clients: [
    'ALFA IELTS', 'ALFA PTE', 'ALFA LANGUAGECERT', 'IELTS ACADEMIC',
    'IELTS GENERAL', 'PTE ACADEMIC', 'PTE CORE', 'LANGUAGECERT SELT',
    'AI BAND SCORING', 'MOCK TEST ENGINE', 'SPEAKING AI AVATAR',
    'ANDROID APP', 'iOS APP', 'INSTITUTE SOFTWARE', 'FERRARI RENTAL',
    'ARCHESKY', 'AURORA', 'LUMINA', 'HELIWINGS', 'TRAVELZEN',
    'DENTALMED', 'NATURE TV', 'MOXTO', 'SHIFTSTEP', 'AIMIX', 'RAFEL'
  ],

  /* ── Services. Add or remove freely. ── */
  services: [
    { name: 'Product &amp; Web App Design', desc: 'Dashboards, test engines, long flows.' },
    { name: 'EdTech &amp; Exam-Prep UX',     desc: 'Timed tests, scoring, analytics.' },
    { name: 'Mobile App Design',            desc: 'Android and iOS, one system.' },
    { name: 'Design Systems',               desc: 'Components, tokens, and the rules.' },
    { name: 'Marketing &amp; SEO Pages',     desc: 'Landing pages built to convert.' },
    { name: 'Visual &amp; Art Direction',    desc: 'The vision behind the work.' }
  ],

  /* ── Projects ──────────────────────────────────────────────────
     featured: true  → big alternating case-study block
     featured: false → smaller card in the grid below
     tone: 0–360 hue used for the placeholder gradient.          */
  projects: [
    {
      featured: true,
      title: 'ALFA IELTS',
      client: 'Alfa Pty Ltd',
      cat: 'Web App / EdTech Platform',
      year: '2027',
      metric: '3M+',
      metricLabel: 'LEARNERS',
      blurb: 'An AI-powered IELTS preparation platform covering all four modules — timed full and sectional mock tests, AI band scoring on Writing and Speaking, AI-avatar speaking practice, certified-trainer feedback and module-wise analytics, on one account across web and app.',
      img: 'assets/work/alfa-ielts.webp', thumb: 'assets/work/thumb/alfa-ielts.webp',
      tone: 212,
      href: 'https://alfaielts.com/'
    },
    {
      featured: true,
      title: 'ALFA PTE',
      client: 'Alfa Pty Ltd',
      cat: 'Web App / PTE Academic &amp; Core',
      year: '2027',
      metric: '200+',
      metricLabel: 'MOCK TESTS',
      blurb: 'Mock-test and preparation experience for PTE Academic and PTE Core — full and sectional tests, a build-your-own test mode, instant AI scoring mapped to the real PTE criteria, and section-level score reporting against CLB targets.',
      img: 'assets/work/alfa-pte.webp', thumb: 'assets/work/thumb/alfa-pte.webp',
      tone: 166,
      href: 'https://alfapte.com/'
    },
    {
      featured: true,
      title: 'ALFA LANGUAGECERT',
      client: 'Alfa Pty Ltd',
      cat: 'Web App / Practice Platform',
      year: '2027',
      metric: '50K+',
      metricLabel: 'TESTS COMPLETED',
      blurb: 'A practice-test platform for LANGUAGECERT Academic and Academic SELT: real exam simulation under timed conditions, instant feedback, performance tracking, exam vouchers, and a separate product for institutes running preparation at scale.',
      img: 'assets/work/alfa-languagecert.webp', thumb: 'assets/work/thumb/alfa-languagecert.webp',
      tone: 268,
      href: 'https://alfalanguagecert.com/'
    },
    {
      featured: true,
      title: 'ALFA IELTS APP',
      client: 'Alfa Pty Ltd — Google Play',
      cat: 'Mobile App / Android &amp; iOS',
      year: '2027',
      metric: '50K+',
      metricLabel: 'PLAY STORE DOWNLOADS',
      blurb: 'The mobile side of Alfa IELTS — 10,000+ practice questions, full and sectional mock tests, AI plus community scoring, personalised study plans around a target band and exam date, dark mode and offline practice. Rated 4.4 across 242 reviews.',
      img: 'assets/work/alfa-ielts-app.webp', thumb: 'assets/work/thumb/alfa-ielts-app.webp',
      tone: 30,
      href: 'https://play.google.com/store/apps/details?id=com.bitnet.alfaielts'
    },

    { featured: false, title: 'IELTS PRACTICE APP',   cat: 'Landing Page',       year: '2027', img: 'assets/work/ielts-practice-app.webp', thumb: 'assets/work/thumb/ielts-practice-app.webp', tone: 206, href: 'https://alfaielts.com/ielts-practice-app' },
    { featured: false, title: 'IELTS MOCK TEST',      cat: 'Product Page',       year: '2027', img: 'assets/work/ielts-mock-test.webp', thumb: 'assets/work/thumb/ielts-mock-test.webp', tone: 222, href: 'https://alfaielts.com/mock-test' },
    { featured: false, title: 'IELTS SPEAKING',       cat: 'Module Format Page', year: '2027', img: 'assets/work/ielts-speaking.webp', thumb: 'assets/work/thumb/ielts-speaking.webp', tone: 190, href: 'https://alfaielts.com/test-types/ielts-academic-test/speaking' },
    { featured: false, title: 'PTE CORE MOCK TEST',   cat: 'Mock Test Hub',      year: '2027', img: 'assets/work/pte-core-mock-test.webp', thumb: 'assets/work/thumb/pte-core-mock-test.webp', tone: 158, href: 'https://alfapte.com/pte-core-mock-test' },
    { featured: false, title: 'PTE EXAM STRUCTURE',   cat: 'Preparation Guide',  year: '2027', img: 'assets/work/pte-exam-structure.webp', thumb: 'assets/work/thumb/pte-exam-structure.webp', tone: 142, href: 'https://alfapte.com/pte-academic-exam-structure' },
    { featured: false, title: 'LANGUAGECERT MOCKS',   cat: 'Mock Test Hub',      year: '2027', img: 'assets/work/languagecert-mocks.webp', thumb: 'assets/work/thumb/languagecert-mocks.webp', tone: 282, href: 'https://alfalanguagecert.com/mock-test' }
  ],

  /* ── Creative / concept work. Rendered in its own section.
     Images and links pulled from the Dribbble profile. Each card links
     straight to its own shot page.                                 */
  creative: [
    { title: 'FERRARI RENTAL CAR', cat: 'Dribbble', img: 'assets/work/dribbble/ferrari-rental-car.webp', tone:   2,
      href: 'https://dribbble.com/shots/25075980-Ferrari-Rental-Car' },
    { title: 'ARCHESKY',          cat: 'Dribbble', img: 'assets/work/dribbble/archesky.webp',           tone: 196,
      href: 'https://dribbble.com/shots/25075971-Archesky' },
    { title: 'AURORA',            cat: 'Dribbble', img: 'assets/work/dribbble/aurora.webp',             tone: 256,
      href: 'https://dribbble.com/shots/25075965-Aurora' },
    { title: 'LUMINA',            cat: 'Dribbble', img: 'assets/work/dribbble/lumina.webp',             tone:  44,
      href: 'https://dribbble.com/shots/25075955-LUMINA' },
    { title: 'HELIWINGS',         cat: 'Dribbble', img: 'assets/work/dribbble/heliwings.webp',          tone: 224,
      href: 'https://dribbble.com/shots/25075948-HELIWINGS' },
    { title: 'TRAVELZEN',         cat: 'Dribbble', img: 'assets/work/dribbble/travelzen.webp',          tone: 174,
      href: 'https://dribbble.com/shots/25075943-TravelZen' },
    { title: 'ARTISTIC',          cat: 'Dribbble', img: 'assets/work/dribbble/artistic.webp',           tone: 318,
      href: 'https://dribbble.com/shots/25024551-ARTISTIC' },
    { title: 'DENTALMED',         cat: 'Dribbble', img: 'assets/work/dribbble/dentalmed.webp',          tone: 186,
      href: 'https://dribbble.com/shots/25024529-DENTALMED' },
    { title: 'NATURE TV',         cat: 'Dribbble', img: 'assets/work/dribbble/nature-tv.webp',          tone: 120,
      href: 'https://dribbble.com/shots/25024517-Nature-TV' },
    { title: 'MOXTO',             cat: 'Dribbble', img: 'assets/work/dribbble/moxto.webp',              tone:  20,
      href: 'https://dribbble.com/shots/25024508-MoXTo' },
    { title: 'SHIFTSTEP',         cat: 'Dribbble', img: 'assets/work/dribbble/shiftstep.webp',          tone: 236,
      href: 'https://dribbble.com/shots/25024497-Shiftstep' },
    { title: 'TRAVELZEN 02',      cat: 'Dribbble', img: 'assets/work/dribbble/travelzen-02.webp',       tone: 164,
      href: 'https://dribbble.com/shots/25024494-TravelZen' },
    { title: 'AIMIX',             cat: 'Dribbble', img: 'assets/work/dribbble/aimix.webp',              tone: 290,
      href: 'https://dribbble.com/shots/25024482-AIMIX' },
    { title: 'RAFEL',             cat: 'Dribbble', img: 'assets/work/dribbble/rafel.webp',              tone: 340,
      href: 'https://dribbble.com/shots/25024451-Rafel' },
    { title: 'LEAFLET',           cat: 'Dribbble', img: 'assets/work/dribbble/leaflet.webp',            tone:  96,
      href: 'https://dribbble.com/shots/24760306-leaflet' }
  ],

  /* ── Stats band. Numbers count up on scroll. ── */
  stats: [
    { value: 3,  suffix: '',   label: 'Live exam-prep platforms' },
    { value: 50, suffix: 'K+', label: 'Google Play downloads' },
    { value: 25, suffix: '+',  label: 'Published design concepts' }
  ],

  /* ── Process / philosophy rows ── */
  process: [
    { n: '01', title: 'LISTEN',  text: 'Before anything is drawn, I want the real problem — not the brief that was written to avoid it.' },
    { n: '02', title: 'SHAPE',   text: 'Flows, states and edge cases first. A timed test with a dozen question types is won or lost in the structure.' },
    { n: '03', title: 'BUILD',   text: 'Screens, components and the system that holds them — documented so what you approve is what ships.' },
    { n: '04', title: 'LAUNCH',  text: 'Handover, specs, and a kit the team can run without calling me. Though you can call me.' }
  ]
};
