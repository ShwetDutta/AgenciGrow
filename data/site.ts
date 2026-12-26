export const BRAND = {
  name: 'AgenciGrow',
  category: 'Independent Digital Growth Agency',
  positioning: 'We build the systems behind business growth.',
  supportingLine: 'Strategy. Creativity. Technology. Growth.',
  heroSupporting:
    'We combine strategy, creative execution, technology and intelligent marketing to help businesses strengthen their digital presence, acquire customers and build for what’s next.',
  definition:
    'AgenciGrow is an independent digital growth agency helping businesses build stronger brands, better digital experiences and effective customer acquisition systems.',
  definitionExtended:
    'We bring together strategy, creative execution, technology and marketing to help businesses establish their digital presence, reach the right audiences and turn opportunities into measurable growth.',
  coreBelief:
    'Businesses need connected systems, not disconnected marketing activities.',
  // Existing repository configuration only — no invented addresses or numbers
  email: 'agencigrowofficial@gmail.com',
  calendlyUrl: 'https://calendly.com/shwetdutta/30min',
  socials: [
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/agencigrow',
      handle: '@agencigrow',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/agencigrow/',
      handle: 'AgenciGrow',
    },
  ],
  logos: {
    wordmarkForLight: '/assets/branding/wordmark-for-light.png',
    wordmarkForDark: '/assets/branding/wordmark-for-dark.png',
    primaryForLight: '/assets/branding/primary-logo-for-light.png',
    primaryForDark: '/assets/branding/primary-logo-for-dark.png',
    markForLight: '/assets/branding/brand-mark-for-light.png',
    markForDark: '/assets/branding/brand-mark-for-dark.png',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Selected Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Approach', href: '#approach' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const CAPABILITIES = [
  {
    number: '01',
    title: 'Strategy',
    summary:
      'Clear direction before execution begins, defining where the brand sits, who it serves and how it enters the market.',
    outcome: 'Clear direction and stronger decisions.',
    items: [
      'Brand and market positioning',
      'Market and audience research',
      'Go to market strategy',
      'Marketing strategy',
    ],
    feedsInto: 'Informs every creative decision and message.',
  },
  {
    number: '02',
    title: 'Creative',
    summary:
      'Distinctive visual communication and content systems designed to earn attention and build credibility across channels.',
    outcome: 'Distinctive communication and audience trust.',
    items: [
      'Brand identity',
      'Content strategy and production',
      'Creative direction',
      'Graphic design and video',
    ],
    feedsInto: 'Shapes every digital experience we build.',
  },
  {
    number: '03',
    title: 'Technology',
    summary:
      'Purpose built web experiences, landing pages and integrations that turn attention into structured customer journeys.',
    outcome: 'Effective digital experiences and infrastructure.',
    items: [
      'Website and landing page development',
      'Ecommerce experiences',
      'Integrations and automation',
      'Digital infrastructure',
    ],
    feedsInto: 'Enables acquisition, tracking and scale.',
  },
  {
    number: '04',
    title: 'Growth',
    summary:
      'Disciplined distribution, search visibility and ongoing optimisation built around clear objectives and real feedback.',
    outcome: 'Audience reach, enquiries and optimisation.',
    items: [
      'SEO and local search',
      'Social media strategy and management',
      'Paid acquisition',
      'Lead generation',
      'Analytics and optimisation',
    ],
    feedsInto: 'Feeds evidence back into strategy.',
  },
] as const;

export const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Understand',
    description:
      'Research the business, market, audience and objectives. We start by understanding what actually drives value before proposing solutions.',
    focus: 'Discovery · Research · Audit',
  },
  {
    number: '02',
    title: 'Define',
    description:
      'Establish positioning, strategy and priorities. We turn research into a coherent roadmap across messaging, channels and technical requirements.',
    focus: 'Positioning · Strategy · Priorities',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Develop the creative, digital and technical foundations, from identity and content systems to responsive websites and connected infrastructure.',
    focus: 'Creative · Web · Systems',
  },
  {
    number: '04',
    title: 'Grow',
    description:
      'Execute, distribute, measure and optimise across search, social and acquisition channels so every activity reinforces the broader system.',
    focus: 'Distribution · Acquisition · Measurement',
  },
  {
    number: '05',
    title: 'Evolve',
    description:
      'Use insights and performance data to improve the system continuously, refining what works, addressing bottlenecks and adapting as the business matures.',
    focus: 'Iteration · Insights · Refinement',
  },
] as const;

export const FAQS = [
  {
    question: 'What does AgenciGrow do?',
    answer:
      'We are a digital marketing agency. We build websites and landing pages, run Google Ads and Meta Ads, manage social media and Google Business Profiles, work on SEO, and set up WhatsApp, CRM and AI automation.',
  },
  {
    question: 'Where is AgenciGrow based?',
    answer: 'We are based in Chennai and work with businesses across India.',
  },
  {
    question: 'Who do you work with?',
    answer: 'Local service businesses, startups and growing brands.',
  },
  {
    question: 'Do you work on a monthly basis?',
    answer: 'Yes. Ongoing marketing is handled on a monthly retainer.',
  },
  {
    question: 'How do we get started?',
    answer: 'Book a discovery call or email us with a few lines about your business.',
  },
] as const;

export const BRAND_PRINCIPLES = [
  {
    name: 'Intelligent',
    description: 'Thoughtful decisions, clear reasoning and informed recommendations.',
  },
  {
    name: 'Confident',
    description: 'Direct communication without exaggerated claims.',
  },
  {
    name: 'Precise',
    description: 'Structured execution, attention to detail and consistency.',
  },
  {
    name: 'Creative',
    description: 'Distinctive ideas and considered visual communication.',
  },
  {
    name: 'Approachable',
    description: 'Professional, collaborative and easy to work with.',
  },
] as const;

export const WORK_ASSETS = {
  expertSpanners: {
    url: 'http://expertspanners.in/',
    desktop: '/assets/work/expert-spanners/Desktop%20website.webp',
    mobile: '/assets/work/expert-spanners/Mobile%20website.webp',
    workshop: '/assets/work/expert-spanners/workshop.webp',
  },
  candlesAndWicks: {
    url: 'http://candlesandwicks.si/',
    desktop: '/assets/work/candles-and-wicks/Desktop%20website.webp',
    mobile: '/assets/work/candles-and-wicks/Mobile%20website.webp',
    community: '/assets/work/candles-and-wicks/Community%20page.webp',
    process: '/assets/work/candles-and-wicks/Process.webp',
    instagram: '/assets/work/candles-and-wicks/Overall%20instagram%20profile.webp',
    post1: '/assets/work/candles-and-wicks/post1.webp',
    post2: '/assets/work/candles-and-wicks/post2.webp',
    video: '/assets/work/candles-and-wicks/video.mp4',
    videoPoster: '/assets/work/candles-and-wicks/video-poster.webp',
    carousel: [
      {
        src: '/assets/work/candles-and-wicks/carousel/1.webp',
        caption: 'Slide 01, Opening hook: framing what a trading algorithm actually is.',
      },
      {
        src: '/assets/work/candles-and-wicks/carousel/2.webp',
        caption: 'Slide 02, Educational carousel breakdown.',
      },
      {
        src: '/assets/work/candles-and-wicks/carousel/3.webp',
        caption: 'Slide 03, Systematic thinking and rule based structure.',
      },
      {
        src: '/assets/work/candles-and-wicks/carousel/4.webp',
        caption: 'Slide 04, Risk discipline and execution clarity.',
      },
      {
        src: '/assets/work/candles-and-wicks/carousel/5.webp',
        caption: 'Slide 05, Translating concepts into repeatable rules.',
      },
      {
        src: '/assets/work/candles-and-wicks/carousel/6.webp',
        caption: 'Slide 06, Key takeaway for retail traders.',
      },
      {
        src: '/assets/work/candles-and-wicks/carousel/7.webp',
        caption: 'Slide 07, Closing slide and funnel prompt.',
      },
    ],
  },
  muscleLegacy: {
    url: 'http://musclelegacy.in/',
    logo: '/assets/work/muscle-legacy/logo.webp',
    desktop: '/assets/work/muscle-legacy/desktop%20website.webp',
    mobile: '/assets/work/muscle-legacy/mobile%20website.webp',
    posts: [
      {
        src: '/assets/work/muscle-legacy/post1.webp',
        alt: 'Muscle Legacy vertical monochrome gym equipment collage featuring the brand mark',
        aspect: 'aspect-[9/16]',
        label: 'Post 01, Equipment Collage',
      },
      {
        src: '/assets/work/muscle-legacy/post2.webp',
        alt: 'Muscle Legacy dumbbell rack training floor photography',
        aspect: 'aspect-[4/5]',
        label: 'Post 02, Floor Photography',
      },
      {
        src: '/assets/work/muscle-legacy/post3.webp',
        alt: 'Muscle Legacy landscape community graphic with headline United By Discipline',
        aspect: 'aspect-[16/9]',
        label: 'Post 03, Community Banner',
      },
      {
        src: '/assets/work/muscle-legacy/post4.webp',
        alt: 'Muscle Legacy late night gym mentality graphic',
        aspect: 'aspect-[4/5]',
        label: 'Post 04, Mentality Feature',
      },
      {
        src: '/assets/work/muscle-legacy/post5.webp',
        alt: 'Muscle Legacy editorial graphic titled Project Relentless',
        aspect: 'aspect-[4/5]',
        label: 'Post 05, Brand Manifesto',
      },
    ],
    videos: [
      {
        src: '/assets/work/muscle-legacy/video1.mp4',
        poster: '/assets/work/muscle-legacy/video1-poster.webp',
        title: 'Muscle Legacy, Reel 01',
        subtitle: 'Equipment & atmosphere edit (9s · 9:16)',
      },
      {
        src: '/assets/work/muscle-legacy/video2.mp4',
        poster: '/assets/work/muscle-legacy/video2-poster.webp',
        title: 'Muscle Legacy, Reel 02',
        subtitle: 'Brand identity reveal edit (11s · 9:16)',
      },
    ],
  },
} as const;

// Future insights entries — intentionally empty because no published articles exist in the repo yet.
export interface InsightArticle {
  slug: string;
  category: string;
  title: string;
  summary: string;
  date: string;
  href: string;
}

export const INSIGHT_ARTICLES: InsightArticle[] = [];

export const INSIGHT_TOPICS = [
  {
    number: '01',
    topic: 'Strategy & Positioning',
    note: 'Observations on market clarity, brand differentiation and commercial structure.',
  },
  {
    number: '02',
    topic: 'Connected Growth Systems',
    note: 'Practical breakdowns of how content, web infrastructure and acquisition work together.',
  },
  {
    number: '03',
    topic: 'Web & Execution Craft',
    note: 'Notes on technical foundations, editorial UX and disciplined iteration.',
  },
] as const;
