// 📁 lib/content/tools/nigeria-car-fuel-consumption-by-model.ts
// Ranges are approximations from published combined fuel economy figures, widened for age and traffic. No pump price is asserted.
import type { ToolContent } from './types'

const content: ToolContent = {
  title: "Car Fuel Consumption Nigeria: Camry, Corolla, Sienna",
  description:
    'See typical fuel consumption for popular used cars in Nigeria (Camry, Corolla, Accord, Sienna and more) and work out the fuel and cost for a trip or a month.',
  meta_description:
    "Car fuel consumption in Nigeria: typical km per litre for Camry, Corolla, Accord and Sienna, with a trip and monthly fuel cost calculator.",
  article_title: 'How Much Fuel Does Your Car Use? Typical km per Litre for Popular Models',
  last_updated: '2026-11-27',
  article_body: `Fuel economy decides what a car really costs to run. This tool gives typical ranges for popular used cars in Nigeria and turns them into trip and monthly costs.

## Typical ranges (km per litre, mixed use)

| Model | Typical range |
|---|---|
| Toyota Yaris 1.5 | 11 to 14 |
| Toyota Corolla 1.8 (2003 to 2013) | 9 to 12 |
| Hyundai Elantra 1.8 (2012 to 2016) | 10 to 13.5 |
| Honda Civic 1.8 | 9.5 to 12.5 |
| Toyota Camry 2.5 (2012 to 2017) | 9 to 12 |
| Toyota Camry 2.4 (2007 to 2011) | 8 to 10.5 |
| Honda Accord 2.4 (2008 to 2012) | 8 to 10.5 |
| Toyota RAV4 2.4 | 8 to 10.5 |
| Toyota Venza 2.7 | 8 to 10 |
| Toyota Highlander 3.5 V6 | 6.5 to 8.5 |
| Lexus RX 350 | 6.5 to 8.5 |
| Toyota Sienna 3.5 V6 | 6 to 8.5 |
| Jeep Wrangler 3.6 V6 | 6 to 8 |

These are approximations drawn from published combined fuel economy figures for these engines, widened to allow for age, traffic and condition. They are not measurements of your car.

## What changes your consumption

City traffic and idling use more fuel than steady highway driving. An older engine, worn spark plugs, dirty filters, under-inflated tyres, heavy loads and air conditioning all raise consumption. The tool lets you choose city, mixed or highway driving and the condition of the car.

## Measure your own

Fill the tank, reset the trip meter, drive normally, then refill and note the litres. Distance divided by litres is your km per litre. Enter it in the custom box for the most accurate result.

## From economy to cost

Litres needed = distance ÷ km per litre. Cost = litres × pump price. Enter the price you actually pay, because fuel prices change often.

## Common mistakes with fuel economy

- **Trusting brochure figures.** Older engines, traffic and air conditioning raise consumption.
- **Comparing different engine sizes.** A 3.5-litre V6 uses more than a 1.8-litre engine in the same body style.
- **Forgetting maintenance.** Dirty filters, worn spark plugs and low tyre pressure can add noticeably to consumption.

## Measure your own

Fill the tank, reset the trip meter, drive normally, refill and divide the distance by the litres added. Type the result into the custom box.`,
  keywords: [
    "car fuel consumption Nigeria",
    "Camry fuel consumption km per litre",
    "Corolla fuel consumption",
    "Sienna fuel consumption",
    "Honda Accord km per litre",
    "fuel economy used cars Nigeria",
    "Elantra fuel consumption",
    "how many km per litre does my car do",
  ],
  key_takeaways: [
    "Typical ranges: Corolla 9 to 12 km/L, Camry 2.5 about 9 to 12, Accord 8 to 10.5, Sienna 6 to 8.5.",
    "City traffic, age and poor maintenance push consumption higher.",
    "Measure your own: fill, drive, refill and divide distance by litres.",
  ],
  methodology: "Ranges are approximations from published combined fuel economy for these engines, widened for age and traffic. The tool adjusts them for driving type and condition, and lets you enter your own measured figure.",
  sources: [],
  faq: [
    {
      q: 'How many km per litre does a Toyota Camry do?',
      a: 'Typically about 8 to 10.5 km per litre for the 2.4-litre (2007 to 2011) and about 9 to 12 for the 2.5-litre (2012 to 2017), depending on traffic and condition.',
    },
    {
      q: 'How many km per litre does a Toyota Sienna do?',
      a: 'The 3.5-litre V6 typically does about 6 to 8.5 km per litre, so it is one of the thirstier popular used cars.',
    },
    {
      q: 'Which cars are best on fuel in Nigeria?',
      a: 'Small cars such as the Toyota Yaris, Corolla, Honda Civic and Hyundai Elantra are typically the most economical of the popular used models.',
    },
    {
      q: 'How do I calculate the fuel for a trip?',
      a: 'Divide the distance by your car\'s km per litre to get litres, then multiply by the pump price.',
    },
    {
      q: 'Why does my car use more fuel than the figures show?',
      a: 'City traffic, age, poor maintenance, heavy loads and air conditioning all increase consumption. Choose city driving and a poorer condition in the tool, or enter your own measured figure.',
    },
    {
      q: 'How can I measure my car\'s real fuel economy?',
      a: 'Fill the tank, reset the trip meter, drive as usual, refill and note the litres added. Distance divided by litres is your km per litre.',
    },
  ],
}

export default content
