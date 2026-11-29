'use client';

import { useMemo, useState } from 'react';
import { Card, Select, Note } from './shared/ui';

/**
 * Agricultural loan finder (Nigeria).
 * Suggests where to look based on who you are and what you need. Programme
 * status changes often, so each option states what is known and tells the user
 * to confirm with the institution.
 */

type Opt = { name: string; what: string; status: string; fit: (a: { who: string; size: string; reg: string }) => boolean };

const OPTIONS: Opt[] = [
  {
    name: 'NIRSAL credit risk guarantee (through commercial banks)',
    what: 'NIRSAL does not lend directly. It guarantees part of the risk when a bank lends to an agricultural business, which can help borrowers who lack enough collateral.',
    status: 'Active. NIRSAL reports guaranteeing more than ₦100 billion of agricultural loans in 2025. Ask your bank whether your loan can be guaranteed.',
    fit: () => true,
  },
  {
    name: 'Bank of Agriculture (BOA)',
    what: 'The government-owned development bank for agriculture, which lends to farmers, cooperatives and agro-businesses.',
    status: 'Operating. Terms and product availability vary, so ask your nearest BOA branch.',
    fit: () => true,
  },
  {
    name: 'Bank of Industry (BOI)',
    what: 'A development finance institution that lends to SMEs and larger businesses, including agro-processing and commercial farming.',
    status: 'Operating. Agriculture has taken a large share of its lending. Check eligibility and rates with BOI.',
    fit: (a) => a.who !== 'smallholder' || a.size === 'medium' || a.size === 'large',
  },
  {
    name: 'Agricultural Credit Guarantee Scheme Fund (ACGSF)',
    what: 'A CBN scheme that guarantees loans made by banks to farmers, mostly smaller ones.',
    status: 'Restructured in 2024 with a new board. Ask your bank whether loans in your category are being covered.',
    fit: (a) => a.size === 'small' || a.who === 'smallholder' || a.who === 'cooperative',
  },
  {
    name: 'Cooperative and microfinance loans',
    what: 'Cooperative societies and microfinance banks give smaller, shorter loans, often with group guarantees.',
    status: 'Widely available. Compare interest rates and repayment terms carefully.',
    fit: (a) => a.who === 'smallholder' || a.who === 'cooperative' || a.size === 'small',
  },
  {
    name: 'State government and agency programmes',
    what: 'Some states and agencies run their own farmer credit or input support schemes.',
    status: 'Varies by state. Ask your state ministry of agriculture.',
    fit: () => true,
  },
];

export default function NigeriaAgriculturalLoanFinder({ locale }: { locale: string }) {
  void locale;
  const [who, setWho] = useState('smallholder');
  const [size, setSize] = useState('small');
  const [reg, setReg] = useState('no');
  const [done, setDone] = useState<Record<string, boolean>>({});

  const list = useMemo(() => OPTIONS.filter((o) => o.fit({ who, size, reg })), [who, size, reg]);
  const docs = useMemo(() => {
    const d = ['Valid ID, BVN and NIN', 'A bank account with statements', 'A simple farm or business plan with costs and expected income', 'Proof of farm location or land use (title, lease or community letter)'];
    if (reg === 'yes') d.push('CAC registration documents and TIN');
    if (who === 'cooperative') d.push('Cooperative registration certificate, members list and minutes approving the loan');
    if (size !== 'small') d.push('Financial statements or farm records for recent seasons');
    return d;
  }, [who, size, reg]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Select id="al-who" label="Who is borrowing?" value={who} onChange={setWho}
            options={[{ value: 'smallholder', label: 'Individual smallholder farmer' }, { value: 'cooperative', label: 'Cooperative or farmer group' }, { value: 'agribusiness', label: 'Agribusiness or processor' }]} />
          <Select id="al-size" label="Size of loan you need" value={size} onChange={setSize}
            options={[{ value: 'small', label: 'Small (inputs, working capital)' }, { value: 'medium', label: 'Medium (equipment, expansion)' }, { value: 'large', label: 'Large (commercial project)' }]} />
          <Select id="al-reg" label="Is the business registered with CAC?" value={reg} onChange={setReg} options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes' }]} />
        </div>
      </Card>

      <div className="space-y-3">
        {list.map((o) => (
          <div key={o.name} className="rounded-xl border border-gray-200 bg-white p-4 space-y-1">
            <p className="text-sm font-semibold text-gray-900">{o.name}</p>
            <p className="text-sm text-gray-700">{o.what}</p>
            <p className="text-sm text-gray-500">{o.status}</p>
          </div>
        ))}
      </div>

      <Card title="Documents to prepare">
        <ul className="space-y-2">
          {docs.map((d) => (
            <li key={d}>
              <label className="flex items-start gap-2 text-sm text-gray-700">
                <input type="checkbox" className="mt-1" checked={!!done[d]} onChange={(e) => setDone({ ...done, [d]: e.target.checked })} />
                <span>{d}</span>
              </label>
            </li>
          ))}
        </ul>
        <Note>
          The CBN&apos;s Anchor Borrowers&apos; Programme was discontinued after repayment problems, and CBN suspended new applications under several of its intervention programmes in 2024, so older guides that list them as open are out of date.
          Programme rules, rates and availability change. Confirm with the institution before you apply, never pay anyone to &quot;process&quot; a government loan, and compare the true cost of any loan.
        </Note>
      </Card>
    </div>
  );
}
