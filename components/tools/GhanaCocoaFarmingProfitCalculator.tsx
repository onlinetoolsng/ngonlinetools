'use client';

import { useMemo, useState } from 'react';
import { Card, Field, Select, Stat, Note, toNum, fmt } from './shared/ui';

/**
 * Ghana cocoa farming profit calculator.
 * Producer price prefilled from COCOBOD's 2026/27 announcement:
 * GH₵42,400 per tonne (GH₵2,650 per 64 kg bag), effective 25 September 2026.
 * Yield and costs are editable. Average national productivity is reported at
 * about 400 kg per hectare, and well-managed farms can do better.
 */

const BAG_KG = 64;
const HA_PER_ACRE = 0.404686;
const gh = (n: number) => fmt(n, 'GH₵', 0);

export default function GhanaCocoaFarmingProfitCalculator({ locale }: { locale: string }) {
  void locale;
  const [unit, setUnit] = useState('acre');
  const [size, setSize] = useState('5');
  const [yieldKg, setYieldKg] = useState('400');
  const [price, setPrice] = useState('42400');
  const [labour, setLabour] = useState('3000');
  const [inputs, setInputs] = useState('2500');
  const [other, setOther] = useState('500');
  const [loan, setLoan] = useState('0');

  const r = useMemo(() => {
    const ha = unit === 'acre' ? toNum(size) * HA_PER_ACRE : toNum(size);
    const kg = ha * toNum(yieldKg);
    const revenue = (kg / 1000) * toNum(price);
    const costPerHa = toNum(labour) + toNum(inputs) + toNum(other);
    const costs = ha * costPerHa + toNum(loan);
    const profit = revenue - costs;
    const pricePerKg = toNum(price) / 1000;
    return { ha, kg, bags: kg / BAG_KG, revenue, costs, profit, perHa: ha > 0 ? profit / ha : 0, monthly: profit / 12, breakEvenKg: pricePerKg > 0 ? costPerHa / pricePerKg : 0, margin: revenue > 0 ? (profit / revenue) * 100 : 0 };
  }, [unit, size, yieldKg, price, labour, inputs, other, loan]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card title="Your farm">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <Select id="cc-u" label="Farm size unit" value={unit} onChange={setUnit} options={[{ value: 'acre', label: 'Acres' }, { value: 'ha', label: 'Hectares' }]} />
          <Field id="cc-s" label={`Farm size (${unit === 'acre' ? 'acres' : 'ha'})`} value={size} onChange={setSize} step="0.5" />
          <Field id="cc-y" label="Yield (kg per hectare)" value={yieldKg} onChange={setYieldKg} step="25" hint="National average is about 400" />
          <Field id="cc-p" label="Price per tonne (GH₵)" value={price} onChange={setPrice} step="100" hint="COCOBOD 2026/27: GH₵42,400 (GH₵2,650 per 64 kg bag)" />
        </div>
      </Card>
      <Card title="Yearly costs per hectare (your own figures)">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <Field id="cc-l" label="Labour (GH₵)" value={labour} onChange={setLabour} step="100" />
          <Field id="cc-i" label="Fertiliser, chemicals (GH₵)" value={inputs} onChange={setInputs} step="100" />
          <Field id="cc-o" label="Other (GH₵)" value={other} onChange={setOther} step="100" />
          <Field id="cc-lo" label="Loan repayment for the farm (GH₵)" value={loan} onChange={setLoan} step="500" />
        </div>
        <p className="text-xs text-gray-500">The cost figures are placeholders. Replace them with what you actually spend.</p>
      </Card>
      <Card>
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Harvest" value={`${r.bags.toFixed(0)} bags (${(r.kg / 1000).toFixed(2)} t)`} />
          <Stat label="Revenue" value={gh(r.revenue)} />
          <Stat label="Costs" value={gh(r.costs)} />
          <Stat label="Profit for the year" value={gh(r.profit)} tone={r.profit >= 0 ? 'good' : 'bad'} />
          <Stat label="Profit per hectare" value={gh(r.perHa)} />
          <Stat label="Break-even yield" value={`${r.breakEvenKg.toFixed(0)} kg/ha`} />
        </div>
        <p className="text-sm text-gray-600">Profit margin {r.margin.toFixed(0)}%, about {gh(r.monthly)} a month on average over the year.</p>
        <Note>
          The producer price is set by COCOBOD each season and can change. Yields vary widely with tree age, variety, disease, rainfall and farm care. This ignores the
          years before young trees bear, family labour and any COCOBOD deductions, so treat it as an estimate.
        </Note>
      </Card>
    </div>
  );
}
