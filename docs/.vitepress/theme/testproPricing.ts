// Shared by the TestPro page and the purchase confirmation page.

// Cyber week: 50% off the first year until the end of 11 Dec 2026, Pacific time.
export const PROMO_ENDS_AT = Date.parse('2026-12-12T08:00:00Z')

// Pages start from the promo state at build time, so the browser hydrates the same HTML
// the server rendered, then switch to the visitor's clock on mount. Starting from the
// visitor's clock instead leaves the hydrated Buy links with an expired promo code.
declare const __BUILT_AT__: number
export const PROMO_ACTIVE_AT_BUILD = __BUILT_AT__ < PROMO_ENDS_AT

export type Plan = 'starter' | 'team' | 'business'

// Yearly prices in USD, as the pricing cards show them.
export const PRICES: Record<Plan, { regular: number; promo: number }> = {
  starter: { regular: 395, promo: 198 },
  team: { regular: 995, promo: 498 },
  business: { regular: 4900, promo: 2450 },
}

export const isPlan = (value: unknown): value is Plan =>
  typeof value === 'string' && Object.prototype.hasOwnProperty.call(PRICES, value)
