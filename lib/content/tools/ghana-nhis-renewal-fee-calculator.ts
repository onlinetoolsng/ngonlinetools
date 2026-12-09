// 📁 lib/content/tools/ghana-nhis-renewal-fee-calculator.ts
// Exemptions: NHIA / NHIS about page and 2026 registration guides. Premium amounts are not asserted: they are income-related and set by NHIA.
import type { ToolContent } from './types'

const content: ToolContent = {
  title: "Ghana NHIS Renewal Cost: Who Pays and Who Is Exempt",
  description:
    'See who pays NHIS premium in Ghana and who is exempt, and add up your household\'s renewal cost with the premium and processing fee from your NHIA district office.',
  meta_description:
    'How much does it cost to renew NHIS in Ghana? See who is exempt (children, pregnant women, 70+, SSNIT) and calculate your household\'s renewal cost.',
  article_title: 'Renewing Ghana NHIS: Premiums, Fees and Exemptions',
  last_updated: '2026-11-27',
  source_url: 'https://nhis.gov.gh/about',
  article_body: `The National Health Insurance Scheme (NHIS) in Ghana is run by the National Health Insurance Authority (NHIA). Whether you pay a premium to renew depends on which group you are in.

## Who does not pay premium

Members of the exempt group do not pay premium:

- Children under 18
- Pregnant women
- People aged 70 and above
- Indigents (the extremely poor) and LEAP beneficiaries
- Active SSNIT contributors, whose premium is covered by the 2.5% SSNIT deduction
- SSNIT pensioners under 70
- People with mental disorders

## Who pays

Informal sector workers pay an annual premium. The scheme is designed so that the premium is graduated by income, and the NHIA does not currently publish one fixed amount on its website, so ask your district office for the current figure.

## Processing or renewal fee

Members also pay a processing fee for the card, except pregnant women and indigents. Fees can change, and the NHIA has been moving to waive some of them, for example for SSNIT contributors. Ask your district office what applies to you.

## Multi-year renewal

The NHIA has offered a multi-year renewal with up to 50% off the processing fee. It is open to all categories except pregnant women and SSNIT contributors. Confirm the current terms.

## If you let your membership lapse

Defaulters must wait a month before accessing care again, except pregnant women, children under five and people aged 70 and above.

## Using the calculator

Enter how many people in your household fall into each group, then add the premium and fee your district office quotes. The tool totals the cost for the household.

## Common mistakes with NHIS renewal

- **Assuming everyone pays the same.** Premium depends on your category, and many groups are exempt.
- **Letting the card lapse.** Defaulters wait a month before care resumes, except pregnant women, children under five and people aged 70 and above.
- **Paying the wrong amount.** The NHIA does not publish one premium figure, so ask your district office.

## Planning for a household

Count each person in the right category, enter the premium and fee you were quoted, and the tool shows the total for the household.`,
  keywords: [
    "NHIS renewal cost Ghana",
    "how much to renew NHIS in Ghana",
    "NHIS exempt Ghana",
    "NHIS premium informal sector",
    "NHIS for SSNIT contributors",
    "NHIS multi-year renewal",
    "NHIS children under 18",
    "NHIA Ghana",
  ],
  key_takeaways: [
    "Exempt from premium: children under 18, pregnant women, people aged 70+, indigents, active SSNIT contributors and SSNIT pensioners under 70.",
    "Informal sector adults pay an income-related premium set by the NHIA.",
    "A four-year renewal has offered up to 50% off the processing fee.",
  ],
  methodology: "The tool multiplies the premium and processing fee you enter by the household members who owe them. Premiums are not published as a single figure, so use your district office's quote.",
  sources: [
    { label: "National Health Insurance Scheme, Ghana: about the NHIS", url: "https://nhis.gov.gh/about" },
  ],
  faq: [
    {
      q: 'Who does not pay NHIS premium in Ghana?',
      a: 'Children under 18, pregnant women, people aged 70 and above, indigents, LEAP beneficiaries, active SSNIT contributors, SSNIT pensioners under 70 and people with mental disorders.',
    },
    {
      q: 'How much is the NHIS premium for informal sector workers?',
      a: 'It is income-related and set by the NHIA. The NHIA does not currently publish a single fixed amount online, so ask your district office for the current figure.',
    },
    {
      q: 'Do SSNIT contributors pay for NHIS?',
      a: 'Their premium is covered by the 2.5% SSNIT contribution. They have historically paid a small registration or processing fee, though the NHIA has been moving to waive it.',
    },
    {
      q: 'Is there a multi-year NHIS renewal?',
      a: 'Yes. The NHIA has offered a four-year renewal with up to 50% off the processing fee, for all categories except pregnant women and SSNIT contributors.',
    },
    {
      q: 'Do pregnant women pay to register for NHIS?',
      a: 'No. Pregnant women and indigents are exempt from both premium and the processing fee, and should register in person at a district office.',
    },
    {
      q: 'What happens if my NHIS expires?',
      a: 'Defaulters must wait a month before accessing care again, except pregnant women, children under five and people aged 70 and above.',
    },
  ],
}

export default content
