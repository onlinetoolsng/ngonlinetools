'use client';

import { useMemo, useState } from 'react';
import { Card, Field, Select, Stat, Note, toNum, fmt } from './shared/ui';

/**
 * Nigeria motor insurance premium estimator.
 * NAICOM circular NAICOM/DPR/CIR/46/2022 (effective 1 January 2023):
 *  third party, private car N15,000 (third party property damage limit N3m);
 *  owner goods vehicle N20,000 (limit N5m); motorcycle N3,000 (limit N1m);
 *  comprehensive premium rate not less than 5% of the sum insured after rebates and discounts.
 */

const TP = {
  private: { label: 'Private car', premium: 15000, limit: 3_000_000 },
  goods: { label: 'Owner goods vehicle', premium: 20000, limit: 5_000_000 },
  motorcycle: { label: 'Motorcycle', premium: 3000, limit: 1_000_000 },
} as const;
type Cls = keyof typeof TP;

export default function NigeriaMotorInsurancePremiumEstimator({ locale }: { locale: string }) {
  void locale;
  const [cls, setCls] = useState<Cls>('private');
  const [value, setValue] = useState('4000000');
  const [rate, setRate] = useState('5');
  const [discount, setDiscount] = useState('0');

  const r = useMemo(() => {
    const tp = TP[cls];
    const effRate = Math.max(5, toNum(rate, 5)); // regulatory floor after discounts
    const gross = toNum(value) * (effRate / 100);
    const comp = gross * (1 - Math.min(100, toNum(discount)) / 100);
    const floor = toNum(value) * 0.05;
    return { tp, comp: Math.max(comp, floor), floor, extra: Math.max(comp, floor) - tp.premium, effRate };
  }, [cls, value, rate, discount]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select id="mi-c" label="Vehicle class" value={cls} onChange={(v) => setCls(v as Cls)} options={Object.entries(TP).map(([k, v]) => ({ value: k, label: v.label }))} />
          <Field id="mi-v" label="Current market value of the vehicle (₦)" value={value} onChange={setValue} step="100000" />
          <Field id="mi-r" label="Insurer's comprehensive rate (%)" value={rate} onChange={setRate} step="0.1" hint="Insurers quote 3% to 7%. The regulatory minimum is 5% after discounts." />
          <Field id="mi-d" label="No-claim or other discount (%)" value={discount} onChange={setDiscount} step="1" />
        </div>
      </Card>
      <Card title="Estimated yearly premium">
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Third party (compulsory)" value={fmt(r.tp.premium)} tone="good" />
          <Stat label="Third party property damage limit" value={fmt(r.tp.limit)} />
          <Stat label="Comprehensive" value={fmt(r.comp)} />
          <Stat label="Extra for comprehensive" value={fmt(r.extra)} />
        </div>
        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
          <li>Third party cover pays for damage you cause to other people and their property. It pays nothing towards your own vehicle.</li>
          <li>Comprehensive cover also pays for your own vehicle after an accident, theft or fire, subject to the policy terms.</li>
          <li>Verify any policy on the Nigeria Insurance Industry Database (NIID) with your plate or chassis number before you rely on it.</li>
        </ul>
        <Note>
          Third party premiums follow the NAICOM rates effective 1 January 2023, and comprehensive premiums cannot be below 5% of the sum insured after rebates and discounts. Some websites still quote the old ₦5,000 rate.
          Other vehicle classes (for example taxis and buses) have their own rates, so ask your insurer. Estimates only. Always buy from a licensed insurer.
        </Note>
      </Card>
    </div>
  );
}
