import type {
  AlsoMadeItem,
  ContactLink,
  Experience,
  NativeSlab,
  NumberStat,
  WalkthroughPrompt,
  WorkCard,
} from './types.ts'

export const meta = {
  name: 'Kishan Hirani',
  role: 'Full-Stack Mobile Developer',
  email: 'kishanhirani79@gmail.com',
  mailto: 'mailto:kishanhirani79@gmail.com',
}

export const hero = {
  line: 'I build production apps end to end, from native iOS and Android modules to the APIs, billing and web dashboards behind them.',
  location: 'Rajkot, Gujarat, India. Available to work fully remote.',
  contactButton: 'Contact me',
  workButton: 'See the work',
}

export const numbersTitle = 'The route so far'

export const numbers: NumberStat[] = [
  { value: '9+', label: 'apps and services built from scratch' },
  { value: '3', label: 'apps live on the App Store and Google Play' },
  { value: '15+', label: 'third-party platforms and APIs integrated' },
  { value: '3', label: 'years building production apps' },
]

export const ticker: string[] = [
  'React Native',
  'New Architecture',
  'Swift',
  'Android',
  'Node.js',
  'TypeScript',
  'Express',
  'MongoDB',
  'React',
  'Stripe',
  'Razorpay',
  'MCP',
  'deck.gl',
  'Google Maps',
  'Cloudflare R2',
  'AWS',
  'Firebase',
]

export const alsoMadeTitle = 'Also made'

export const alsoMade: AlsoMadeItem[] = [
  { name: 'E-Signatory', description: 'An e-signature app.' },
  { name: 'Jewellery Workshop', description: 'An order app with photo orders and voice-to-text notes.' },
]

export const ai = {
  title: 'Apps that AI assistants can use',
  facts: [
    'MCP server for Map Ranking with OAuth, dynamic client registration and scoped permissions. About 29 tools let assistants draft and publish posts, answer reviews, run rank scans and read reports.',
    'AI features: review reply automation, post writing, video thumbnails and report summaries, metered by credits.',
    'Author of claude-kit, a set of Claude Code skills. Works in a plan, execute, verify loop with agent-readable docs.',
  ],
  disclaimer: 'Illustrative walkthrough, not a live connection.',
  stepStates: ['Waiting', 'Working', 'Done'],
  workingLabel: 'Working on it…',
}

export const walkthrough: WalkthroughPrompt[] = [
  {
    id: 'draft-post',
    prompt: "Draft a post about today's job",
    steps: ['Check permission', 'Read the job details', 'Write the draft', 'Return it for review'],
    reply: "Here is a draft post about today's job. Tell me what to change, or publish it.",
  },
  {
    id: 'answer-review',
    prompt: 'Answer my newest review',
    steps: ['Check permission', 'Find the newest review', 'Write a reply', 'Return it for review'],
    reply: 'I wrote a reply that thanks the customer and mentions the work done. Ready when you are.',
  },
  {
    id: 'map-ranking',
    prompt: 'How is my map ranking?',
    steps: ['Check permission', 'Run a rank scan', 'Read the report', 'Summarise the result'],
    reply: 'Your scan is ready: strongest near your address, weaker towards the edge of the area.',
  },
]

export const native = {
  title: 'When React Native is not enough',
  lead: 'An exploded view: JavaScript on top, the iOS and Android layers underneath.',
  slabs: [
    {
      id: 'javascript',
      layer: 'JavaScript',
      surface: 'white',
      items: [
        'React Native 0.88 New Architecture upgrade, with patches to third-party libraries.',
        'Over-the-air updates with checksum and native-version gating.',
      ],
    },
    {
      id: 'ios',
      layer: 'iOS',
      surface: 'ink',
      items: ['Swift Liquid Glass button and menu bridge for iOS 26.'],
    },
    {
      id: 'android',
      layer: 'Android',
      surface: 'daylight',
      items: ['Upload module built on Cronet, with native progress and a fallback.'],
    },
  ] satisfies NativeSlab[],
}

export const experienceTitle = 'Experience'

export const experience: Experience[] = [
  { period: 'Jul 2024 to present', title: 'React Native Developer', org: 'Orwetry Systech' },
  { period: 'Jan 2024 to Jul 2024', title: 'React Native Intern', org: 'Swayam Infotech' },
  { period: 'Jan 2024', title: 'B.E. Information Technology', org: 'Marwadi University' },
]

export const howIWork = {
  title: 'How I work with people',
  cards: [
    {
      colorToken: 'cobalt',
      text: 'Mentored junior developers and interns until they could build apps on their own.',
    },
    {
      colorToken: 'magenta',
      text: 'Client meetings twice a week: review modules, explain problems and options, turn technical trade-offs into business decisions.',
    },
    { colorToken: 'green', text: 'Fluent English, comfortable remote across time zones.' },
  ] satisfies WorkCard[],
}

export const contact = {
  title: 'Next stop: your product',
  buttonLabel: 'Email me, kishanhirani79@gmail.com',
  location: 'Rajkot, Gujarat, India. Remote worldwide.',
}

export const contactLinks: ContactLink[] = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/kishanhirani' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/kishan-hirani-8a9b78334' },
  { id: 'whatsapp', label: 'WhatsApp', href: 'https://wa.me/919408088399' },
]
