'use client';

import { useMemo, useState } from 'react';
import { Card, Field, Stat, Note, toNum, fmt } from './shared/ui';

/**
 * Ghana NHIS renewal cost estimator for a household.
 * The NHIA does not publish a single fixed premium: the informal-sector premium
 * is income-related and the processing (renewal) fee is set by the NHIA. Both
 * are inputs, taken from your district office. Exemptions follow NHIA rules:
 * no premium for children under 18, pregnant women, people aged 70+, indigents,
 * active SSNIT contributors, SSNIT pensioners and LEAP beneficiaries.
 * A processing or renewal fee applies to members except pregnant women and indigents.
 */

type Member = { key: string; label: string; premium: boolean; fee: boolean; count: string };
const START: Member[] = [
  { key: 'informal', label: 'Adults who pay premium (informal sector)', premium: true, fee: true, count: '2' },
  { key: 'children', label: 'Children under 18', premium: false, fee: true, count: '2' },
  { key: 'elderly', label: 'Aged 70 and above', premium: false, fee: true, count: '0' },
  { key: 'ssnit', label: 'Active SSNIT contributors', premium: false, fee: true, count: '0' },
  { key: 'pensioner', label: 'SSNIT pensioners under 70', premium: false, fee: true, count: '0' },
  { key: 'pregnant', label: 'Pregnant women', premium: false, fee: false, count: '0' },
  { key: 'indigent', label: 'Indigents and LEAP beneficiaries', premium: false, fee: false, count: '0' },
];

export default function GhanaNhisRenewalFeeCalculator({ locale }: { locale: string }) {
  void locale;
  const [members, setMembers] = useState<Member[]>(START);
  const [premium, setPremium] = useState('');
  const [fee, setFee] = useState('');
  const [multi, setMulti] = useState(false);
  const [discount, setDiscount] = useState('50');

  const r = useMemo(() => {
    const prem = toNum(premium);
    const f = toNum(fee);
    let payPrem = 0, payFee = 0, free = 0, total = 0;
    members.forEach((m) => {
      const n = Math.floor(toNum(m.count));
      total += n;
      if (m.premium) payPrem += n;
      if (m.fee) payFee += n; else free += n;
    });
    const feeEach = multi ? f * (1 - Math.min(100, toNum(discount)) / 100) : f;
    const years = multi ? 4 : 1;
    const premiumTotal = payPrem * prem * years;
    const feeTotal = payFee * feeEach;
    return { total, payPrem, payFee, premiumTotal, feeTotal, grand: premiumTotal + feeTotal, years };
  }, [members, premium, fee, multi, discount]);

  const set = (key: string, count: string) => setMembers(members.map((m) => (m.key === key ? { ...m, count } : m)));

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card title="Who is on your household's NHIS?">
        <div className="space-y-3">
          {members.map((m) => (
            <div key={m.key} className="grid grid-cols-12 gap-3 items-center">
              <p className="col-span-9 text-sm text-gray-800">{m.label}</p>
              <input aria-label={m.label} type="number" min="0" value={m.count} onChange={(e) => set(m.key, e.target.value)} className="col-span-3 rounded-lg border border-gray-300 px-2 py-1" />
            </div>
          ))}
        </div>
      </Card>
      <Card title="Amounts from your NHIA district office">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field id="gn-p" label="Annual premium per paying adult (GH₵)" value={premium} onChange={setPremium} step="1" placeholder="ask the district office" hint="The premium depends on income and is set by the NHIA" />
          <Field id="gn-f" label="Processing / renewal fee per member (GH₵)" value={fee} onChange={setFee} step="1" placeholder="ask the district office" />
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" checked={multi} onChange={(e) => setMulti(e.target.checked)} /> Renew for four years (multi-year renewal)
        </label>
        {multi && <Field id="gn-d" label="Discount on the processing fee (%)" value={discount} onChange={setDiscount} hint="The NHIA has offered up to 50%. Confirm the current discount." />}
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Members" value={String(r.total)} />
          <Stat label={`Total to pay${r.years > 1 ? ` (${r.years} years)` : ''}`} value={fmt(r.grand, 'GH₵', 2)} tone="good" />
          <Stat label="Premiums" value={fmt(r.premiumTotal, 'GH₵', 2)} />
          <Stat label="Processing fees" value={fmt(r.feeTotal, 'GH₵', 2)} />
        </div>
        <Note>
          Exempt from premium: children under 18, pregnant women, people aged 70 and above, indigents, LEAP beneficiaries, active SSNIT contributors and SSNIT pensioners under 70.
          Pregnant women and indigents also do not pay the processing fee. The NHIA has been moving to waive some fees, for example for SSNIT contributors, and multi-year renewal excludes pregnant women and SSNIT contributors,
          so confirm what applies to you. The NHIA does not publish a single premium, so enter the amount your district office quotes. Estimates only.
        </Note>
      </Card>
    </div>
  );
}
