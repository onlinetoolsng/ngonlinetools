'use client';

import { useMemo, useState } from 'react';
import { Card, Field, Select, Stat, Note, toNum, fmt } from './shared/ui';

/**
 * VAT registration threshold checker (Nigeria, Ghana, Kenya).
 * Thresholds change and sources disagree in places, so they are editable.
 *  Nigeria: small business (turnover up to N100m and fixed assets under N250m,
 *           not providing professional services) is exempt from charging and filing VAT.
 *  Ghana:   GH₵750,000 annual turnover for goods under the VAT Act 2025.
 *  Kenya:   KES 5 million annual taxable turnover (an increase to KES 8 million has been
 *           reported; confirm with KRA).
 */

type C = 'nigeria' | 'ghana' | 'kenya';
const CFG: Record<C, { label: string; cur: string; threshold: number; authority: string; steps: string[]; note: string }> = {
  nigeria: {
    label: 'Nigeria', cur: '₦', threshold: 100_000_000, authority: 'Nigeria Revenue Service (NRS)',
    steps: ['Register for a Tax Identification Number if you do not have one.', 'Register for VAT with the Nigeria Revenue Service.', 'Charge 7.5% VAT on taxable supplies and issue VAT invoices.', 'File returns and remit VAT as required.'],
    note: 'A small business (turnover of ₦100 million or less and fixed assets under ₦250 million) is exempt from charging and filing VAT. Businesses providing professional services are not treated as small businesses.',
  },
  ghana: {
    label: 'Ghana', cur: 'GH₵', threshold: 750_000, authority: 'Ghana Revenue Authority (GRA)',
    steps: ['Get a Tax Identification Number (the Ghana Card PIN for individuals).', 'Register for VAT with the GRA.', 'Charge VAT and any applicable levies on taxable supplies.', 'File returns and pay on time.'],
    note: 'The GH₵750,000 threshold is reported for goods under the VAT Act 2025. Check the GRA for the threshold that applies to services.',
  },
  kenya: {
    label: 'Kenya', cur: 'KES ', threshold: 5_000_000, authority: 'Kenya Revenue Authority (KRA)',
    steps: ['Have a KRA PIN.', 'Apply for VAT registration on iTax within 30 days of reaching the threshold.', 'Charge 16% VAT on taxable supplies and issue tax invoices.', 'File monthly returns.'],
    note: 'The threshold is KES 5 million of annual taxable turnover (exempt supplies do not count). An increase to KES 8 million has been reported but sources disagree on whether it is in force, so confirm with KRA.',
  },
};

export default function VatRegistrationThresholdChecker({ locale }: { locale: string }) {
  void locale;
  const [country, setCountry] = useState<C>('nigeria');
  const [turnover, setTurnover] = useState('60000000');
  const [assets, setAssets] = useState('20000000');
  const [professional, setProfessional] = useState('no');
  const [override, setOverride] = useState('');
  const cfg = CFG[country];
  const threshold = override.trim() ? toNum(override, cfg.threshold) : cfg.threshold;

  const r = useMemo(() => {
    const t = toNum(turnover);
    const pct = threshold > 0 ? (t / threshold) * 100 : 0;
    let status: 'required' | 'optional' | 'exempt' = t > threshold ? 'required' : 'optional';
    if (country === 'nigeria') {
      const small = t <= 100_000_000 && toNum(assets) < 250_000_000 && professional === 'no';
      status = small ? 'exempt' : 'required';
    }
    return { pct, status, monthly: threshold / 12 };
  }, [turnover, assets, professional, threshold, country]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select id="vt-c" label="Country" value={country} onChange={(v) => { setCountry(v as C); setOverride(''); }} options={Object.entries(CFG).map(([k, v]) => ({ value: k, label: v.label }))} />
          <Field id="vt-t" label={`Annual taxable turnover (${cfg.cur.trim()})`} value={turnover} onChange={setTurnover} step="100000" />
          {country === 'nigeria' && <Field id="vt-a" label="Total fixed assets (₦)" value={assets} onChange={setAssets} step="1000000" />}
          {country === 'nigeria' && <Select id="vt-p" label="Do you provide professional services?" value={professional} onChange={setProfessional} options={[{ value: 'no', label: 'No' }, { value: 'yes', label: 'Yes (law, accounting, consulting, engineering...)' }]} />}
          <Field id="vt-o" label="Threshold used (edit if it has changed)" value={override} onChange={setOverride} step="100000" placeholder={String(cfg.threshold)} />
        </div>
      </Card>
      <Card>
        <div className={`rounded-lg p-4 text-sm ${r.status === 'required' ? 'bg-amber-50 text-amber-900' : r.status === 'exempt' ? 'bg-green-50 text-green-900' : 'bg-blue-50 text-blue-900'}`}>
          <p className="font-semibold">
            {r.status === 'required' && 'You are likely required to register for VAT.'}
            {r.status === 'exempt' && 'You appear to be a small business, exempt from charging and filing VAT.'}
            {r.status === 'optional' && 'You are below the threshold, so registration is optional (voluntary).'}
          </p>
        </div>
        {country !== 'nigeria' && (
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Share of threshold used" value={`${r.pct.toFixed(0)}%`} tone={r.pct > 100 ? 'bad' : 'good'} />
            <Stat label="Average monthly turnover that reaches it" value={fmt(r.monthly, cfg.cur)} />
          </div>
        )}
        <h3 className="text-sm font-semibold text-gray-800">How to register with the {cfg.authority}</h3>
        <ol className="list-decimal pl-5 space-y-1 text-sm text-gray-700">{cfg.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        <Note>{cfg.note} Thresholds, exemptions and rules change, and non-resident digital suppliers often must register regardless of turnover. This is general guidance, so confirm with the tax authority or an adviser.</Note>
      </Card>
    </div>
  );
}
