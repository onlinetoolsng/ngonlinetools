// 📁 lib/content/tools/ghana-cocoa-farming-profit-calculator.ts
// Price: COCOBOD announcement 25 Sep 2026 (GH₵42,400/tonne, GH₵2,650 per 64 kg bag). Update each season.
import type { ToolContent } from './types'

const content: ToolContent = {
  title: "Cocoa Farming Profit Calculator Ghana 2026/27",
  description:
    'Estimate what a cocoa farm earns in Ghana: enter acres or hectares, yield and your costs, with the 2026/27 COCOBOD producer price prefilled.',
  meta_description:
    'How much do cocoa farmers earn in Ghana? Producer price is GH₵2,650 per 64 kg bag for 2026/27. Calculate revenue, costs and profit for your farm.',
  article_title: 'Cocoa Farming in Ghana: Producer Price, Yield and Profit',
  last_updated: '2026-11-27',
  source_url: 'https://gna.org.gh/2026/09/ghana-opens-2026-27-cocoa-season-with-producer-price-of-ghc-42400-per-tonne/',
  article_body: `Cocoa income in Ghana depends on three things: how much your farm yields, the producer price COCOBOD sets, and what you spend to run the farm.

## The 2026/27 producer price

COCOBOD opened the 2026/27 season on 25 September 2026 with a producer price of **GH₵42,400 per tonne**, or **GH₵2,650 per 64 kg bag**. That is 71.18% of the realised gross FOB value and a 2.4% increase on the previous GH₵41,392 per tonne. The new Ghana Cocoa Board Act, 2026 guarantees farmers at least 70% of the realised gross FOB price. COCOBOD reviews the price at the start of each season, so update the figure when it changes.

## Yield

A 2026 study puts average productivity at around 400 kg per hectare. Well-managed farms with healthy trees can do better, while old or diseased farms do worse. Enter your own yield, and use the break-even figure to see the yield you need to cover your costs.

## The sums

- **Hectares** = acres × 0.4047
- **Harvest (kg)** = hectares × yield per hectare
- **Revenue** = tonnes × price per tonne
- **Profit** = revenue − (labour + inputs + other costs) × hectares − any loan repayment

**Example:** 5 acres is about 2.02 hectares. At 400 kg per hectare that is about 809 kg, or about 12.6 bags, worth about GH₵34,300 at GH₵42,400 a tonne, before costs. The cost figures in the tool are placeholders.

## What to keep in mind

The calculator does not model the years before young trees bear, hired labour peaks, price changes through the season or deductions. Use your own records for the costs.

## Common mistakes when estimating cocoa income

- **Assuming the national average for your farm.** Yield depends on tree age, variety, disease and care.
- **Ignoring years before trees bear.** Young farms have costs but no harvest for several years.
- **Using last season's price.** COCOBOD reviews the producer price every season.

## Use the break-even yield

The break-even yield shows how many kilograms per hectare you need to cover your costs at the current price. If your yield is below it, look at disease control and tree age before expanding.`,
  keywords: [
    "cocoa farming Ghana profit",
    "cocoa price per bag 2026",
    "COCOBOD producer price 2026/27",
    "how much do cocoa farmers earn in Ghana",
    "cocoa yield per hectare Ghana",
    "cocoa farming income per acre",
    "GH¢2,650 cocoa bag",
    "cocoa farm calculator",
  ],
  key_takeaways: [
    "The 2026/27 producer price is GH₵42,400 a tonne, or GH₵2,650 per 64 kg bag.",
    "Average productivity is reported at about 400 kg per hectare.",
    "Profit = revenue − your labour, input and other costs; cost figures are placeholders.",
  ],
  methodology: "Revenue = tonnes harvested × producer price. Costs, yield and farm size are your inputs. The producer price is the COCOBOD 2026/27 figure and is reviewed every season.",
  sources: [
    { label: "GNA: Ghana opens 2026/27 cocoa season", url: "https://gna.org.gh/2026/09/ghana-opens-2026-27-cocoa-season-with-producer-price-of-ghc-42400-per-tonne/" },
    { label: "COCOBOD", url: "https://cocobod.gh" },
  ],
  faq: [
    {
      q: 'What is the cocoa producer price in Ghana for 2026/27?',
      a: 'GH₵42,400 per tonne, equal to GH₵2,650 per 64 kg bag, effective 25 September 2026.',
    },
    {
      q: 'How much does a bag of cocoa cost in Ghana?',
      a: 'COCOBOD pays farmers GH₵2,650 per 64 kg bag for the 2026/27 season.',
    },
    {
      q: 'How much cocoa does a hectare produce in Ghana?',
      a: 'A 2026 study puts average productivity at about 400 kg per hectare. Well-managed farms can produce more.',
    },
    {
      q: 'How much can a cocoa farmer earn per acre?',
      a: 'At 400 kg per hectare and GH₵42,400 a tonne, one acre (0.4047 ha) earns about GH₵6,860 before costs. Enter your own yield and costs for profit.',
    },
    {
      q: 'Who sets the cocoa price in Ghana?',
      a: 'The Producer Price Review Committee, including COCOBOD and the Finance Ministry, sets it at the start of each season. The new Act guarantees farmers at least 70% of the realised gross FOB price.',
    },
    {
      q: 'How many hectares is one acre?',
      a: 'One acre is about 0.4047 hectares.',
    },
  ],
}

export default content
