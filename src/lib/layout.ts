export function layoutTop(element: HTMLElement, origin: HTMLElement): number {
  if (getComputedStyle(element).position === 'sticky') {
    const previous = element.previousElementSibling
    if (previous instanceof HTMLElement) return layoutTop(previous, origin) + previous.offsetHeight
    if (element.parentElement) return layoutTop(element.parentElement, origin)
  }
  return element.getBoundingClientRect().top - origin.getBoundingClientRect().top
}

export function documentTop(element: HTMLElement): number {
  return layoutTop(element, document.documentElement)
}

export function landingScrollTop(element: HTMLElement, navHeight: number): number {
  const style = getComputedStyle(element)
  const pinned = style.position === 'sticky' ? Math.max(parseFloat(style.top) || 0, navHeight) : navHeight
  return documentTop(element) - pinned
}
