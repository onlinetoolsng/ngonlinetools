// 📁 lib/content/tools/nigeria-payslip-generator.ts
import type { ToolContent } from './types'

const content: ToolContent = {
  mode: 'patch',
  title: "Payslip Generator Nigeria: Free Monthly Template",
  description:
    'Create a Nigerian payslip for any month in seconds: enter salary components and the tool calculates PAYE, 8% pension, optional NHF and net pay, ready to print.',
  meta_description:
    'Free payslip generator for Nigeria. Make a payslip for any month of 2026 with PAYE, pension and NHF worked out automatically. Print or save as PDF.',
  last_updated: '2026-11-26',
  content_addition: `This payslip generator for Nigeria builds a monthly payslip in seconds, with PAYE, pension and NHF worked out for the pay period you enter.

## How to make a payslip for any month

1. Type the **pay period** in the pay period field, for example "November 2026" (it defaults to the current month).
2. Set the **payment date**.
3. Enter basic salary, housing, transport and any other allowances or bonus.
4. Switch on NHF if it applies. Add any other deductions.
5. Review the PAYE, pension and net pay, then print the payslip.

## What the payslip calculates

| Line | Basis |
|---|---|
| Employee pension | 8% of pensionable pay |
| NHF (optional) | 2.5% of basic salary |
| PAYE | Annual progressive tax, divided by 12 |
| Net pay | Gross pay less all deductions |

Gross pay is flagged if it falls below the ₦70,000 national minimum wage. Figures are estimates; follow your payroll provider and the current tax rules for official records.

## Common mistakes on a payslip

- **Applying pension to the wrong base.** Employee pension is 8% of pensionable pay (basic, housing and transport), not of total gross pay.
- **Taking NHF on gross pay.** NHF is 2.5% of basic salary only.
- **Leaving out the pay period.** Every payslip should show the month and year it covers, and the date paid.

## Who this payslip is for

Small employers who need a clear payslip for staff, and employees who want to check their own deductions against the 2026 tax bands.

## A payslip checklist

A complete payslip shows the employee's name and position, the employer's name, the pay period (month and year), the payment date, each earning (basic, housing, transport and other allowances), each deduction (PAYE, pension, NHF and any others), gross pay and net pay. Keeping a copy each month also helps when you apply for a loan or a visa.`,
  keywords: [
    "payslip generator Nigeria",
    "free payslip template",
    "payslip for any month 2026",
    "Nigerian payslip format",
    "PAYE pension NHF payslip",
    "salary slip generator",
    "how to make a payslip",
    "payslip template Nigeria",
  ],
  key_takeaways: [
    "Enter the pay period, salary and allowances to get a payslip for any month.",
    "The tool calculates PAYE, 8% employee pension, optional 2.5% NHF and net pay.",
    "It is a template and estimate; official payslips come from your employer.",
  ],
  methodology: "PAYE applies the Nigeria Tax Act 2025 annual bands after pension and NHF, divided by 12. Employee pension is 8% of pensionable pay and NHF is 2.5% of basic salary.",
  sources: [
    { label: "Nigeria Tax Act 2025 (gazetted text)", url: "https://www.lirs.gov.ng/assets/docs/Gazette%20-%20NIGERIA%20TAX%20ACT,%202025.pdf" },
    { label: "PenCom (National Pension Commission)", url: "https://www.pencom.gov.ng" },
  ],
  faq: [
    {
      q: 'How do I make a payslip for October or November 2026?',
      a: 'Enter the month and year in the pay period field, for example "October 2026", then fill in the salary components. The tool calculates the deductions and net pay for that period.',
    },
    {
      q: 'What should a Nigerian payslip contain?',
      a: 'Employer and employee details, the pay period, gross pay with each earning, statutory deductions (PAYE, pension, NHF where applicable), other deductions and net pay.',
    },
    {
      q: 'What pension rate does the payslip use?',
      a: 'The tool applies the 8% employee pension contribution to pensionable pay. Your employer\'s own contribution is separate.',
    },
    {
      q: 'Is NHF compulsory on a payslip?',
      a: 'The tool treats NHF as optional and calculates it at 2.5% of basic salary when switched on. Check whether it applies to you.',
    },
    {
      q: 'Is this payslip template free?',
      a: 'Yes. There is no sign-up or cost, and nothing you enter is stored.',
    },
    {
      q: 'Can I use this payslip as an official record?',
      a: 'It is a convenient template and estimate. For official records, use the payslip issued by your employer or payroll provider.',
    },
  ],
}

export default content
