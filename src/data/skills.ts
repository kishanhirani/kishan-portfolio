import type { Skill } from './types.ts'

export const skillsTitle = 'Map legend: skills'

export const skills: Skill[] = [
  {
    id: 'mobile',
    name: 'Mobile',
    colorToken: 'cobalt',
    items: [
      'React Native (CLI, Expo)',
      'New Architecture',
      'Swift and Android native modules',
      'Redux Toolkit',
      'React Navigation',
      'Reanimated',
      'MMKV',
      'OTA',
      'Sentry',
    ],
  },
  {
    id: 'backend',
    name: 'Backend',
    colorToken: 'green',
    items: [
      'Node.js',
      'TypeScript',
      'Express',
      'MongoDB',
      'Mongoose',
      'REST',
      'OAuth',
      'JWT',
      'MCP',
      'Redis',
      'cron pipelines',
      'Winston',
    ],
  },
  {
    id: 'integrations',
    name: 'Integrations',
    colorToken: 'magenta',
    items: [
      'Stripe',
      'Razorpay',
      'Google Business Profile',
      'Meta',
      'YouTube',
      'TikTok',
      'WhatsApp Cloud API',
      'Firebase push',
    ],
  },
  {
    id: 'web-infra',
    name: 'Web and infra',
    colorToken: 'tangerine',
    items: [
      'React',
      'MUI',
      'Vite',
      'deck.gl',
      'Google Maps',
      'Chart.js',
      'AWS (EC2, SES, SNS)',
      'Cloudflare R2',
      'PM2',
      'Nginx',
      'Git',
    ],
  },
]
