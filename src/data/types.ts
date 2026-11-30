export type LineColor = 'cobalt' | 'aqua' | 'magenta' | 'tangerine' | 'green' | 'yellow'

export type TextOn = 'white' | 'ink'

export type ProjectId = 'ranking' | 'lvlup' | 'mamma' | 'budget'

export interface Screen {
  id: string
  src: string
  alt: string
  width: number
  height: number
}

export interface Shot {
  screen: Screen
  caption: string
}

export interface WebTab {
  id: string
  name: string
  screen: Screen
}

export interface Fact {
  label?: string
  text: string
}

export interface StoreLinks {
  appStore?: string
  googlePlay?: string
}

export interface Project {
  id: ProjectId
  name: string
  colorToken: LineColor
  textOn: TextOn
  badge: string
  builtFromScratch: boolean
  lead: string
  facts: Fact[]
  shots: Shot[]
  webTabs?: WebTab[]
  defaultWebTabId?: string
  storeLinks?: StoreLinks
  dashboardUrl?: string
}

export interface HeroPhone {
  projectId: ProjectId
  href: string
  pill: string
  colorToken: LineColor
  textOn: TextOn
  screen: Screen
}

export interface Skill {
  id: string
  name: string
  colorToken: LineColor
  items: string[]
}

export interface Experience {
  period: string
  title: string
  org: string
}

export interface NavItem {
  id: string
  label: string
  href: string
  colorToken: LineColor
  textOn: TextOn
}

export interface NumberStat {
  value: string
  label: string
}

export interface AlsoMadeItem {
  name: string
  description: string
}

export interface WalkthroughPrompt {
  id: string
  prompt: string
  steps: string[]
  reply: string
}

export interface NativeSlab {
  id: string
  layer: string
  surface: 'white' | 'ink' | 'daylight'
  items: string[]
}

export interface WorkCard {
  colorToken: LineColor
  text: string
}

export interface ContactLink {
  id: 'github' | 'linkedin' | 'whatsapp'
  label: string
  href: string
}
