// 📁 lib/content/tools/nigeria-agricultural-loan-finder.ts
// Status notes: Nairametrics (CBN suspended new intervention applications, 2024), Legit.ng (ABP discontinued, ACGSF restructured 2024), NIRSAL guarantee figures (ThisDay, Legit 2025/26).
import type { ToolContent } from './types'

const content: ToolContent = {
  title: 'Agricultural Loans in Nigeria 2026: Where Farmers Can Borrow',
  description:
    'Find which agricultural loan options may suit you in Nigeria, see the status of NIRSAL, BOA, BOI and the CBN schemes, and get a checklist of documents.',
  meta_description:
    'Where can a farmer get a loan in Nigeria in 2026? Compare NIRSAL-backed bank loans, Bank of Agriculture, BOI and cooperatives, and get a document checklist.',
  article_title: 'Agricultural Loans for Nigerian Farmers: What Is Open in 2026',
  last_updated: '2026-11-27',
  article_body: `Many guides still list CBN farm loans as open. The picture has changed, so here is what is known as of late 2026.

## What has changed

- The CBN's **Anchor Borrowers' Programme** was discontinued after repayment challenges, and the Reps have been debating loan write-offs.
- The CBN **suspended new loan applications** under its intervention programmes in 2024.
- The **Agricultural Credit Guarantee Scheme Fund (ACGSF)** was restructured in 2024 with a new board.

## What is available

**NIRSAL credit risk guarantee.** NIRSAL does not lend directly. It guarantees part of the risk when a bank lends to an agricultural business. It reported guaranteeing more than ₦100 billion of agricultural loans in 2025. Ask your bank whether your loan can be guaranteed.

**Bank of Agriculture (BOA).** The government-owned agricultural development bank, for farmers, cooperatives and agro-businesses.

**Bank of Industry (BOI).** Lends to SMEs and larger businesses, including agro-processing and commercial farming. Agriculture has taken the largest share of its recent lending.

**Cooperatives and microfinance banks.** Smaller, shorter loans, often with group guarantees.

**State programmes.** Some states run their own farmer credit or input schemes.

## Preparing your application

Most lenders want valid ID, BVN and NIN, bank statements, a simple business plan with costs and expected income, and proof of where the farm is. Registered businesses add their CAC documents and TIN, and cooperatives add their registration and member list. Use the checklist in the tool.

## Be careful

Programme rules, interest rates and availability change. Never pay anyone to process a government loan, and compare the full cost of any loan, including fees and the repayment schedule.`,
  faq: [
    {
      q: 'Is the CBN Anchor Borrowers\' Programme still open?',
      a: 'No. It was discontinued after repayment challenges, and the CBN suspended new applications under its intervention programmes in 2024.',
    },
    {
      q: 'Where can a farmer get a loan in Nigeria?',
      a: 'Options include bank loans backed by a NIRSAL guarantee, the Bank of Agriculture, the Bank of Industry, cooperatives, microfinance banks and some state programmes.',
    },
    {
      q: 'What is the NIRSAL credit risk guarantee?',
      a: 'NIRSAL does not lend directly. It guarantees part of the risk when a bank lends to an agricultural business, which can make banks more willing to lend. It reported guaranteeing over ₦100 billion of loans in 2025.',
    },
    {
      q: 'What documents do I need for a farm loan?',
      a: 'Usually valid ID, BVN and NIN, bank statements, a business plan with costs and expected income, and proof of farm location. Registered businesses add CAC documents and a TIN.',
    },
    {
      q: 'What is the interest rate on agricultural loans?',
      a: 'It depends on the lender and scheme and changes over time. Ask each lender for the full cost, including fees and the repayment schedule.',
    },
    {
      q: 'Should I pay an agent to get a government loan?',
      a: 'No. Apply directly through the institution and be wary of anyone who asks for a fee to process a government loan.',
    },
    {
      q: 'What does the Bank of Agriculture ask for in a loan application?',
      a: 'Commonly identification, a farm plan and security or guarantors. Confirm the current list with the bank.',
    },
  ],
}

export default content
