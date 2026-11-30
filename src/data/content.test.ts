import { describe, expect, it } from 'vitest'
import contentMd from '../../docs/content.md?raw'
import { ai, alsoMade, alsoMadeTitle, contact, contactLinks, experience, hero, howIWork, meta, native, numbers, ticker, walkthrough } from './content.ts'
import { navItems } from './nav.ts'
import { heroPhones, projects } from './projects.ts'
import { skills } from './skills.ts'

const EM_DASH = new RegExp(String.fromCharCode(0x2014))
const EMOJI = /\p{Extended_Pictographic}/u
const PHONE = /(?:\+?\d[\s().-]?){9,}/
const LONG_DIGITS = /\d{9,}/
const APPROVED_WHATSAPP = 'https://wa.me/919408088399'
const APP_STORE_URL = /^https:\/\/apps\.apple\.com\/(?:in\/)?app\/id\d+$/

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out))
  else if (value && typeof value === 'object') Object.values(value).forEach((v) => collectStrings(v, out))
  return out
}

const allData = {
  meta,
  hero,
  numbers,
  ticker,
  alsoMade,
  ai,
  walkthrough,
  native,
  experience,
  howIWork,
  contact,
  contactLinks,
  projects,
  heroPhones,
  skills,
  navItems,
}

const sections = new Map<string, string[]>()
for (const block of contentMd.split(/^## /m).slice(1)) {
  const [heading, ...body] = block.split('\n')
  sections.set(heading.trim(), body)
}

function section(prefix: string): string[] {
  for (const [heading, body] of sections) if (heading.startsWith(prefix)) return body
  throw new Error(`Section not found: ${prefix}`)
}

function field(lines: string[], name: string): string {
  const line = lines.find((l) => l.startsWith(`${name}: `))
  if (!line) throw new Error(`Field not found: ${name}`)
  return line.slice(name.length + 2).replace(/\s*\(.*\)\s*$/, '').trim()
}

function bulletsBeforeLabels(lines: string[]): string[] {
  const stop = lines.findIndex((l) => /^(Tabs|Buttons|Captions):/.test(l))
  return lines
    .slice(0, stop === -1 ? undefined : stop)
    .filter((l) => l.startsWith('- '))
    .map((l) => l.slice(2))
}

function splitTopLevel(text: string): string[] {
  const parts: string[] = []
  let depth = 0
  let current = ''
  for (const ch of text) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === ',' && depth === 0) {
      parts.push(current.trim())
      current = ''
    } else current += ch
  }
  parts.push(current.trim())
  return parts
}

describe('copy hygiene', () => {
  const strings = collectStrings(allData).filter((s) => !s.startsWith('http') && !s.startsWith('/screens/'))

  it('has no em dash in any data string', () => {
    expect(strings.filter((s) => EM_DASH.test(s))).toEqual([])
  })

  it('has no emoji in any data string', () => {
    expect(strings.filter((s) => EMOJI.test(s))).toEqual([])
  })

  it('has no phone number pattern in any data string', () => {
    expect(strings.filter((s) => PHONE.test(s))).toEqual([])
  })

  it('allows exactly one phone number, the approved WhatsApp link, plus App Store ids', () => {
    const urls = collectStrings(allData).filter((s) => s.startsWith('http') && LONG_DIGITS.test(s))
    const appStoreIds = urls.filter((url) => APP_STORE_URL.test(url))
    expect(urls.filter((url) => !APP_STORE_URL.test(url))).toEqual([APPROVED_WHATSAPP])
    expect(appStoreIds.sort()).toEqual(projects.flatMap((p) => (p.storeLinks?.appStore ? [p.storeLinks.appStore] : [])).sort())
  })
})

describe('built from scratch rule', () => {
  it('is true only for Map Ranking and Mamma Healthcare', () => {
    const scratch = projects.filter((p) => p.builtFromScratch).map((p) => p.name)
    expect(scratch).toEqual(['Map Ranking', 'Mamma Healthcare'])
  })

  it('never puts the phrase in the LVL UP or Calendar Budget copy', () => {
    for (const name of ['LVL UP', 'Calendar Budget']) {
      const project = projects.find((p) => p.name === name)
      expect(project?.builtFromScratch).toBe(false)
      expect(collectStrings(project).some((s) => /built from scratch/i.test(s))).toBe(false)
    }
  })

  it('shows the phrase in a badge exactly when builtFromScratch is true', () => {
    for (const p of projects) expect(/built from scratch/i.test(p.badge)).toBe(p.builtFromScratch)
  })
})

describe('projects match content.md', () => {
  const headings: Record<string, string> = {
    ranking: 'Map Ranking',
    lvlup: 'LVL UP',
    mamma: 'Mamma Healthcare',
    budget: 'Calendar Budget',
  }

  for (const project of projects) {
    describe(project.name, () => {
      const lines = section(headings[project.id])

      it('badge and lead match', () => {
        expect(project.badge).toBe(field(lines, 'Badge'))
        expect(project.lead).toBe(field(lines, 'Lead'))
      })

      it('facts match the bullets', () => {
        const facts = project.facts.map((f) => (f.label ? `**${f.label}:** ${f.text}` : f.text))
        expect(facts).toEqual(bulletsBeforeLabels(lines))
      })

      it('captions match in order', () => {
        expect(project.shots.map((s) => s.caption).join(', ')).toBe(field(lines, 'Captions'))
      })

      it('every screenshot has alt text and numeric dimensions', () => {
        const screens = [...project.shots.map((s) => s.screen), ...(project.webTabs?.map((t) => t.screen) ?? [])]
        for (const s of screens) {
          expect(s.alt.length).toBeGreaterThan(0)
          expect(s.width).toBeGreaterThan(0)
          expect(s.height).toBeGreaterThan(0)
          expect(s.src).toBe(`/screens/${s.id}.jpg`)
        }
      })
    })
  }

  it('Map Ranking tabs match and default to web-checkin', () => {
    const ranking = projects[0]
    expect(ranking.webTabs?.map((t) => t.name).join(', ')).toBe(field(section('Map Ranking'), 'Tabs'))
    expect(ranking.webTabs?.map((t) => t.id)).toEqual([
      'web-checkin',
      'web-platforms',
      'web-connectors',
      'web-heatmap',
      'web-apps',
      'web-reviews',
      'web-widgets',
      'web-gallery',
    ])
    expect(ranking.defaultWebTabId).toBe('web-checkin')
  })

  it('store and dashboard buttons match the Buttons list in content.md', () => {
    for (const project of projects) {
      const lines = section(headings[project.id])
      const start = lines.findIndex((l) => l.startsWith('Buttons:'))
      const listed = new Map<string, string>()
      if (start !== -1) {
        for (const line of lines.slice(start + 1)) {
          if (!line.startsWith('- ')) {
            if (line.trim() === '') continue
            break
          }
          const [label, ...rest] = line.slice(2).split(': ')
          listed.set(label, rest.join(': '))
        }
      }
      expect(project.storeLinks?.appStore).toBe(listed.get('App Store'))
      expect(project.storeLinks?.googlePlay).toBe(listed.get('Google Play'))
      expect(project.dashboardUrl).toBe(listed.get('Web dashboard'))
    }
  })

  it('only Mamma Healthcare lacks an App Store link, because no listing exists', () => {
    expect(projects.filter((p) => !p.storeLinks?.appStore).map((p) => p.id)).toEqual(['mamma'])
    expect(projects.every((p) => p.storeLinks?.googlePlay)).toBe(true)
    expect(projects.filter((p) => p.dashboardUrl).map((p) => p.id)).toEqual(['ranking'])
  })

  it('hero phones link to the four project anchors', () => {
    expect(heroPhones.map((p) => p.href)).toEqual(['#ranking', '#lvlup', '#mamma', '#budget'])
    expect(heroPhones.map((p) => p.screen.id)).toEqual(['mr-home', 'lv-home', 'mm-home', 'cb-calendar'])
  })
})

describe('other sections match content.md', () => {
  it('role and email match', () => {
    const lines = section('Meta')
    expect(lines).toContain(`- Role: ${meta.role}`)
    expect(lines).toContain(`- Email: ${meta.email} (mailto)`)
    expect(meta.mailto).toBe(`mailto:${meta.email}`)
  })

  it('hero line, location and buttons match', () => {
    const lines = section('Hero')
    expect(lines).toContain(`- Line: ${hero.line}`)
    expect(lines).toContain(`- Location: ${hero.location}`)
    expect(lines).toContain(`- Buttons: "${hero.contactButton}", "${hero.workButton}"`)
  })

  it('numbers match', () => {
    const lines = section('Numbers').filter((l) => l.startsWith('- '))
    expect(numbers.map((n) => `- ${n.value} : ${n.label}`)).toEqual(lines)
  })

  it('ticker matches', () => {
    expect(ticker.join(', ')).toBe(section('Ticker').find((l) => l.trim())?.trim())
  })

  it('also made matches', () => {
    expect(section('Also made').length).toBeGreaterThan(0)
    expect(alsoMadeTitle).toBe('Also made')
    const lines = section('Also made').filter((l) => l.startsWith('- '))
    expect(alsoMade.map((a) => `- ${a.name}: ${a.description}`)).toEqual(lines)
  })

  it('AI walkthrough rows match the table', () => {
    const rows = section('AI and MCP')
      .filter((l) => l.startsWith('| ') && !l.startsWith('| Prompt') && !l.startsWith('| ---'))
      .map((l) => l.slice(2, -2).split(' | '))
    expect(walkthrough.map((w) => [w.prompt, w.steps.join(', '), w.reply])).toEqual(rows)
    expect(walkthrough).toHaveLength(3)
    for (const w of walkthrough) expect(w.steps).toHaveLength(4)
  })

  it('AI facts, title, disclaimer and step states match', () => {
    const lines = section('AI and MCP')
    expect(contentMd).toContain(`Title: "${ai.title}"`)
    expect(lines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2))).toEqual(ai.facts)
    expect(contentMd).toContain(`"${ai.disclaimer}"`)
    expect(lines).toContain(`Step states: ${ai.stepStates.join(', ')}. While running: "${ai.workingLabel}"`)
  })

  it('native copy matches', () => {
    const lines = section('Native')
    expect(lines).toContain(`Lead: ${native.lead}`)
    const [js, ios, android] = lines.filter((l) => l.startsWith('- '))
    expect(js).toBe(`- JavaScript: ${native.slabs[0].items.join(' / ')}`)
    expect(ios).toBe(`- iOS: ${native.slabs[1].items[0]}`)
    expect(android).toBe(`- Android: ${native.slabs[2].items[0]}`)
  })

  it('experience matches', () => {
    const lines = section('Experience').filter((l) => l.startsWith('- '))
    expect(experience.map((e) => `- ${e.period}: ${e.title}, ${e.org}`)).toEqual(lines)
  })

  it('skills match, split outside parentheses', () => {
    const lines = section('Skills').filter((l) => l.startsWith('- '))
    expect(lines).toHaveLength(skills.length)
    skills.forEach((group, i) => {
      const match = /^- (.+?) \((\w+)\): (.+)$/.exec(lines[i])
      expect(match).not.toBeNull()
      expect(group.name).toBe(match?.[1])
      expect(group.colorToken).toBe(match?.[2])
      expect(group.items).toEqual(splitTopLevel(match?.[3] ?? ''))
    })
    expect(skills.map((s) => s.colorToken)).toEqual(['cobalt', 'green', 'magenta', 'tangerine'])
  })

  it('how I work and contact match', () => {
    const lines = section('How I work').filter((l) => l.startsWith('- '))
    expect(howIWork.cards.map((c) => `- ${c.text}`)).toEqual(lines)
    const contactLines = section('Contact')
    expect(contactLines).toContain(`- Button: ${contact.buttonLabel}`)
    expect(contactLines).toContain(`- Small: ${contact.location}`)
    expect(contentMd).toContain(`Title: "${contact.title}"`)
  })

  it('contact links match the documented, approved values', () => {
    expect(contentMd).toContain('- GitHub: https://github.com/kishanhirani')
    expect(contentMd).toContain('- LinkedIn: https://www.linkedin.com/in/kishan-hirani-8a9b78334')
    expect(contentMd).toContain(`- WhatsApp: ${APPROVED_WHATSAPP}`)
    expect(contentMd.toLowerCase()).not.toContain('discord')
    expect(contactLinks.map((l) => [l.id, l.href])).toEqual([
      ['github', 'https://github.com/kishanhirani'],
      ['linkedin', 'https://www.linkedin.com/in/kishan-hirani-8a9b78334'],
      ['whatsapp', APPROVED_WHATSAPP],
    ])
    expect(contactLinks.map((l) => l.id)).not.toContain('discord')
  })
})
