'use client';

import { useMemo, useState } from 'react';
import { Card, Field, Select, Stat, Note, toNum, fmt } from './shared/ui';

/**
 * Typical fuel consumption by popular used car models in Nigeria.
 * Each range (km per litre, mixed driving) is an approximation based on
 * published combined fuel economy figures for these engines, widened for
 * real-world conditions and age. Use the custom option for your own figure.
 */

type Model = { name: string; min: number; max: number };
const MODELS: Model[] = [
  { name: 'Toyota Corolla 1.8 (2003 to 2013)', min: 9, max: 12 },
  { name: 'Toyota Yaris 1.5', min: 11, max: 14 },
  { name: 'Toyota Camry 2.4 (2007 to 2011)', min: 8, max: 10.5 },
  { name: 'Toyota Camry 2.5 (2012 to 2017)', min: 9, max: 12 },
  { name: 'Honda Accord 2.4 (2008 to 2012)', min: 8, max: 10.5 },
  { name: 'Honda Civic 1.8', min: 9.5, max: 12.5 },
  { name: 'Hyundai Elantra 1.8 (2012 to 2016)', min: 10, max: 13.5 },
  { name: 'Toyota RAV4 2.4', min: 8, max: 10.5 },
  { name: 'Toyota Venza 2.7', min: 8, max: 10 },
  { name: 'Toyota Sienna 3.5 V6', min: 6, max: 8.5 },
  { name: 'Toyota Highlander 3.5 V6', min: 6.5, max: 8.5 },
  { name: 'Lexus RX 350', min: 6.5, max: 8.5 },
  { name: 'Jeep Wrangler 3.6 V6', min: 6, max: 8 },
];

export default function NigeriaCarFuelConsumptionByModel({ locale }: { locale: string }) {
  void locale;
  const [idx, setIdx] = useState('2');
  const [custom, setCustom] = useState('');
  const [cond, setCond] = useState('avg');
  const [mix, setMix] = useState('city');
  const [price, setPrice] = useState('900');
  const [dist, setDist] = useState('300');
  const [daily, setDaily] = useState('40');

  const r = useMemo(() => {
    const m = MODELS[Number(idx)];
    let kpl: number;
    if (toNum(custom) > 0) kpl = toNum(custom);
    else {
      const base = mix === 'highway' ? m.max : mix === 'city' ? m.min + (m.max - m.min) * 0.25 : (m.min + m.max) / 2;
      const penalty = cond === 'good' ? 0 : cond === 'avg' ? 0.08 : 0.18; // age and condition
      kpl = base * (1 - penalty);
    }
    const l100 = 100 / kpl;
    const trip = toNum(dist) / kpl;
    const monthKm = toNum(daily) * 26;
    const monthLitres = monthKm / kpl;
    return { m, kpl, l100, trip, tripCost: trip * toNum(price), monthLitres, monthCost: monthLitres * toNum(price), perKm: toNum(price) / kpl };
  }, [idx, custom, cond, mix, price, dist, daily]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select id="cf-m" label="Car model" value={idx} onChange={setIdx} options={MODELS.map((m, i) => ({ value: String(i), label: m.name }))} />
          <Field id="cf-c" label="Or enter your own km per litre" value={custom} onChange={setCustom} step="0.1" placeholder="optional" />
          <Select id="cf-mix" label="Where do you drive?" value={mix} onChange={setMix} options={[{ value: 'city', label: 'Mostly city traffic' }, { value: 'mixed', label: 'Mixed' }, { value: 'highway', label: 'Mostly highway' }]} />
          <Select id="cf-cond" label="Car condition and age" value={cond} onChange={setCond} options={[{ value: 'good', label: 'Well maintained' }, { value: 'avg', label: 'Average used car' }, { value: 'poor', label: 'Old or needs service' }]} />
          <Field id="cf-p" label="Fuel price per litre (₦)" value={price} onChange={setPrice} step="10" hint="Enter the pump price you pay" />
          <Field id="cf-d" label="Trip distance (km)" value={dist} onChange={setDist} step="10" />
          <Field id="cf-day" label="Daily driving (km)" value={daily} onChange={setDaily} step="5" />
        </div>
      </Card>
      <Card>
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Estimated economy" value={`${r.kpl.toFixed(1)} km/L`} tone="good" />
          <Stat label="Litres per 100 km" value={r.l100.toFixed(1)} />
          <Stat label={`Fuel for ${toNum(dist)} km`} value={`${r.trip.toFixed(1)} L`} />
          <Stat label="Cost of that trip" value={fmt(r.tripCost)} />
          <Stat label="Fuel cost per km" value={fmt(r.perKm, '₦', 0)} />
          <Stat label="Monthly fuel (26 days)" value={fmt(r.monthCost)} />
        </div>
        <p className="text-sm text-gray-600">{r.m.name}: typical range {r.m.min} to {r.m.max} km per litre in mixed use.</p>
        <Note>
          These are approximate ranges based on published combined fuel economy for these engines, adjusted for traffic and age. Real consumption varies with the engine, condition, load, air conditioning, tyres and driving style.
          For an exact figure, fill the tank, drive, refill and divide the distance by the litres. Use your own figure in the custom box.
        </Note>
      </Card>
    </div>
  );
}
