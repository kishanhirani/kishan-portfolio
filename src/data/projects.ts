import type { HeroPhone, Project, ProjectId, Screen, Shot, WebTab } from './types.ts'

const phoneScreen = (id: string, alt: string, height: number): Screen => ({
  id,
  src: `/screens/${id}.jpg`,
  alt,
  width: 600,
  height,
})

const webScreen = (id: string, alt: string, width: number, height: number): Screen => ({
  id,
  src: `/screens/${id}.jpg`,
  alt,
  width,
  height,
})

const shot = (id: string, alt: string, height: number, caption: string): Shot => ({
  screen: phoneScreen(id, alt, height),
  caption,
})

const rankingWebTabs: WebTab[] = [
  {
    id: 'web-checkin',
    name: 'New check-in',
    screen: webScreen('web-checkin', 'Web dashboard: new check-in with live preview for each platform', 1600, 722),
  },
  {
    id: 'web-platforms',
    name: 'Platforms',
    screen: webScreen(
      'web-platforms',
      'Web dashboard: platform integrations with Website Widget, Google Business Profile, Facebook, Instagram, YouTube and TikTok cards',
      1248,
      747,
    ),
  },
  {
    id: 'web-connectors',
    name: 'Connectors',
    screen: webScreen(
      'web-connectors',
      'Web dashboard: connectors page with a connector URL, Claude, ChatGPT and Gemini chat apps, and an agents row',
      1248,
      557,
    ),
  },
  {
    id: 'web-heatmap',
    name: 'Rank heatmap',
    screen: webScreen('web-heatmap', 'Web dashboard: local ranking heatmap with average rank and market share', 1284, 838),
  },
  {
    id: 'web-apps',
    name: 'CRM apps',
    screen: webScreen(
      'web-apps',
      'Web dashboard: CompanyCam, Jobber, ServiceTitan and Housecall Pro connections',
      1275,
      505,
    ),
  },
  {
    id: 'web-reviews',
    name: 'Reviews',
    screen: webScreen(
      'web-reviews',
      'Web dashboard: reviews overview with rating breakdown, AI summary and recommended actions',
      1598,
      841,
    ),
  },
  {
    id: 'web-widgets',
    name: 'Widgets',
    screen: webScreen('web-widgets', 'Web dashboard: list of embeddable map and review widgets', 1268, 527),
  },
  {
    id: 'web-gallery',
    name: 'Project gallery',
    screen: webScreen(
      'web-gallery',
      'Web dashboard: project gallery widget editor with a live preview of project cards',
      1627,
      759,
    ),
  },
]

export const projects: Project[] = [
  {
    id: 'ranking',
    name: 'Map Ranking',
    colorToken: 'cobalt',
    textOn: 'white',
    badge: 'Jul 2025 to present. Built from scratch.',
    builtFromScratch: true,
    lead: 'Local SEO SaaS: rank heatmaps, reviews, social publishing, white label.',
    facts: [
      {
        label: 'Mobile',
        text: 'React Native 0.88 app with a native Android uploader, a Swift Liquid Glass bridge for iOS 26 and safe over-the-air updates.',
      },
      {
        label: 'Backend',
        text: 'Multi-tenant Express and MongoDB platform with custom domains, auto SSL and per-workspace email.',
      },
      {
        label: 'Publishing',
        text: 'Queue to Google Business Profile, Facebook, Instagram, YouTube, TikTok and web widgets, with retries and recovery. Video uploads up to 2 GB.',
      },
      {
        label: 'Payments',
        text: 'Stripe subscriptions, add-ons, capped AI-credit auto-charge and Stripe Connect reselling.',
      },
      {
        label: 'CRM import',
        text: 'Resumable jobs bringing past jobs and photos from ServiceTitan, Housecall Pro, Jobber and CompanyCam.',
      },
      {
        label: 'Web',
        text: 'React dashboard with map heatmaps, a white-label report builder and embeddable widgets.',
      },
    ],
    shots: [
      shot('mr-home', 'Check-in list with published status', 1298, 'Check-ins'),
      shot('mr-platforms', 'Sheet for adding publishing platforms', 1298, 'Add platforms'),
      shot('mr-settings', 'Location and app settings', 1298, 'Settings'),
    ],
    webTabs: rankingWebTabs,
    defaultWebTabId: 'web-checkin',
    storeLinks: {
      appStore: 'https://apps.apple.com/app/id6754755024',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.mapranking.mobile',
    },
    dashboardUrl: 'https://dashboard.mapranking.com',
  },
  {
    id: 'lvlup',
    name: 'LVL UP',
    colorToken: 'aqua',
    textOn: 'ink',
    badge: 'Aug 2025 to present',
    builtFromScratch: false,
    lead: 'Water-can home delivery: customer app, API and admin dashboard.',
    facts: [
      {
        text: 'Customer app with OTP auto-read, Razorpay, can wallet and 15-minute delivery slots. Shipped the Android release.',
      },
      {
        text: 'Server-driven WhatsApp bot: 20 customer flows, 20 Meta-approved templates, payment links, support queue and funnel analytics.',
      },
      { text: 'Scheduled delivery with service-area capacity rules; safer cart and payment totals.' },
    ],
    shots: [
      shot('lv-home', 'Home screen with welcome deal', 1298, 'Home and deals'),
      shot('lv-order', 'Ordering water cans', 1298, 'Order cans'),
      shot('lv-refer', 'Referral rewards', 1298, 'Refer a friend'),
    ],
    storeLinks: {
      appStore: 'https://apps.apple.com/in/app/id6753784804',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.lvlupnow',
    },
  },
  {
    id: 'mamma',
    name: 'Mamma Healthcare',
    colorToken: 'magenta',
    textOn: 'white',
    badge: 'Nov 2025 to present. Built from scratch.',
    builtFromScratch: true,
    lead: 'Physiotherapy-at-home marketplace.',
    facts: [
      {
        text: 'One React Native app for clients, providers and doctors: multi-slot booking, Razorpay, push, biometrics, multiple languages.',
      },
      {
        text: 'Node.js backend and React admin: timed provider offers, referral commissions with tax, consent and invoice PDFs.',
      },
    ],
    shots: [
      shot('mm-login', 'Sign in as client, therapist or associate', 1237, 'Sign in by role'),
      shot('mm-home', 'Appointment with completion code and calendar', 1237, 'Appointments'),
      shot('mm-services', 'Therapist choosing services', 1237, 'Provider setup'),
      shot('mm-order', 'New order with accept and reject', 1237, 'New order offer'),
    ],
    storeLinks: {
      googlePlay: 'https://play.google.com/store/apps/details?id=com.mammahealthcare',
    },
  },
  {
    id: 'budget',
    name: 'Calendar Budget',
    colorToken: 'tangerine',
    textOn: 'ink',
    badge: 'Jul 2024 to present',
    builtFromScratch: false,
    lead: 'Calendar-based budgeting app.',
    facts: [
      {
        text: 'Custom calendar views, budget alerts, themes, multiple languages, crash analytics, social and biometric login.',
      },
      {
        text: 'Account setup redesign, repeating transactions, bank reconciliation fixes and native performance tuning.',
      },
    ],
    shots: [
      shot('cb-calendar', 'Month calendar with daily balances', 1298, 'Calendar'),
      shot('cb-trends', 'Category trends line chart in dark mode', 1298, 'Trends, dark mode'),
      shot('cb-categories', 'Category budgets', 1298, 'Categories'),
    ],
    storeLinks: {
      appStore: 'https://apps.apple.com/app/id1437594497',
      googlePlay: 'https://play.google.com/store/apps/details?id=com.calendarbudget.mobile',
    },
  },
]

export const heroPhones: HeroPhone[] = [
  {
    projectId: 'ranking',
    href: '#ranking',
    pill: 'Map Ranking',
    colorToken: 'cobalt',
    textOn: 'white',
    screen: phoneScreen('mr-home', 'Map Ranking app, check-in list', 1298),
  },
  {
    projectId: 'lvlup',
    href: '#lvlup',
    pill: 'LVL UP',
    colorToken: 'aqua',
    textOn: 'ink',
    screen: phoneScreen('lv-home', 'LVL UP app, home screen', 1298),
  },
  {
    projectId: 'mamma',
    href: '#mamma',
    pill: 'Mamma Healthcare',
    colorToken: 'magenta',
    textOn: 'white',
    screen: phoneScreen('mm-home', 'Mamma Healthcare app, appointments', 1237),
  },
  {
    projectId: 'budget',
    href: '#budget',
    pill: 'Calendar Budget',
    colorToken: 'tangerine',
    textOn: 'ink',
    screen: phoneScreen('cb-calendar', 'Calendar Budget app, month view', 1298),
  },
]

export function projectById(id: ProjectId): Project {
  const project = projects.find((item) => item.id === id)
  if (!project) throw new Error(`Unknown project: ${id}`)
  return project
}
