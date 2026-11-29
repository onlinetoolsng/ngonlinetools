'use client';

import { useMemo, useState } from 'react';
import { Card, Field, Select, Stat, Note, toNum, fmt } from './shared/ui';

/**
 * Ghana land purchase cost breakdown (costs on top of the price).
 * Lands Commission fees follow the published 2026 schedule as reported:
 * first registration GH₵1,148 to 1,178 per acre or part; transfer GH₵973 per acre
 * or part; deed registration (residential) GH₵283; land certificate search GH₵163;
 * consolidated search GH₵237.50 (Greater Accra) or GH₵132.50 (specified other regions).
 * Stamp duty is tiered (about 0.25% to 1% of value), legal and agent fees are percentages: all editable.
 */

const gh = (n: number) => fmt(n, 'GH₵', 0);

export default function GhanaLandPurchaseCostBreakdown({ locale }: { locale: string }) {
  void locale;
  const [price, setPrice] = useState('300000');
  const [acres, setAcres] = useState('0.25');
  const [kind, setKind] = useState('transfer');
  const [region, setRegion] = useState('accra');
  const [stamp, setStamp] = useState('1');
  const [lawyer, setLawyer] = useState('3');
  const [agent, setAgent] = useState('0');
  const [survey, setSurvey] = useState('');
  const [other, setOther] = useState('');

  const r = useMemo(() => {
    const p = toNum(price);
    const ac = Math.max(1, Math.ceil(toNum(acres)));
    const search = (region === 'accra' ? 237.5 : 132.5) + 163;
    const regLow = kind === 'first' ? ac * 1148 : ac * 973;
    const regHigh = kind === 'first' ? ac * 1178 : ac * 973;
    const deed = 283;
    const stampDuty = p * (toNum(stamp) / 100);
    const legal = p * (toNum(lawyer) / 100);
    const agentFee = p * (toNum(agent) / 100);
    const base = search + deed + stampDuty + legal + agentFee + toNum(survey) + toNum(other);
    return { search, regLow, regHigh, deed, stampDuty, legal, agentFee, low: base + regLow, high: base + regHigh, ac, p };
  }, [price, acres, kind, region, stamp, lawyer, agent, survey, other]);

  const row = (label: string, v: number) => (
    <tr className="border-b border-gray-100"><td className="py-2">{label}</td><td className="py-2 text-right">{gh(v)}</td></tr>
  );

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field id="gl-p" label="Land price (GH₵)" value={price} onChange={setPrice} step="10000" />
          <Field id="gl-a" label="Size (acres)" value={acres} onChange={setAcres} step="0.05" hint="Fees are charged per acre or part of an acre" />
          <Select id="gl-k" label="Registration" value={kind} onChange={setKind} options={[{ value: 'transfer', label: 'Transfer of already registered land' }, { value: 'first', label: 'First registration' }]} />
          <Select id="gl-r" label="Where is the land?" value={region} onChange={setRegion} options={[{ value: 'accra', label: 'Greater Accra' }, { value: 'other', label: 'Other region' }]} />
          <Field id="gl-s" label="Stamp duty (% of value)" value={stamp} onChange={setStamp} step="0.05" hint="Tiered, about 0.25% to 1%. Confirm the band for your price." />
          <Field id="gl-l" label="Lawyer fee (% of price)" value={lawyer} onChange={setLawyer} step="0.5" hint="Commonly quoted at 2% to 6%, negotiable" />
          <Field id="gl-g" label="Agent fee (% of price)" value={agent} onChange={setAgent} step="0.5" />
          <Field id="gl-sv" label="Surveyor and site plan (GH₵)" value={survey} onChange={setSurvey} step="100" placeholder="get a quote" />
          <Field id="gl-o" label="Other costs (GH₵)" value={other} onChange={setOther} step="100" />
        </div>
      </Card>
      <Card title="Costs on top of the price">
        <table className="w-full text-sm text-left">
          <tbody>
            {row('Stamp duty (paid to the GRA)', r.stampDuty)}
            {row('Lawyer and conveyancing', r.legal)}
            {row('Agent', r.agentFee)}
            {row('Searches (consolidated + land certificate)', r.search)}
            {row('Deed registration (residential)', r.deed)}
            <tr className="border-b border-gray-100"><td className="py-2">{kind === 'first' ? 'First registration' : 'Transfer registration'} ({r.ac} acre{r.ac > 1 ? 's' : ''})</td><td className="py-2 text-right">{r.regLow === r.regHigh ? gh(r.regLow) : `${gh(r.regLow)} to ${gh(r.regHigh)}`}</td></tr>
            {row('Surveyor and other', toNum(survey) + toNum(other))}
          </tbody>
        </table>
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Total extra costs" value={r.low === r.high ? gh(r.low) : `${gh(r.low)} to ${gh(r.high)}`} tone="good" />
          <Stat label="Share of the price" value={`${r.p > 0 ? ((r.low / r.p) * 100).toFixed(1) : '0'}%`} />
          <Stat label="Total including price" value={gh(r.p + r.low)} />
        </div>
        <Note>
          Fees follow the Lands Commission schedule as reported for 2026 and change. Stamp duty is paid before the Lands Commission accepts registration. Foreigners can hold leases, not freehold.
          Always use a licensed lawyer and an official Lands Commission search before paying. Estimates only.
        </Note>
      </Card>
    </div>
  );
}
