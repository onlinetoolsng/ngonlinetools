// 📁 lib/content/tools/nigeria-haulage-trip-cost-calculator.ts
import type { ToolContent } from './types'

const content: ToolContent = {
  title: "Truck Trip Cost Calculator Nigeria: Cost per Tonne",
  description:
    'Work out the cost and profit of a haulage trip: fuel, driver pay, tolls, maintenance and other costs, with cost per tonne and per km.',
  meta_description:
    'How much does a truck trip cost in Nigeria? Free haulage calculator for fuel, driver pay, tolls and maintenance, with cost per tonne and trip profit.',
  article_title: 'How to Calculate the Cost of a Haulage Trip',
  last_updated: '2026-11-27',
  article_body: `A haulage trip makes money only if the freight you charge is higher than everything the trip costs. This calculator adds up those costs for a round trip.

## What goes into the cost

- **Fuel:** round-trip distance ÷ the truck's km per litre × the diesel price
- **Driver and crew pay** for the trip
- **Tolls, levies and checkpoint costs**
- **Maintenance per km:** tyres, servicing and repairs spread over distance
- **Other costs:** loading, parking, feeding

## What you get

The tool shows total trip cost, profit against the freight you charge, cost per tonne of load, cost per km and the margin. Compare the cost per tonne with what customers pay per tonne to see whether a route is worth taking.

## Tips

A paid return load spreads the same costs over two incomes, so enter its income with your freight. If you are unsure of your truck's km per litre, check it over a few full trips. Use real diesel prices and receipts, since these change often.

## What it leaves out

Truck purchase or finance, insurance, depreciation, tax and delays. Add a buffer for those.

## Common mistakes with haulage costs

- **Counting only one way.** A truck usually has to return, so fuel and maintenance apply to the round trip.
- **Ignoring wear and tear.** Tyres, servicing and repairs belong in the cost per km.
- **Quoting a rate without a margin.** Check that freight covers cost plus a margin you can live with.

## Use the cost per tonne

Compare your cost per tonne with what customers pay per tonne on the route. If the market rate is below your cost, look at fuel economy or return loads before you accept the job.

## Quick reference formulas

- **Round-trip distance** = one-way distance × 2
- **Fuel litres** = round-trip distance ÷ km per litre
- **Cost per km** = total trip cost ÷ round-trip distance
- **Cost per tonne** = total trip cost ÷ tonnes carried
- **Profit** = freight − total trip cost`,
  keywords: [
    "truck trip cost calculator",
    "haulage cost per trip Nigeria",
    "cost per tonne trucking",
    "truck fuel cost per trip",
    "logistics cost calculator Nigeria",
    "freight rate calculator",
    "truck profit per trip",
    "diesel cost per trip",
  ],
  key_takeaways: [
    "Trip cost = fuel + driver pay + tolls and levies + maintenance + other costs.",
    "Fuel = round-trip distance ÷ km per litre × diesel price.",
    "Compare cost per tonne with what customers pay.",
  ],
  methodology: "The calculator adds fuel, crew, tolls, per-km maintenance and other costs for a round trip, then divides by tonnes and distance. It excludes truck finance, depreciation, insurance and tax.",
  sources: [],
  faq: [
    {
      q: 'How do I calculate the cost of a truck trip?',
      a: 'Add fuel, driver pay, tolls and levies, maintenance and other costs for the round trip. Fuel is distance divided by km per litre, multiplied by the diesel price.',
    },
    {
      q: 'How do I find the cost per tonne?',
      a: 'Divide the total trip cost by the tonnes carried. The calculator shows this and the cost per km.',
    },
    {
      q: 'Should I count the return journey?',
      a: 'Yes, unless you carry a paid return load. The calculator uses the round-trip distance for fuel and maintenance, and you can add return-load income to the freight.',
    },
    {
      q: 'How much diesel does a truck use?',
      a: 'It varies by truck, load and road. Many heavy trucks do only a few km per litre. Use your own truck\'s figure.',
    },
    {
      q: 'Does the calculator include truck depreciation?',
      a: 'No. Add a buffer for depreciation, insurance, finance and tax when deciding on a freight rate.',
    },
  ],
}

export default content
