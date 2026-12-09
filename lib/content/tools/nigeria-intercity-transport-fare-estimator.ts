// 📁 lib/content/tools/nigeria-intercity-transport-fare-estimator.ts
// Distances are approximate road distances. No bus fares are asserted: fares and fuel price are inputs.
import type { ToolContent } from './types'

const content: ToolContent = {
  title: "Intercity Travel Cost Nigeria: Drive vs Bus",
  description:
    'Compare the cost of driving between Nigerian cities with a bus or car-park fare, and see how many people need to share a trip for driving to be cheaper.',
  meta_description:
    "Intercity travel cost Nigeria: compare driving with a bus fare on Lagos, Abuja, Kano and Port Harcourt routes, with fuel, tolls and cost per person.",
  article_title: 'Driving vs Taking the Bus Between Nigerian Cities',
  last_updated: '2026-11-27',
  article_body: `Intercity travel cost in Nigeria depends on distance, fuel price, tolls and how many people share the trip. This estimator compares driving with a bus fare.

Whether it is cheaper to drive or take a bus depends on fuel prices, your car's consumption, tolls and how many people share the trip. This tool lets you compare.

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

Wear and tear, insurance, depreciation, the risk of breakdowns and your own time are not counted, and neither is the convenience of door-to-door travel. Use your car's real km per litre for the best estimate.

## Common mistakes when comparing travel costs

- **Counting fuel only.** Tolls, food, parking and wear on the car also count.
- **Ignoring the return trip.** A return journey doubles distance and fuel.
- **Comparing with an old fare.** Bus fares change, so enter the fare you were quoted today.

## Sharing the trip

If several people travel together, driving often becomes cheaper per person. Enter the number of passengers to see the break-even point against the bus fare.`,
  keywords: [
    "intercity travel cost Nigeria",
    "Lagos to Abuja travel cost",
    "drive vs bus Nigeria",
    "Lagos to Abuja distance",
    "fuel cost Lagos to Abuja",
    "intercity travel cost estimator",
    "cost of driving from Lagos to Ibadan",
    "Abuja to Kaduna distance",
    "travel cost per person",
  ],
  key_takeaways: [
    "Lagos to Abuja is about 760 km by road; Lagos to Ibadan about 125 km.",
    "Driving cost = fuel + tolls + other costs, divided by the people sharing.",
    "Enter a quoted bus fare to see how many people make driving cheaper.",
  ],
  methodology: "Fuel = distance ÷ your km per litre × the pump price you enter, plus tolls and other costs. Route distances are approximate road distances. No bus fares are built in.",
  sources: [],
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
  ],
}

export default content
