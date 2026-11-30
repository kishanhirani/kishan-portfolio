import type { NavItem } from './types.ts'

export const navItems: NavItem[] = [
  { id: 'ranking', label: 'Map Ranking', href: '#ranking', colorToken: 'cobalt', textOn: 'white' },
  { id: 'lvlup', label: 'LVL UP', href: '#lvlup', colorToken: 'aqua', textOn: 'ink' },
  { id: 'mamma', label: 'Mamma Healthcare', href: '#mamma', colorToken: 'magenta', textOn: 'white' },
  { id: 'budget', label: 'Calendar Budget', href: '#budget', colorToken: 'tangerine', textOn: 'ink' },
  { id: 'ai', label: 'AI and MCP', href: '#ai', colorToken: 'green', textOn: 'ink' },
  { id: 'native', label: 'Native work', href: '#native', colorToken: 'yellow', textOn: 'ink' },
]

export const aboutLink = { label: 'About', href: '#experience' }
