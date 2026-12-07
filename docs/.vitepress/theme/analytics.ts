// Plausible custom events. The script tag lives in config.mts; a queue stub there
// keeps events sent before the script loads. Plausible ignores localhost.

type Props = Record<string, string | number | boolean>
type Options = {
  props?: Props
  revenue?: { currency: string; amount: number }
  callback?: () => void
}

declare global {
  interface Window {
    plausible?: ((event: string, options?: Options) => void) & { init?: (options?: object) => void }
  }
}

export const track = (event: string, options: Options = {}) => {
  if (typeof window === 'undefined') return
  if (window.plausible) window.plausible(event, options)
  else options.callback?.()
}

// For a link that leaves the site in the same tab (Stripe checkout): hold the
// navigation until the event is sent, at most FOLLOW_TIMEOUT_MS, so leaving the
// page doesn't cancel the request. New-tab clicks go straight through.
const FOLLOW_TIMEOUT_MS = 400
export const trackAndFollow = (event: string, e: MouseEvent, options: Options = {}) => {
  const link = e.currentTarget as HTMLAnchorElement | null
  const newTab = e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link?.target === '_blank'
  if (!link || e.defaultPrevented || newTab) {
    track(event, options)
    return
  }
  e.preventDefault()
  let followed = false
  const follow = () => {
    if (followed) return
    followed = true
    window.location.href = link.href
  }
  track(event, { ...options, callback: follow })
  window.setTimeout(follow, FOLLOW_TIMEOUT_MS)
}

// The top of the funnel: any click on a link to /pro from elsewhere on the site
// (the nav, the landing card, a guide page), with the page it came from.
// Links from /pro/thanks back to /pro don't count: those visitors have already bought.
export const trackLinksToTestPro = () => {
  document.addEventListener(
    'click',
    (e) => {
      const link = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!link) return
      const url = new URL(link.href, window.location.href)
      if (url.origin !== window.location.origin || url.pathname !== '/pro') return
      if (window.location.pathname === '/pro' || window.location.pathname.startsWith('/pro/')) return
      track('TestPro Link Clicked', { props: { from: window.location.pathname, to: url.pathname + url.hash } })
    },
    { capture: true },
  )
}

// Fires `event` once, the first time `el` reaches the upper 60% of the screen.
// A margin, unlike a visibility share, works for sections taller than the screen.
export const trackFirstView = (el: Element | null, event: string) => {
  if (!el || !('IntersectionObserver' in window)) return () => {}
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      track(event)
      observer.disconnect()
    },
    { rootMargin: '0px 0px -40% 0px' },
  )
  observer.observe(el)
  return () => observer.disconnect()
}
