---
layout: page
title: "Thanks for buying TestPro"
head: [[meta, { name: robots, content: noindex }]]
---

<script setup>
import { onMounted } from 'vue'
import { track } from '../.vitepress/theme/analytics'
import { PRICES, PROMO_ENDS_AT, isPlan } from '../.vitepress/theme/testproPricing'

// Stripe redirects here after payment: /pro/thanks?plan=team&session_id={CHECKOUT_SESSION_ID}
// The revenue is the price the pricing card showed at the time of purchase.
onMounted(() => {
  const params = new URLSearchParams(window.location.search)
  const plan = params.get('plan')
  if (!isPlan(plan)) return

  // Count each checkout once, even if the page is reloaded or reopened.
  const key = `testpro-purchase:${params.get('session_id') ?? plan}`
  try {
    if (localStorage.getItem(key)) return
    localStorage.setItem(key, '1')
  } catch {}

  const promo = Date.now() < PROMO_ENDS_AT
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
