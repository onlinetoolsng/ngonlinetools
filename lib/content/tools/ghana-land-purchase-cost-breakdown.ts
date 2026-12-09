// 📁 lib/content/tools/ghana-land-purchase-cost-breakdown.ts
// Fees: Lands Commission published schedule as reported by Yen.com.gh (2026); stamp duty and legal fee ranges from MyJoyOnline and GlobalPropertyGuide.
import type { ToolContent } from './types'

const content: ToolContent = {
  title: "Ghana Land Purchase Costs: Stamp Duty & Fees 2026",
  description:
    'Add up the costs of buying land in Ghana on top of the price: stamp duty, Lands Commission search and registration fees, lawyer, agent and survey.',
  meta_description:
    "Ghana land purchase costs: add stamp duty, Lands Commission fees, lawyer, agent and survey costs to the price. Free calculator with a full breakdown.",
  article_title: 'What It Costs to Buy and Register Land in Ghana',
  last_updated: '2026-11-27',
  source_url: 'https://yen.com.gh/real-estate/314541-land-registration-fees-ghana-2026-full-list-official-charges/',
  article_body: `Ghana land purchase costs go well beyond the price of the land. This calculator adds stamp duty, Lands Commission fees, lawyer, agent and survey costs.

The price of land in Ghana is only part of what you pay. These are the main extra costs.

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

Do an official Lands Commission search before paying, use a licensed lawyer, and confirm the site plan and signatures. Foreigners may hold leases, not freehold.

## Common mistakes when buying land

- **Paying before a search.** Do an official Lands Commission search first to confirm the owner.
- **Forgetting stamp duty.** It must be paid before the Lands Commission accepts registration.
- **Skipping a licensed lawyer.** The lawyer checks the seller's right to sell, drafts the indenture and handles registration.

## Typical total

Guides put stamp duty, Lands Commission fees and legal costs at roughly 6% to 8% of the price for a straightforward resale. Enter your own rates for an exact estimate.`,
  keywords: [
    "Ghana land purchase costs",
    "cost of buying land in Ghana",
    "Ghana stamp duty on land",
    "Lands Commission fees 2026",
    "land registration fees Ghana",
    "land indenture cost",
    "Ghana land title cost",
    "buying land in Ghana lawyer fees",
    "land search fee Ghana",
  ],
  key_takeaways: [
    "Lands Commission fees: first registration GH₵1,148 to 1,178 per acre, transfer GH₵973 per acre, plus search and deed fees.",
    "Stamp duty is tiered, from about 0.25% to 1% of value; lawyers commonly charge 2% to 6%.",
    "Foreigners may hold leases, not freehold.",
  ],
  methodology: "Fees are added from the Lands Commission schedule as reported for 2026, with stamp duty, lawyer and agent as percentages of price that you can edit. Registration fees are charged per acre or part of an acre.",
  sources: [
    { label: "Ghana Lands Commission", url: "https://www.lc.gov.gh" },
    { label: "Yen.com.gh: land registration fees 2026", url: "https://yen.com.gh/real-estate/314541-land-registration-fees-ghana-2026-full-list-official-charges/" },
  ],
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
  ],
}

export default content
