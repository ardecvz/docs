---
layout: page
title: "Thanks for buying TestPro"
head: [[meta, { name: robots, content: noindex }]]
---

<script setup>
import { onMounted } from 'vue'
import { track } from '../.vitepress/theme/analytics'
import { PRICES, PROMO_ENDS_AT, isPlan, recallPromo } from '../.vitepress/theme/testproPricing'

// Stripe redirects here after payment: /pro/thanks?plan=team&session_id={CHECKOUT_SESSION_ID}
// Plausible gets the price of the Buy click the visitor made, or, without a recent
// click in this browser, the price the pricing cards show now.
onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  const plan = params.get('plan')
  if (!isPlan(plan)) return

  // Count each checkout once. With a session id, across reloads and tabs; without
  // one, within this tab only, so a later purchase of the same plan still counts.
  const sessionId = params.get('session_id')
  const storage = sessionId ? localStorage : sessionStorage
  const key = `testpro-purchase:${sessionId ?? plan}`
  try {
    if (storage.getItem(key)) return
    storage.setItem(key, '1')
  } catch {}

  const promo = recallPromo(plan) ?? Date.now() < PROMO_ENDS_AT
  const amount = promo ? PRICES[plan].promo : PRICES[plan].regular
  track('Purchase', { props: { plan, promo }, revenue: { currency: 'USD', amount } })
})
</script>

<div class="thanks">

# Thank you for buying TestPro

We'll email your access token and install steps within one business day, to the address you used at checkout.

[Back to TestPro](/pro) · [TestProf documentation](/guide/getting_started)

</div>

<style scoped>
.thanks {
  max-width: 640px;
  margin: 96px auto;
  padding: 0 24px;
}
</style>
