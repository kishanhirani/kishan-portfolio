# Motion, states and responsive behaviour

## Motion
| What | Behaviour |
| --- | --- |
| Page load (one moment) | Start line draws right to left (1.1s). Four hero phones drop in (300ms start, 140ms apart). Name rises into place (0.8s). |
| Route line | Draws with scroll and changes color at each station. (The mockup shows it already drawn.) |
| Scroll dot | A dot stays on the line at mid screen and highlights the matching legend item. |
| Project panels | Stick at 76, 88, 100 and 112px and stack. A panel taller than the window must scroll fully before it pins. No sticking on phone. |
| Hero phones | Hover lifts. Click goes to the project. |
| Browser tabs | Switch the dashboard screenshot. |
| Ticker | 60s per loop, opposite directions, pauses on hover. |
| AI walkthrough | Four stations light 600ms apart, then the reply shows. First prompt starts completed. |
| Station dots | 1s pulse ring on hover. |

Do not fade and slide every element.
Reduce motion: no draw, drop, slide or pulse; ticker wraps as a static list; AI steps complete at once.

## States
- Buttons: hover lifts 3px, pressed returns, keyboard focus is a 3px ring with 4px gap.
- Nav legend: current item has a thicker line, bolder label and light background.
- Tabs and prompt pills: selected is filled and exposed with `aria-pressed`.
- Click to enlarge view: closes with Escape and returns focus.

## Responsive
- Tablet: single column, legend becomes color bars only.
- Phone: straight route on the left edge, panels are a plain list, screenshot rows become sideways
  swipe strips with snapping (about 72% width each), hero phones sit below the intro.
