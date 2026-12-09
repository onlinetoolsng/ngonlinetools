// 📁 lib/content/tools/nigeria-bonus-tax-calculator.ts
import type { ToolContent } from './types'

const content: ToolContent = {
  title: "Bonus Tax Calculator Nigeria 2026: Tax on Your Bonus",
  description:
    'Find out how much PAYE you will pay on an annual or one-off bonus in Nigeria, the tax rate that applies to it and the amount you take home.',
  meta_description:
    'How is a bonus taxed in Nigeria? Calculate PAYE on your annual bonus using 2026 tax bands, with pension and rent relief, and see what you keep.',
  article_title: 'How a Bonus Is Taxed in Nigeria',
  last_updated: '2026-11-27',
  article_body: `A bonus is taxable income. It is added to your other pay for the year, so it is taxed at the top rate that your total income reaches, not at a separate flat rate.

## How the tax on a bonus is worked out

The calculator takes your yearly PAYE with the bonus and subtracts your yearly PAYE without it. The difference is the tax caused by the bonus.

## The 2026 bands

Under the Nigeria Tax Act 2025, effective 1 January 2026, annual taxable income is taxed in bands:

| Band of annual taxable income | Rate |
|---|---|
| First ₦800,000 | 0% |
| Next ₦2,200,000 (to ₦3m) | 15% |
| Next ₦9,000,000 (to ₦12m) | 18% |
| Next ₦13,000,000 (to ₦25m) | 21% |
| Next ₦25,000,000 (to ₦50m) | 23% |
| Above ₦50m | 25% |

## Reliefs the calculator applies

Your 8% employee pension contribution and rent relief (20% of rent paid, capped at ₦500,000) reduce taxable income before the bands are applied. Tick the box if your employer also takes pension on the bonus.

## Why the rate on a bonus looks high

A bonus sits on top of your salary, so it is taxed at your highest band. Someone earning ₦600,000 a month who gets a ₦1.5 million bonus may see most of it taxed at 18%. That is the marginal rate, not extra tax.

## Payroll timing

Employers may deduct tax on a bonus in the month it is paid. The year-end amount is what this tool estimates, so your payslip may differ in the bonus month.

## Common mistakes with bonus tax

- **Looking for a flat bonus rate.** Nigeria does not tax a bonus at a separate flat rate; it joins your income for the year.
- **Forgetting pension on the bonus.** If your employer takes 8% pension on the bonus, tick the box to include it.
- **Confusing payslip tax with year-end tax.** Your employer may withhold differently in the bonus month, but the year-end bill follows the bands.

## Worked example

On ₦600,000 a month, a ₦1,500,000 bonus sits inside the 18% band, so it is taxed at 18%, which is ₦270,000, leaving ₦1,230,000.`,
  keywords: [
    "bonus tax Nigeria",
    "how is bonus taxed in Nigeria",
    "annual bonus tax calculator",
    "PAYE on bonus",
    "13th month tax Nigeria",
    "bonus tax 2026",
    "tax on end of year bonus",
    "Nigeria Tax Act bonus",
  ],
  key_takeaways: [
    "A bonus is added to your yearly income and taxed at the top band your total income reaches.",
    "2026 bands: 0% to ₦800,000, then 15%, 18%, 21%, 23% and 25%.",
    "The tax on the bonus is yearly PAYE with the bonus minus yearly PAYE without it.",
  ],
  methodology: "The tool computes annual PAYE on the Nigeria Tax Act 2025 bands with and without the bonus, after 8% pension and rent relief (20% of rent, capped at ₦500,000). Employers may withhold differently in the bonus month.",
  sources: [
    { label: "Nigeria Tax Act 2025 (gazetted text)", url: "https://www.lirs.gov.ng/assets/docs/Gazette%20-%20NIGERIA%20TAX%20ACT,%202025.pdf" },
  ],
  faq: [
    {
      q: 'How is a bonus taxed in Nigeria?',
      a: 'It is added to your other income for the year and taxed through the PAYE bands. The tax on the bonus is the extra yearly PAYE caused by adding it.',
    },
    {
      q: 'Is there a flat tax rate on bonuses?',
      a: 'No. The bonus is taxed at the marginal rate of the band your total income reaches.',
    },
    {
      q: 'What are the PAYE bands for 2026?',
      a: 'The first ₦800,000 is 0%, then 15% to ₦3 million, 18% to ₦12 million, 21% to ₦25 million, 23% to ₦50 million and 25% above that.',
    },
    {
      q: 'Does pension reduce tax on my bonus?',
      a: 'Your employee pension reduces your taxable income. If your employer also takes pension on the bonus, tick the box and the calculator deducts it.',
    },
    {
      q: 'Why does my payslip show a different tax on the bonus?',
      a: 'Employers may withhold tax on a bonus differently in the month it is paid. The year-end liability is what the calculator estimates.',
    },
  ],
}

export default content
