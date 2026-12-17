// 📁 lib/content/tools/nigeria-motor-insurance-premium-estimator.ts
// Source: NAICOM circular NAICOM/DPR/CIR/46/2022 (effective 1 Jan 2023); Police enforcement from 1 Feb 2025.
import type { ToolContent } from './types'

const content: ToolContent = {
  title: 'Car Insurance Cost Nigeria 2026: Third Party ₦15,000 vs Comprehensive (5%)',
  description:
    'Estimate the yearly cost of third party or comprehensive motor insurance in Nigeria for a private car, goods vehicle or motorcycle, using NAICOM rates.',
  meta_description:
    'How much is third party car insurance in Nigeria? ₦15,000 for private cars. Comprehensive starts at 5% of the car\'s value. Calculate your premium.',
  article_title: 'Motor Insurance Premiums in Nigeria: Third Party and Comprehensive',
  last_updated: '2026-11-27',
  source_url: 'https://nairametrics.com/2022/12/24/naicom-increases-third-party-motor-insurance-by-200-to-n15000/',
  article_body: `Motor insurance rates in Nigeria are set partly by the National Insurance Commission (NAICOM). The current third party rates took effect on 1 January 2023.

## Third party insurance (compulsory)

| Vehicle | Premium | Third party property damage limit |
|---|---|---|
| Private car | ₦15,000 | ₦3 million |
| Owner goods vehicle | ₦20,000 | ₦5 million |
| Motorcycle | ₦3,000 | ₦1 million |

These rates replaced the old ₦5,000 private-car premium, which had a ₦1 million limit and had stood for about 19 years. Some websites still quote the old figure, so check the date. The premium also covers the ECOWAS Brown Card. Other classes, such as taxis and buses, have their own rates.

Third party insurance is compulsory for every vehicle on a public road, and the Nigeria Police Force began full nationwide enforcement on 1 February 2025.

## Comprehensive insurance

Comprehensive cover also pays for damage to your own vehicle and covers theft and fire, subject to the policy. NAICOM requires the premium rate to be **at least 5% of the sum insured**, after all rebates and discounts. Insurers typically quote about 3% to 7% before discounts, so in practice 5% is the floor.

**Example:** a car worth ₦4,000,000 has a minimum comprehensive premium of ₦200,000 a year.

## Which one?

Third party is the legal minimum and the cheapest, but pays nothing for your own car. Comprehensive costs more, so compare the premium with what a loss would cost you.

## Check your policy

Verify any policy on the Nigeria Insurance Industry Database (NIID) with your plate or chassis number. Buy only from licensed insurers.`,
  faq: [
    {
      q: 'How much is third party car insurance in Nigeria?',
      a: '₦15,000 a year for a private car, with a ₦3 million third party property damage limit, under NAICOM rates effective 1 January 2023.',
    },
    {
      q: 'Why do some sites say ₦5,000?',
      a: 'That was the old private-car rate with a ₦1 million limit. NAICOM raised it to ₦15,000 from 1 January 2023, so ₦5,000 figures are out of date.',
    },
    {
      q: 'How much is comprehensive car insurance in Nigeria?',
      a: 'NAICOM requires at least 5% of the sum insured after rebates and discounts. On a ₦4 million car that is at least ₦200,000 a year.',
    },
    {
      q: 'Is third party insurance compulsory?',
      a: 'Yes. Every vehicle on a public road needs at least third party insurance, and the police began full enforcement on 1 February 2025.',
    },
    {
      q: 'What does third party insurance cover?',
      a: 'Damage or injury you cause to other people and their property, up to the limit. It does not pay for your own car.',
    },
    {
      q: 'How do I check that my insurance is genuine?',
      a: 'Verify the policy on the Nigeria Insurance Industry Database (NIID) with your plate or chassis number, and buy only from a licensed insurer.',
    },
    {
      q: 'What is the third party rate for a motorcycle?',
      a: '₦3,000 with a ₦1 million third party property damage limit.',
    },
    {
      q: 'Is this an insurance quote?',
      a: 'No. It is an estimate of the premium. Ask a licensed insurer for a quote.',
    },
  ],
}

export default content
