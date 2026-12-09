// 📁 lib/content/tools/vat-registration-threshold-checker.ts
// Nigeria: Nigeria Tax Administration Act small-business definition. Ghana: VAT Act 2025 goods threshold (single source). Kenya: KES 5m (8m reported; unresolved).
import type { ToolContent } from './types'

const content: ToolContent = {
  title: "VAT Registration Threshold: Nigeria, Ghana, Kenya",
  description:
    'Check whether your business must register for VAT in Nigeria, Ghana or Kenya from your annual turnover, and see the registration steps.',
  meta_description:
    "VAT registration threshold checker for Nigeria, Ghana and Kenya: test your turnover against the threshold and see the registration steps.",
  article_title: 'VAT Registration Thresholds in Nigeria, Ghana and Kenya',
  last_updated: '2026-11-27',
  article_body: `Whether you must register for VAT depends on your country and your turnover. Thresholds change and some sources disagree, so the calculator lets you edit the threshold it uses.

## Nigeria

The Nigeria Tax Act and Tax Administration Act took effect on 1 January 2026, and the Nigeria Revenue Service (NRS) replaced the FIRS. A **small business** is exempt from charging and filing VAT. It is one with annual turnover of **₦100 million or less** and total fixed assets below **₦250 million**. A business that provides professional services, such as law, accounting, consulting or engineering, is not treated as a small business and must register regardless of turnover. The VAT rate is 7.5%.

## Ghana

The Ghana Revenue Authority reports a VAT registration threshold of **GH₵750,000** a year for goods businesses under the VAT Act 2025. Check the GRA for the threshold for services. Non-resident suppliers of electronic services use the GRA's e-commerce registration.

## Kenya

The threshold is **KES 5 million** of annual taxable turnover, and you must register within 30 days of reaching it. Exempt supplies do not count towards it. An increase to KES 8 million has been reported, but sources disagree on whether it is in force, so confirm with the KRA. VAT is 16%. Businesses below the threshold can register voluntarily.

## Digital services

Foreign suppliers of digital services to customers in these countries may have to register regardless of the local threshold.

## Voluntary registration

You can often register below the threshold, for example to recover VAT on purchases. Think about the extra filing work first.

## Common mistakes with VAT registration

- **Waiting until you are over the line.** In Kenya you must register within 30 days of reaching the threshold.
- **Forgetting the professional services rule in Nigeria.** Professionals are not treated as small businesses, whatever their turnover.
- **Counting exempt sales.** In Kenya only taxable turnover counts towards the threshold.

## Voluntary registration

Registering below the threshold lets you recover VAT on purchases, but adds filing duties. Weigh the recovery against the extra work.`,
  keywords: [
    "VAT registration threshold",
    "do I need to register for VAT Nigeria",
    "VAT threshold Ghana",
    "VAT threshold Kenya",
    "small business VAT exemption Nigeria",
    "VAT registration Kenya 30 days",
    "VAT certificate",
    "₦100 million VAT",
  ],
  key_takeaways: [
    "Nigeria: small businesses (turnover up to ₦100m, fixed assets under ₦250m, no professional services) are exempt.",
    "Ghana: GH₵750,000 a year for goods; Kenya: KES 5 million, with registration within 30 days.",
    "Thresholds change and sources disagree in places, so the threshold field is editable.",
  ],
  methodology: "The checker compares your turnover with the threshold for the country (editable) and, for Nigeria, applies the small-business test. Always confirm the current threshold with the tax authority.",
  sources: [
    { label: "Nigeria Tax Act 2025 (gazetted text)", url: "https://www.lirs.gov.ng/assets/docs/Gazette%20-%20NIGERIA%20TAX%20ACT,%202025.pdf" },
    { label: "Ghana Revenue Authority (GRA)", url: "https://gra.gov.gh" },
    { label: "Kenya Revenue Authority (KRA)", url: "https://www.kra.go.ke" },
  ],
  faq: [
    {
      q: 'What is the VAT registration threshold in Nigeria?',
      a: 'Small businesses with turnover of ₦100 million or less and fixed assets under ₦250 million, that do not provide professional services, are exempt from charging and filing VAT. Others must register.',
    },
    {
      q: 'Do professionals need to register for VAT in Nigeria regardless of turnover?',
      a: 'Yes. Businesses that provide professional services are not treated as small businesses, so they must register even with low turnover.',
    },
    {
      q: 'What is the VAT threshold in Ghana?',
      a: 'The GRA reports GH₵750,000 a year for goods businesses under the VAT Act 2025. Check the GRA for the rule that applies to services.',
    },
    {
      q: 'What is the VAT threshold in Kenya?',
      a: 'KES 5 million of annual taxable turnover. An increase to KES 8 million has been reported, so confirm with KRA.',
    },
    {
      q: 'How long do I have to register for VAT in Kenya?',
      a: 'Within 30 days of reaching the threshold.',
    },
    {
      q: 'Can I register for VAT voluntarily?',
      a: 'In general yes. Voluntary registration lets you recover VAT on purchases but adds filing duties.',
    },
    {
      q: 'Do foreign digital sellers need to register for VAT?',
      a: 'Often yes, regardless of the local threshold. These countries have specific rules for non-resident suppliers of digital services.',
    },
  ],
}

export default content
