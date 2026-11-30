# Design: how it should look

## Big idea
The page is one transit map. Each project is a line with its own color. One continuous route line
starts in the hero, travels down the page, changes color at each section and ends at the contact button.
Each section is a station. This is the one memorable element, so keep everything around it clean.

## Color
| Token | Hex | Use |
| --- | --- | --- |
| daylight | #F4F7FF | page background |
| ink | #101442 | text, dark blocks |
| white | #FFFFFF | cards |
| cobalt | #2E46F5 | Map Ranking (white text) |
| aqua | #00C2E0 | LVL UP (ink text) |
| magenta | #D6196F | Mamma Healthcare (white text) |
| tangerine | #FF8A1F | Calendar Budget (ink text) |
| green | #18C97E | AI and MCP (ink text) |
| yellow | #FFC800 | Native work (ink text) |

Big, solid, confident color fields. Sections are flooded with their line color.

## Type
- Headlines: Plus Jakarta Sans 700 to 800, letter spacing -0.02em, line height about 1.08.
- Body: Instrument Sans 400 to 600.
- Self host both fonts.
- Sentence case. Left aligned. Body lines under 75 characters.

| Style | Desktop | Tablet | Phone |
| --- | --- | --- | --- |
| Hero name | 108 | 104 | 58 |
| Section title | 54 | 46 | 34 |
| Card title | 40 | 40 | 28 |
| Big numbers | 84 | 84 | 64 |
| Lead | 21 | 21 | 18 |
| Body | 17 | 17 | 16 |

Project names are larger and fluid (about 36 to 92px).

## Layout
- Content width 1200, 12 columns, 24 gap. Side padding 120 desktop.
- Breakpoints: tablet below 1100, phone below 600.
- Radius: 32 big panels, 16 inner cards, full pills.
- Vary composition per section. Not everything is the same card.

## Route line
- 12px wide (8 phone) with a white casing of 5px (3 phone) so it reads on any color.
- Runs down the left: x = 48 desktop, 28 tablet, 14 phone.
- Bends at 45 degrees between sections, shifting 24px (straight on phone).
- Station dot per section: 34px white circle with 7px ink border.
- Hero: starts with a terminus dot at the right, runs left under the hero, rounds the corner and goes down.
- Contact: turns right into the email button.

## Sections, in order
1. **Nav** (sticky, white, 76px): name, six color line legend (Ranking, LVL UP, Mamma, Budget, AI, Native),
   "Contact me" (jumps to the Contact section). Tablet shows color bars only. Phone shows name and "Contact me".
2. **Hero** (daylight): left 5 columns text, right 7 columns four phones fanned and slightly rotated,
   each with a line color pill that links to its project. Phones: `mr-home`, `lv-home`, `mm-home`, `cb-calendar`.
   No gridded rank map here.
3. **Numbers** (white): four stations on one horizontal cobalt line, large number plus short label. 2x2 on smaller screens.
4. **Tech ticker**: two angled bands (ink with white text, yellow with ink text) moving in opposite directions.
5. **Four project panels**, full width, rounded top, flooded with line color, stacking on scroll.
   - **Map Ranking** (cobalt): title, large browser frame with three tabs
     (`web-checkin` default, `web-heatmap`, `web-apps`), three staggered phones
     (`mr-home`, `mr-platforms`, `mr-settings`), six facts in a 3 column grid.
   - **LVL UP** (aqua): three phones left (`lv-home`, `lv-order`, `lv-refer`), text right.
   - **Mamma Healthcare** (magenta): title and text on top, four staggered phones
     (`mm-login`, `mm-home`, `mm-services`, `mm-order`).
   - **Calendar Budget** (tangerine): text and store buttons left, three phones right
     (`cb-calendar`, `cb-trends`, `cb-categories`).
6. **Also made** (white): two dashed outline boxes.
7. **AI and MCP** (green): facts left, three prompt pills and a station by station walkthrough right.
8. **Native** (yellow): exploded view of three slabs with hard ink shadows (JavaScript white, iOS ink,
   Android daylight), each stepped further right and joined by vertical connectors.
9. **Experience** (daylight): horizontal timeline, vertical on phone.
10. **Skills** (white): map legend rows, a color line, group name and outlined chips.
11. **How I work** (daylight): three white cards with a thick colored top edge (cobalt, magenta, green).
12. **Contact** (ink): huge headline, large white pill button where the line ends, small location line.

## Screenshot frames
- Phone: 7px ink border (4px in the small hero), 34px radius, thin white outer ring. Caption under each.
- Browser: ink top bar with three dots and pill tabs, white screen, 16px radius. Screen ratio 1284:838,
  show the whole image from the top.
- Visitors should be able to see detail: add a click to enlarge view (new compared with the mockup).
