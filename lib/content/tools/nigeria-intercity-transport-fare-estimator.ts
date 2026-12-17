// 📁 lib/content/tools/nigeria-intercity-transport-fare-estimator.ts
// Distances are approximate road distances. No bus fares are asserted: fares and fuel price are inputs.
import type { ToolContent } from './types'

const content: ToolContent = {
  title: 'Intercity Travel Cost Nigeria: Drive vs Bus (Lagos, Abuja, Kano, Port Harcourt)',
  description:
    'Compare the cost of driving between Nigerian cities with a bus or car-park fare, and see how many people need to share a trip for driving to be cheaper.',
  meta_description:
    'Is it cheaper to drive or take a bus from Lagos to Abuja? Estimate fuel, tolls and cost per person for intercity trips and compare with the fare.',
  article_title: 'Driving vs Taking the Bus Between Nigerian Cities',
  last_updated: '2026-11-27',
  article_body: `Whether it is cheaper to drive or take a bus depends on fuel prices, your car's consumption, tolls and how many people share the trip. This tool lets you compare.

## Approximate road distances

| Route | Distance (km) |
|---|---|
| Lagos to Abeokuta | 80 |
| Lagos to Ibadan | 125 |
| Benin City to Onitsha | 140 |
| Abuja to Kaduna | 190 |
| Kaduna to Kano | 220 |
| Abuja to Jos | 300 |
| Lagos to Benin City | 320 |
| Abuja to Kano | 400 |
| Lagos to Enugu | 600 |
| Lagos to Port Harcourt | 600 |
| Lagos to Abuja | 760 |

These are approximate road distances. The exact distance depends on your route.

## The sums

- **Litres** = distance ÷ your car's km per litre
- **Fuel cost** = litres × pump price
- **Driving cost** = fuel + tolls + other costs
- **Cost per person** = driving cost ÷ people sharing

## Comparing with a fare

Enter the one-way fare you were quoted. The tool compares it with the per-person driving cost and shows how many people must share the trip for driving to be cheaper.

## What the comparison leaves out

Wear and tear, insurance, depreciation, the risk of breakdowns and your own time are not counted, and neither is the convenience of door-to-door travel. Use your car's real km per litre for the best estimate.`,
  faq: [
    {
      q: 'Is it cheaper to drive or take a bus from Lagos to Abuja?',
      a: 'It depends on fuel price, your car\'s km per litre, tolls and how many people share the trip. Enter your figures and the bus fare you were quoted for the comparison.',
    },
    {
      q: 'How far is Lagos from Abuja by road?',
      a: 'About 760 km, depending on the route taken.',
    },
    {
      q: 'How do I work out fuel for an intercity trip?',
      a: 'Divide the distance by your car\'s km per litre to get litres, then multiply by the pump price.',
    },
    {
      q: 'How many people need to share for driving to be cheaper?',
      a: 'Enter the one-way fare. The tool shows the number of people at which the per-person driving cost falls below the fare.',
    },
    {
      q: 'Does the estimate include car wear and tear?',
      a: 'No. It covers fuel, tolls and the costs you enter. Depreciation, insurance and maintenance are extra.',
    },
    {
      q: 'Are these transport fares exact?',
      a: 'No. Fares such as Abuja to Lagos change with fuel prices, operator and season.',
    },
  ],
}

export default content
