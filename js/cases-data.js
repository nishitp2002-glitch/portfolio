/* ═══════════════════════════════════════════════════════════════
   CASE STUDIES — YOUR CONTENT LIVES HERE.

   Structure mirrors js/data.js: edit this file, both the index
   (cases.html) and every detail page (cases/<slug>.html) update.

   Every case needs a `slug`. The detail page cases/<slug>.html is a
   small stub that names the slug — add a case here, then copy any
   stub and change the slug inside it.

   Fields marked PLACEHOLDER render in a dashed "fill me in" style on
   the page. Replace the text and delete `placeholder: true`.
   ═══════════════════════════════════════════════════════════════ */

window.CASES = {

  /* ── Groups, in the order they appear on cases.html ── */
  groups: [
    { id: 'shopify',   label: 'Shopify',          note: 'Storefronts, themes and merchandising' },
    { id: 'wordpress', label: 'WordPress',        note: 'Marketing sites, editorial and services' },
    { id: 'product',   label: 'Product & EdTech', note: 'Web apps, test engines and mobile' }
  ],

  items: [

    /* ═══════════════ SHOPIFY ═══════════════ */
    {
      slug: 'aeropress',
      group: 'shopify',
      tag: 'Shopify',
      title: 'AeroPress',
      client: 'AeroPress, Inc.',
      year: '2027',
      live: 'https://aeropress.com/',
      pane: '#A8402F',
      img: 'assets/cases/aeropress.webp',
      thumb: 'assets/cases/thumb/aeropress.webp',
      summary: 'A coffee-hardware storefront that sells one famous press and everything around it — gift guides, grinders, bundles and coffee, in 70 countries.',
      meta: {
        role: 'Web design & Shopify build',
        type: 'E-commerce storefront',
        tools: 'Shopify, Liquid, Figma'
      },
      problem: 'AeroPress sells a single iconic product and a long tail of accessories, grinders and coffee around it. The storefront has to do two jobs at once: carry a premium brand for people who already know the press, and route first-time gift buyers to the right bundle without making them learn the catalogue. It runs seasonal campaigns on top of that, so the home page has to change several times a year without a rebuild.',
      phases: [
        { n: '01', title: 'Discover', text: 'Read the catalogue and the way people arrive at it.', points: [
          'Nine top-level entry points: gift guides, coffee makers, grinders, accessories, collections, bundles, coffee, shop all and an Explore menu.',
          'Social proof sits above everything — 75,000+ five-star reviews, 70 countries — in the announcement bar.',
          'Two very different buyers: the brewer replacing a filter, and the gift buyer who has never used one.'
        ]},
        { n: '02', title: 'Define', text: 'Decide what the home page owes each of them.', points: [
          'One campaign slot at the top that marketing can re-dress per season without touching the theme.',
          'Gift guides promoted to the first nav position during Q4, demoted after.',
          'Bundles treated as a category, not a promotion, so they survive the campaign cycle.'
        ]},
        { n: '03', title: 'Develop', text: 'Build it as theme sections, not one-off pages.', points: [
          'Reusable sections for hero campaign, product rail, editorial band and bundle grid.',
          'Product cards carry the review count, because that is the brand\'s strongest asset.',
          'Everything checked at 1440, 1024 and 375 — the mobile grid drops to a single column with a horizontal rail for related products.'
        ]},
        { n: '04', title: 'Deliver', text: 'Hand over something the team can run.', points: [
          'Section settings documented so campaigns are a content change, not a dev ticket.',
          'Collection and product templates handed over with the rules for which to use when.'
        ]}
      ],
      results: {
        figures: [
          { value: '75,000+', label: 'Five-star reviews' },
          { value: '70', label: 'Countries shipped to' },
          { value: '9', label: 'Top-level shop entries' }
        ],
        text: 'The store carries its review count and country reach in the announcement bar, above everything else — the proof sits before the pitch. Gift guides, bundles and the single-product range all route from one nav, and the campaign slot changes per season without a theme change.',
        source: 'Figures as published on aeropress.com.'
      },
      more: [
        'Usability testing on the gift path, from landing to checkout, with people who have never owned an AeroPress.',
        'A bundle builder that shows the saving as you add, rather than at the cart.'
      ],
      metrics: [
        'Home → collection → product → cart, by entry point.',
        'Bundle attach rate against single-item orders.',
        'Share of gift-guide sessions that end in a purchase.'
      ]
    },

    {
      slug: 'love-sweat-fitness',
      group: 'shopify',
      tag: 'Shopify',
      title: 'Love Sweat Fitness',
      client: 'Love Sweat Fitness',
      year: '2027',
      live: 'https://lovesweatfitness.com/',
      pane: '#D98B74',
      img: 'assets/cases/lovesweatfitness.webp',
      thumb: 'assets/cases/thumb/lovesweatfitness.webp',
      summary: 'A women\'s supplement brand with a workout app attached — a quiz, a bundle builder and a subscription catalogue in one storefront.',
      meta: {
        role: 'Web design & Shopify build',
        type: 'E-commerce + app funnel',
        tools: 'Shopify, Liquid, Figma'
      },
      problem: 'Love Sweat Fitness sells supplements and a workout app to the same person, which means the store is really two funnels sharing a navigation. Someone arriving for the app should not have to wade through the catalogue, and someone shopping should not lose the app. The product range is also sorted by goal — lifestyle, weight loss, diet, detox, fitness — so the store has to ask what you want before it shows you anything.',
      phases: [
        { n: '01', title: 'Discover', text: 'Map the two funnels and where they cross.', points: [
          'Nav carries both: Shop, Bundle Builder, Take Our Quiz, MOVE app, About us, Learn.',
          'The catalogue is filtered by goal, not by product type.',
          'Trust is stated early and repeatedly: certified sports nutritionist, 45-day promise, third-party tested, 20,000+ customers.'
        ]},
        { n: '02', title: 'Define', text: 'Let the quiz carry the load.', points: [
          'The quiz is the primary path for new visitors; the goal filter is the shortcut for returning ones.',
          'The app gets its own band on the home page rather than competing inside the product grid.',
          'The trust bar sits directly under the hero, where the first doubt appears.'
        ]},
        { n: '03', title: 'Develop', text: 'Build the merchandising around goals.', points: [
          'Goal tabs re-sort the product grid in place, with no page reload.',
          'Bundle builder shows the running total and the saving as items are added.',
          'Subscription and one-time pricing shown together on the card, so the choice is made before the product page.'
        ]},
        { n: '04', title: 'Deliver', text: 'Make the seasonal churn cheap.', points: [
          'Flavour drops and limited runs are a content change in the campaign section.',
          'Goal tags documented so new products land in the right tab automatically.'
        ]}
      ],
      results: {
        figures: [
          { value: '20,000+', label: 'Women served' },
          { value: '4.8', label: 'App rating score' },
          { value: '45', label: 'Day feel-good promise' }
        ],
        text: 'Both funnels run from one header: the quiz and goal tabs carry the supplement range, while the MOVE app keeps its own band and its own first-week-free offer. Trust claims — certified sports nutritionist, third-party tested, female-founded — sit directly under the hero, where the first doubt lands.',
        source: 'Figures as published on lovesweatfitness.com.'
      },
      more: [
        'Test whether the quiz outperforms the goal tabs for returning customers, or just slows them down.',
        'A single account view that shows supplement subscriptions and app membership together.'
      ],
      metrics: [
        'Quiz start → completion → add to cart.',
        'Subscription share of first orders.',
        'Web sessions that end in an app install.'
      ]
    },

    {
      slug: 'tropeaka',
      group: 'shopify',
      tag: 'Shopify',
      title: 'Tropeaka',
      client: 'Tropeaka',
      year: '2027',
      live: 'https://tropeaka.com.au/',
      pane: '#8A5A72',
      img: 'assets/cases/tropeaka.webp',
      thumb: 'assets/cases/thumb/tropeaka.webp',
      summary: 'A health-food brand selling into four regions from one catalogue — storefronts for AU/NZ, US/Canada, UK and international, with rewards and recipes alongside.',
      meta: {
        role: 'Web design & Shopify build',
        type: 'Multi-region e-commerce',
        tools: 'Shopify Markets, Liquid, Figma'
      },
      problem: 'Tropeaka ships to four regions with different currencies, pricing and stock, and the first thing a new visitor meets is a decision they did not ask to make: which store am I on? Get that wrong and every price on the page is wrong. On top of it the brand runs a rewards programme and a recipe library, so the site is a shop, a loyalty scheme and a content library sharing one header.',
      phases: [
        { n: '01', title: 'Discover', text: 'Start with the region problem.', points: [
          'Four storefronts: Australia & New Zealand, USA & Canada, United Kingdom, International.',
          'Currency switching sits in the header next to search and cart.',
          'Rewards, recipes and a giving programme all compete for the same nav row.'
        ]},
        { n: '02', title: 'Define', text: 'Make the region choice once and remember it.', points: [
          'Region is asked once, on first visit, and never again unless the visitor asks.',
          'Currency stays visible in the header as a reassurance, not a prompt.',
          'Campaign furniture — countdown, gift-with-purchase, free-shipping threshold — is regional, so it lives in region-scoped settings.'
        ]},
        { n: '03', title: 'Develop', text: 'Build one theme that serves four stores.', points: [
          'A single set of sections, with regional values driven by settings rather than forked templates.',
          'The trust marquee — 25,000+ reviews, 60-day money back, free shipping — runs under the header on every template.',
          'Recipes treated as a content type that can merchandise products inline.'
        ]},
        { n: '04', title: 'Deliver', text: 'One theme, four stores, one update.', points: [
          'Regional settings documented so a price or threshold change never means a theme edit.',
          'Campaign furniture turned on and off per region from the theme editor.'
        ]}
      ],
      results: {
        figures: [
          { value: '25,000+', label: 'Five-star reviews' },
          { value: '4', label: 'Regional storefronts' },
          { value: '60', label: 'Day money-back guarantee' }
        ],
        text: 'One theme serves Australia & New Zealand, USA & Canada, the UK and international, with currency in the header and the region asked once. The trust marquee — reviews, free shipping, money-back guarantee — runs under the header on every template, and campaign furniture is switched per region from settings.',
        source: 'Figures as published on tropeaka.com.au.'
      },
      more: [
        'Test geolocating the region and offering a correction, instead of asking up front.',
        'Measure whether the recipe library actually sells, or only entertains.'
      ],
      metrics: [
        'Bounce rate on the region prompt.',
        'Rewards enrolment as a share of accounts created.',
        'Recipe → product → cart.'
      ]
    },

    /* ═══════════════ WORDPRESS ═══════════════ */
    {
      slug: 'wet-leopard',
      group: 'wordpress',
      tag: 'WordPress',
      title: 'Wet Leopard',
      client: 'Wet Leopard',
      year: '2027',
      live: 'https://wetleopard.com/',
      pane: '#B5894A',
      img: 'assets/cases/wetleopard.webp',
      thumb: 'assets/cases/thumb/wetleopard.webp',
      summary: 'Swimwear with an engineered underwire bra, sized D through G — a site whose whole job is to make a technical fit claim believable.',
      meta: {
        role: 'Web design & WordPress build',
        type: 'Brand & commerce site',
        tools: 'WordPress, WooCommerce, Figma'
      },
      problem: 'Wet Leopard makes rash guards and one-piece swimsuits with a built-in underwire bra, sized by actual cup, D through G, in UPF50+ fabric. That is a fit claim, and fit claims are bought on trust. The site has to carry an editorial fashion look and a technical spec at the same time — if it leans only on photography the claim reads as marketing, and if it leans only on spec the brand disappears.',
      phases: [
        { n: '01', title: 'Discover', text: 'Separate the claim from the campaign.', points: [
          'The proposition is specific: engineered underwire, sized by actual cup D–G, UPF50+ fabric blocking 98% of UV.',
          'A short nav — Home, Shop, About, New Collection — so each page carries more weight.',
          'Seasonal promotion runs in a bar above the header, independent of the collection.'
        ]},
        { n: '02', title: 'Define', text: 'Let the hero state the claim in plain words.', points: [
          'The headline speaks to the body, not the garment; the sub-line carries the spec.',
          'Sizing explained before the product grid, not buried in a tab on the product page.',
          'Promotion kept in its own bar so a sale never overwrites the proposition.'
        ]},
        { n: '03', title: 'Develop', text: 'Build editorial blocks the team can re-shoot into.', points: [
          'Full-bleed image-and-text blocks that take a new season without a layout change.',
          'A size and fit module reused on the collection page and every product page.',
          'Dark palette with a single metallic accent, so photography carries the colour.'
        ]},
        { n: '04', title: 'Deliver', text: 'Hand over the collection pattern.', points: [
          'A reusable collection template, so a new drop is content entry.',
          'Fit and fabric copy kept in one place and pulled into every template that needs it.'
        ]}
      ],
      results: {
        figures: [
          { value: 'D–G', label: 'Cup sizes carried' },
          { value: 'UPF50+', label: 'Fabric rating' },
          { value: '98%', label: 'Of UV blocked' }
        ],
        text: 'The fit claim is stated in the hero in plain words, with the spec immediately under it — cup-sized D through G, engineered underwire, UPF50+ fabric blocking 98% of UV. Sizing is answered before the product grid rather than inside a tab, and the seasonal promotion runs in its own bar so a sale never overwrites the proposition.',
        source: 'Figures as published on wetleopard.com.'
      },
      more: [
        'Fit-finder that takes bra size and returns a swim size, with the logic shown.',
        'Returns analysis by size, to find where the sizing model actually breaks.'
      ],
      metrics: [
        'Size-guide opens before add-to-cart.',
        'Return rate by reason, split by cup size.',
        'Collection → product → cart.'
      ]
    },

    {
      slug: 'genesys-works',
      group: 'wordpress',
      tag: 'WordPress',
      title: 'Genesys Works',
      client: 'Genesys Works',
      year: '2027',
      live: 'https://genesysworks.org/',
      pane: '#7A3B46',
      img: 'assets/cases/genesysworks.webp',
      thumb: 'assets/cases/thumb/genesysworks.webp',
      summary: 'A national youth-workforce nonprofit speaking to four audiences at once — students, families, corporate partners and donors.',
      meta: {
        role: 'Web design & WordPress build',
        type: 'Nonprofit site',
        tools: 'WordPress, Figma'
      },
      problem: 'Genesys Works puts high-school students from underserved communities into skills training and paid work experience. The site has to serve a student deciding whether to apply, a parent deciding whether to let them, a company deciding whether to host an intern, and a donor deciding whether to give — four audiences with almost nothing in common except the mission. One generic home page serves none of them.',
      phases: [
        { n: '01', title: 'Discover', text: 'Name the audiences and what each needs first.', points: [
          'The nav already splits them: Students and Families, Corporate Partners, Get Involved, News, About Us.',
          'Two calls to action compete above the fold — apply, and donate.',
          'The annual impact report is the proof artefact and sits above the header.'
        ]},
        { n: '02', title: 'Define', text: 'Give each audience its own front door.', points: [
          'The hero speaks to students, because they are the mission; everyone else is one click away by name.',
          'Apply is the primary action, with a deadline attached — Class of 2028.',
          'Donate stays constant in the header rather than fighting for the hero.'
        ]},
        { n: '03', title: 'Develop', text: 'Build audience landing pages on one template.', points: [
          'One landing template with a swappable proof band — outcomes for families, talent pipeline for partners.',
          'Impact numbers held as reusable content so a new report updates every page that cites it.',
          'Photography of real students carries the hero; the type stays out of its way.'
        ]},
        { n: '04', title: 'Deliver', text: 'Make the annual cycle easy.', points: [
          'Application dates, cohort year and report link handed over as editable fields.',
          'News and impact stories on a pattern the comms team can run alone.'
        ]}
      ],
      results: {
        figures: [
          { value: '2,161', label: 'Total students served' },
          { value: '93%', label: 'College enrolment, 2025' },
          { value: '$10.9M', label: 'Student earnings, 2025' },
          { value: '205', label: 'Corporate partners' }
        ],
        text: 'Each audience reaches its own numbers: students and families see enrolment and alumni outcomes, corporate partners see the talent pipeline and the 186 school partners behind it, donors see the impact report. The figures are held as reusable content, so a new annual report updates every page that cites it.',
        source: 'Figures as published on genesysworks.org, from the 2025 impact reporting.'
      },
      more: [
        'Interview students and parents separately — they want very different reassurance.',
        'Accessibility audit against WCAG 2.2 AA on the application flow specifically.'
      ],
      metrics: [
        'Applications started and completed, by cohort.',
        'Corporate partner enquiries from the partner landing page.',
        'Donation conversion by entry point.'
      ]
    },

    {
      slug: 'idai',
      group: 'wordpress',
      tag: 'WordPress',
      title: 'IDAI',
      client: 'Institute for Digital Asset Innovation',
      year: '2027',
      live: 'https://idai.org/',
      pane: '#2E3F6B',
      img: 'assets/cases/idai.webp',
      thumb: 'assets/cases/thumb/idai.webp',
      summary: 'An institute working across government, industry, academia and decentralised communities — an institutional site for a subject most visitors arrive unsure about.',
      meta: {
        role: 'Web design & WordPress build',
        type: 'Institutional site',
        tools: 'WordPress, Figma'
      },
      problem: 'IDAI convenes government, industry, academia and decentralised communities around digital-asset standards. Its audiences range from policy staff to DAO contributors, and the subject carries enough noise that an institutional site has to read as serious within the first screen. The site also has to hold several structures at once — strategic centres, a DAO network, research — without becoming a directory.',
      phases: [
        { n: '01', title: 'Discover', text: 'Find the three things a visitor actually does.', points: [
          'Three entry actions sit together in the hero: explore the institute, join the DAO network, view strategic centres.',
          'The mission has to be legible to a policy reader and a technical one in the same paragraph.',
          'Strategic centres are the organising structure, not a list of pages.'
        ]},
        { n: '02', title: 'Define', text: 'Decide what the home page is for.', points: [
          'The home page orients and routes; it does not try to explain the field.',
          'Mission stated once, in plain language, directly under the hero.',
          'Deep navy and a single amber accent — institutional, not crypto.'
        ]},
        { n: '03', title: 'Develop', text: 'Build the centres as a repeatable structure.', points: [
          'One centre template, so a new centre is a content entry rather than a build.',
          'Research and news on a shared pattern that can cite a centre.',
          'Restrained motion — content reveals once, and reduced-motion users see it immediately.'
        ]},
        { n: '04', title: 'Deliver', text: 'Hand over a structure that can grow.', points: [
          'Centre, research and news templates documented with the rules for each.',
          'Partner and network listings kept as data, not hand-built pages.'
        ]}
      ],
      results: {
        figures: [
          { value: '3', label: 'Strategic centres' },
          { value: '4', label: 'Featured programmes' },
          { value: '1', label: 'Open DAO network' }
        ],
        text: 'Three strategic centres organise the institute — Digital Governance & Security, Industrial Innovation & Systems, Digital Economy & Emerging Tech — each on one repeatable template. The hero routes to the three things a visitor actually does, and the DAO Acceleration Network, Global Digital Governance Index and podcast sit under one programmes pattern rather than separate builds.',
        source: 'Structure as published on idai.org.'
      },
      more: [
        'Plain-language summaries at the top of each research piece, for the policy audience.',
        'Check the hero reveal on a slow connection — the first screen should never read as empty.'
      ],
      metrics: [
        'DAO network sign-ups from the hero action.',
        'Strategic-centre page depth.',
        'Research downloads by audience segment.'
      ]
    },

    {
      slug: 'postfromus',
      group: 'wordpress',
      tag: 'WordPress',
      title: 'PostFromUS',
      client: 'PostFromUS',
      year: '2027',
      live: 'https://www.postfromus.com/',
      pane: '#35637A',
      img: 'assets/cases/postfromus.webp',
      thumb: 'assets/cases/thumb/postfromus.webp',
      summary: 'US package forwarding for people shopping from outside the country — a service site that has to explain itself before it can sell anything.',
      meta: {
        role: 'Web design & WordPress build',
        type: 'Service site',
        tools: 'WordPress, Figma'
      },
      problem: 'PostFromUS gives people outside the United States a US shipping address so they can buy from retailers that do not ship internationally. Most visitors have never used a forwarding service and do not know the model exists — so the site has to teach before it converts, in several languages, while answering the only question that really matters: what will this cost me?',
      phases: [
        { n: '01', title: 'Discover', text: 'Work out what the visitor does not know.', points: [
          'The proposition needs a sentence, not a slogan: a US address, so you can buy from US retailers.',
          'The shipping calculator is the real conversion tool, and sits in the main nav.',
          'The site serves several languages, with a switcher in the header.'
        ]},
        { n: '02', title: 'Define', text: 'Teach, then price, then sign up.', points: [
          'Hero states the service in full, with the explainer video beside it.',
          '"How it works" treated as a numbered flow, not a feature list.',
          'Cost answered early — the calculator reachable from the header on every page.'
        ]},
        { n: '03', title: 'Develop', text: 'Build for translation from the start.', points: [
          'Every string translatable; layouts tested with longer translations, which break fixed-width buttons.',
          'The free-address signup repeated at each point where the explanation finishes.',
          'A calculator block reusable on landing pages, not only its own page.'
        ]},
        { n: '04', title: 'Deliver', text: 'Hand over the language and rate structures.', points: [
          'Rate tables kept as editable data rather than page content.',
          'Translation workflow documented so a new language is content, not a build.'
        ]}
      ],
      results: {
        figures: [
          { value: '80%', label: 'Shipping saving, up to' },
          { value: 'Free', label: 'US address on signup' },
          { value: 'Multi', label: 'Language storefront' }
        ],
        text: 'The hero explains the service in a full sentence rather than a slogan, with the explainer beside it, and the shipping calculator — the question everyone actually arrives with — sits in the main nav on every page. Every string is translatable, with layouts tested against longer translations.',
        source: 'Figures as published on postfromus.com.'
      },
      more: [
        'Test the explainer against a plain text-and-diagram version — video is not always faster.',
        'Show an all-in estimate, including forwarding fees, rather than carrier rates alone.'
      ],
      metrics: [
        'Calculator use before signup.',
        'Signup conversion by language.',
        'First package forwarded within 30 days of signup.'
      ]
    },

    /* ═══════════════ PRODUCT & EDTECH ═══════════════ */
    {
      slug: 'alfa-ielts',
      group: 'product',
      tag: 'Web App',
      title: 'Alfa IELTS',
      client: 'Alfa Pty Ltd',
      year: '2027',
      live: 'https://alfaielts.com/',
      pane: '#35557F',
      img: 'assets/work/alfa-ielts.webp',
      summary: 'An AI-powered IELTS preparation platform across all four modules — timed mocks, AI band scoring, speaking practice and analytics on one account.',
      meta: {
        role: 'Product & web app design',
        type: 'EdTech platform',
        tools: 'Figma, design tokens, handoff specs'
      },
      problem: 'IELTS has four modules, dozens of question types and a clock running on all of them. The platform has to hold full and sectional mock tests, AI band scoring on Writing and Speaking, AI-avatar speaking practice, certified-trainer feedback and module-wise analytics — for someone who is already nervous before they log in. Every extra element on a timed screen is a cost.',
      phases: [
        { n: '01', title: 'Discover', text: 'Learn the exam before designing for it.', points: [
          'Four modules, each with its own question types, timing and scoring.',
          'Two modes in one product: practice, where feedback is immediate, and mock, where it must wait.',
          'Scores arrive from two sources — AI and certified trainers — and have to be told apart.'
        ]},
        { n: '02', title: 'Define', text: 'Protect the timed screen.', points: [
          'Under exam conditions the interface shows the question, the clock and nothing else.',
          'Analytics live after the test, never beside it.',
          'One component set covers every question type, so a new type is configuration.'
        ]},
        { n: '03', title: 'Develop', text: 'Build the system that holds it together.', points: [
          'A question-type library covering all four modules, with states for answered, flagged and skipped.',
          'Score reporting that shows the band, the criteria behind it, and where it came from.',
          'The same system runs on web and on the mobile apps, from 1440px down to a phone.'
        ]},
        { n: '04', title: 'Deliver', text: 'Documented handoff.', points: [
          'Tokens, components and specs handed over so engineering ships what was approved.',
          'Timing, scoring and state rules written down beside the screens.'
        ]}
      ],
      results: {
        figures: [
          { value: '3M+', label: 'Learners' },
          { value: '4', label: 'Exam modules covered' },
          { value: '2', label: 'Platforms, web and mobile' }
        ],
        text: 'Live across web and the Android and iOS apps, on one design system that holds from a 1440px dashboard down to a phone.'
      },
      more: [
        'Usability testing under real timed conditions, not a relaxed session.',
        'Accessibility pass on the timed screens — focus order and screen-reader labels under the clock.'
      ],
      metrics: [
        'Mock completion rate against mocks started.',
        'Band improvement between first and third mock.',
        'Speaking practice sessions per active learner.'
      ]
    },

    {
      slug: 'alfa-pte',
      group: 'product',
      tag: 'Web App',
      title: 'Alfa PTE',
      client: 'Alfa Pty Ltd',
      year: '2027',
      live: 'https://alfapte.com/',
      pane: '#2F6B5E',
      img: 'assets/work/alfa-pte.webp',
      summary: 'Mock tests and preparation for PTE Academic and PTE Core — full tests, sectional tests, a build-your-own mode and instant AI scoring.',
      meta: {
        role: 'Product & web app design',
        type: 'EdTech platform',
        tools: 'Figma, design tokens, handoff specs'
      },
      problem: 'PTE Academic and PTE Core are different exams with overlapping question types, and one platform has to serve both without making a learner work out which parts apply to them. On top of the standard full and sectional tests, learners can build their own test — which means the interface has to let someone assemble an exam without understanding the exam first.',
      phases: [
        { n: '01', title: 'Discover', text: 'Separate the two exams and their shared parts.', points: [
          'Academic and Core share question types but differ in structure and scoring targets.',
          'Scores report against CLB targets, which is what the learner actually cares about.',
          'Build-your-own is a power feature arriving in front of beginners.'
        ]},
        { n: '02', title: 'Define', text: 'Ask which exam once.', points: [
          'The exam is chosen at the start and shapes everything after it.',
          'Build-your-own is offered with sensible defaults, so it works without expertise.',
          'Section scores and the overall score are shown together, never one without the other.'
        ]},
        { n: '03', title: 'Develop', text: 'One engine, two exams.', points: [
          'Shared question components configured per exam rather than duplicated.',
          'Instant AI scoring mapped to the published PTE criteria, with the criteria visible.',
          'Section-level reporting against CLB targets on one screen.'
        ]},
        { n: '04', title: 'Deliver', text: 'Specs for both exams.', points: [
          'Scoring and timing rules documented per exam and per question type.',
          'A component set engineering can extend when the exam changes.'
        ]}
      ],
      results: {
        figures: [
          { value: '200+', label: 'Mock tests' },
          { value: '2', label: 'Exams, Academic and Core' },
          { value: 'CLB', label: 'Score reporting target' }
        ],
        text: 'Live, with one engine serving both exams and instant AI scoring mapped to the published PTE criteria.'
      },
      more: [
        'Test whether build-your-own is used by beginners or only by repeat takers.',
        'Show the gap to the CLB target, not only the score reached.'
      ],
      metrics: [
        'Full vs sectional vs build-your-own test starts.',
        'Score movement against CLB target over time.',
        'Drop-off by question type.'
      ]
    },

    {
      slug: 'alfa-languagecert',
      group: 'product',
      tag: 'Web App',
      title: 'Alfa LANGUAGECERT',
      client: 'Alfa Pty Ltd',
      year: '2027',
      live: 'https://alfalanguagecert.com/',
      pane: '#5B4A86',
      img: 'assets/work/alfa-languagecert.webp',
      summary: 'A practice platform for LANGUAGECERT Academic and Academic SELT — timed simulation, instant feedback, vouchers, and a separate product for institutes.',
      meta: {
        role: 'Product & web app design',
        type: 'EdTech platform',
        tools: 'Figma, design tokens, handoff specs'
      },
      problem: 'The platform serves two customers from one codebase: an individual learner preparing for LANGUAGECERT Academic or Academic SELT, and an institute running preparation for many learners at once. Those two need different screens — one wants their next test, the other wants a cohort — and a shared product that pretends they are the same serves neither.',
      phases: [
        { n: '01', title: 'Discover', text: 'Two customers, one exam.', points: [
          'Academic and Academic SELT differ in their requirements and in who takes them.',
          'Institutes need cohort-level visibility; learners need their own next step.',
          'Exam vouchers sit between practice and the real exam.'
        ]},
        { n: '02', title: 'Define', text: 'Split the product at the account, not the page.', points: [
          'Learner and institute are separate experiences sharing one test engine.',
          'Practice runs under real timed conditions — the simulation is the point.',
          'Vouchers presented as the step after readiness, not an upsell beside it.'
        ]},
        { n: '03', title: 'Develop', text: 'Shared engine, separate surfaces.', points: [
          'The test engine and question components are shared; dashboards are not.',
          'Institute views roll up performance without exposing individual answers by default.',
          'Progress tracking built on the same data the learner sees, so numbers never disagree.'
        ]},
        { n: '04', title: 'Deliver', text: 'Two products, one system.', points: [
          'Role and permission rules documented alongside the screens.',
          'A component set that covers both surfaces.'
        ]}
      ],
      results: {
        figures: [
          { value: '50K+', label: 'Practice tests completed' },
          { value: '2', label: 'Products, learner and institute' },
          { value: '1', label: 'Shared test engine' }
        ],
        text: 'Live, with learner and institute surfaces built apart on one shared engine, so the numbers each side sees never disagree.'
      },
      more: [
        'Talk to institute administrators about what they report upward — that is the real requirement.',
        'Test whether learners trust the simulation enough to treat the result as a signal.'
      ],
      metrics: [
        'Practice tests completed per learner before a voucher purchase.',
        'Institute seat utilisation.',
        'Readiness score against actual exam outcome.'
      ]
    },

    {
      slug: 'alfa-ielts-app',
      group: 'product',
      tag: 'Mobile App',
      title: 'Alfa IELTS App',
      client: 'Alfa Pty Ltd — Google Play',
      year: '2027',
      live: 'https://play.google.com/store/apps/details?id=com.bitnet.alfaielts',
      pane: '#9A6330',
      img: 'assets/work/alfa-ielts-app.webp',
      summary: 'The mobile side of Alfa IELTS — 10,000+ practice questions, mock tests, AI and community scoring, study plans, dark mode and offline practice.',
      meta: {
        role: 'Mobile app design (Android & iOS)',
        type: 'Mobile app',
        tools: 'Figma, design tokens, handoff specs'
      },
      problem: 'The same preparation has to work on a phone on a bus. That removes the screen space the web app relies on, adds interruption as a normal condition, and makes an unreliable connection likely — but the test engine, the scoring and the analytics all have to survive the move intact.',
      phases: [
        { n: '01', title: 'Discover', text: 'Understand mobile study sessions.', points: [
          'Sessions are short and interrupted; a full mock is the exception, not the rule.',
          'Connection drops mid-session are normal, not an edge case.',
          'The app is rated 4.4 across 242 reviews, with 50K+ Play Store downloads.'
        ]},
        { n: '02', title: 'Define', text: 'Design for the interrupted session.', points: [
          'Practice is resumable at the question; mocks are not, and say so before starting.',
          'Offline practice is a first-class mode, not a failure state.',
          'A study plan built around a target band and an exam date gives each short session a purpose.'
        ]},
        { n: '03', title: 'Develop', text: 'One system, two platforms.', points: [
          'Shared design tokens with the web app so scores and states look the same everywhere.',
          'Dark mode as a full theme, since most study happens at night.',
          'Touch targets and timing controls sized for one-handed use under a running clock.'
        ]},
        { n: '04', title: 'Deliver', text: 'Specs for Android and iOS.', points: [
          'Platform differences documented where they matter and removed where they do not.',
          'Offline and sync states specified alongside the happy path.'
        ]}
      ],
      results: {
        figures: [
          { value: '50K+', label: 'Play Store downloads' },
          { value: '4.4', label: 'Rating, 242 reviews' },
          { value: '10,000+', label: 'Practice questions' }
        ],
        text: 'Live on Android and iOS, sharing design tokens with the web app so a score or a state looks the same wherever it appears.',
        source: 'Figures as published on the Google Play listing.'
      },
      more: [
        'Session-length research — design the default session around what people actually do.',
        'Test the offline-to-sync transition on a genuinely bad connection.'
      ],
      metrics: [
        'Sessions per week and average session length.',
        'Practice resumed after interruption.',
        'Study-plan adherence against target exam date.'
      ]
    }

  ]
};
