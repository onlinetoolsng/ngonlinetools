// 📁 lib/content/tools/ghana-land-purchase-cost-breakdown.ts
// Fees: Lands Commission published schedule as reported by Yen.com.gh (2026); stamp duty and legal fee ranges from MyJoyOnline and GlobalPropertyGuide.
import type { ToolContent } from './types'

const content: ToolContent = {
  title: 'Ghana Land Purchase Costs 2026: Stamp Duty, Lands Commission Fees & Lawyer',
  description:
    'Add up the costs of buying land in Ghana on top of the price: stamp duty, Lands Commission search and registration fees, lawyer, agent and survey.',
  meta_description:
    'What does it cost to buy land in Ghana beyond the price? Stamp duty 0.25-1%, Lands Commission fees per acre, lawyer fees. Free breakdown calculator.',
  article_title: 'What It Costs to Buy and Register Land in Ghana',
  last_updated: '2026-11-27',
  source_url: 'https://yen.com.gh/real-estate/314541-land-registration-fees-ghana-2026-full-list-official-charges/',
  article_body: `The price of land in Ghana is only part of what you pay. These are the main extra costs.

## Lands Commission fees (2026 schedule as reported)

| Item | Fee |
|---|---|
| First land registration | GH₵1,148 to GH₵1,178 per acre or part of an acre |
| Transfer of land | GH₵973 per acre or part of an acre |
| Deed registration (residential) | GH₵283 |
| Land certificate search | GH₵163 |
| Consolidated administrative search, Greater Accra | GH₵237.50 |
| Administrative search, specified other regions | GH₵132.50 |

The Commission's processing fee for stamping is separate from the duty itself.

## Stamp duty

Stamp duty is paid by the buyer to the Ghana Revenue Authority. It is tiered, from about 0.25% on low values to about 1% on higher values (one guide cites 1% above GH₵50,000). Sources differ on the exact bands, so the calculator lets you set the rate. You must pay it before the Lands Commission will accept your registration.

## Lawyer, agent and survey

A licensed lawyer does the title search, checks the seller's right to sell, drafts the indenture and handles registration. Fees are commonly quoted at 2% to 6% of the price and are negotiable. Agents often charge 3% to 10%. A licensed surveyor prepares the site plan, and quotes vary, so ask for one.

## Typical total

Published guides put stamp duty, Lands Commission fees and legal costs together at roughly 6% to 8% of the price for a straightforward resale. Use the calculator for your own numbers.

## Protect yourself

Do an official Lands Commission search before paying, use a licensed lawyer, and confirm the site plan and signatures. Foreigners may hold leases, not freehold.`,
  faq: [
    {
      q: 'How much is stamp duty on land in Ghana?',
      a: 'It is tiered, from about 0.25% to about 1% of the property value, and paid by the buyer to the GRA. Check the band that applies to your price.',
    },
    {
      q: 'How much does it cost to register land at the Lands Commission?',
      a: 'The published schedule lists first registration at GH₵1,148 to GH₵1,178 per acre or part of an acre, and transfers at GH₵973 per acre or part, plus search and deed fees.',
    },
    {
      q: 'How much do lawyers charge for buying land in Ghana?',
      a: 'Commonly 2% to 6% of the price, and it is negotiable. A licensed lawyer is essential for the search, indenture and registration.',
    },
    {
      q: 'What is the total cost of buying land in Ghana on top of the price?',
      a: 'Guides put stamp duty, Lands Commission fees and legal costs at roughly 6% to 8% of the price for a straightforward resale. Use the calculator for your figures.',
    },
    {
      q: 'Can a foreigner buy land in Ghana?',
      a: 'Foreigners may hold long leases but not freehold land.',
    },
    {
      q: 'Why do I need an official land search?',
      a: 'It confirms who the registered owner is and whether the land is free of disputes, before you pay.',
    },
    {
      q: 'What goes into the cost of land registration in Ghana?',
      a: 'Search fees, site plan, stamp duty, registration fees and legal charges. Confirm current fees with the Lands Commission.',
    },
  ],
}

export default content
