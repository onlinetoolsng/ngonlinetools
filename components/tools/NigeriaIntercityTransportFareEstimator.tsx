'use client';

import { useMemo, useState } from 'react';
import { Card, Field, Select, Stat, Note, toNum, fmt } from './shared/ui';

/**
 * Intercity travel cost estimator: drive yourself vs pay a bus or car-park fare.
 * Route distances are approximate road distances. Fares, fuel price and
 * consumption are inputs, because they change often and differ by operator.
 */

const ROUTES: { label: string; km: number }[] = [
  { label: 'Lagos to Ibadan', km: 125 },
  { label: 'Lagos to Abeokuta', km: 80 },
  { label: 'Lagos to Benin City', km: 320 },
  { label: 'Lagos to Enugu', km: 600 },
  { label: 'Lagos to Port Harcourt', km: 600 },
  { label: 'Lagos to Abuja', km: 760 },
  { label: 'Abuja to Kaduna', km: 190 },
  { label: 'Abuja to Jos', km: 300 },
  { label: 'Abuja to Kano', km: 400 },
  { label: 'Kaduna to Kano', km: 220 },
  { label: 'Benin City to Onitsha', km: 140 },
];

export default function NigeriaIntercityTransportFareEstimator({ locale }: { locale: string }) {
  void locale;
  const [route, setRoute] = useState('0');
  const [custom, setCustom] = useState('');
  const [kpl, setKpl] = useState('10');
  const [price, setPrice] = useState('900');
  const [tolls, setTolls] = useState('0');
  const [other, setOther] = useState('0');
  const [people, setPeople] = useState('1');
  const [roundTrip, setRoundTrip] = useState('yes');
  const [fare, setFare] = useState('');

  const r = useMemo(() => {
    const km = (toNum(custom) > 0 ? toNum(custom) : ROUTES[Number(route)].km) * (roundTrip === 'yes' ? 2 : 1);
    const litres = toNum(kpl) > 0 ? km / toNum(kpl) : 0;
    const fuel = litres * toNum(price);
    const total = fuel + toNum(tolls) + toNum(other);
    const n = Math.max(1, Math.floor(toNum(people, 1)));
    const perPerson = total / n;
    const busTotal = toNum(fare) * (roundTrip === 'yes' ? 2 : 1);
    const breakEven = busTotal > 0 ? Math.ceil(total / busTotal) : 0;
    return { km, litres, fuel, total, perPerson, n, busTotal, breakEven };
  }, [route, custom, kpl, price, tolls, other, people, roundTrip, fare]);

  return (
    <div className="w-full max-w-2xl mx-auto space-y-6">
      <Card title="Driving yourself">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select id="ic-r" label="Route" value={route} onChange={setRoute} options={ROUTES.map((x, i) => ({ value: String(i), label: `${x.label} (about ${x.km} km)` }))} />
          <Field id="ic-c" label="Or your own one-way distance (km)" value={custom} onChange={setCustom} step="10" placeholder="optional" />
          <Select id="ic-rt" label="Trip" value={roundTrip} onChange={setRoundTrip} options={[{ value: 'yes', label: 'Return trip' }, { value: 'no', label: 'One way' }]} />
          <Field id="ic-k" label="Your car's km per litre" value={kpl} onChange={setKpl} step="0.5" hint="See the car fuel consumption tool" />
          <Field id="ic-p" label="Fuel price per litre (₦)" value={price} onChange={setPrice} step="10" />
          <Field id="ic-t" label="Tolls and levies (₦)" value={tolls} onChange={setTolls} step="500" />
          <Field id="ic-o" label="Other costs: food, parking (₦)" value={other} onChange={setOther} step="500" />
          <Field id="ic-n" label="People sharing the cost" value={people} onChange={setPeople} />
        </div>
      </Card>
      <Card title="Compare with a bus or car-park fare">
        <Field id="ic-f" label="One-way fare per person (₦)" value={fare} onChange={setFare} step="500" placeholder="enter the fare you were quoted" />
        <div className="grid grid-cols-2 gap-3">
          <Stat label="Trip distance" value={`${r.km.toLocaleString()} km`} />
          <Stat label="Fuel needed" value={`${r.litres.toFixed(0)} L`} />
          <Stat label="Total driving cost" value={fmt(r.total)} tone="good" />
          <Stat label={`Per person (${r.n})`} value={fmt(r.perPerson)} />
        </div>
        {r.busTotal > 0 && (
          <p className="text-sm text-gray-700">
            The fare comes to {fmt(r.busTotal)} per person{roundTrip === 'yes' ? ' return' : ''}. Driving is cheaper per person when {r.breakEven > 0 ? `${r.breakEven} or more` : 'enough'} people share
            the cost. With {r.n} {r.n > 1 ? 'people' : 'person'} driving costs {fmt(r.perPerson)} each, which is {r.perPerson < r.busTotal ? 'cheaper' : 'more expensive'} than the fare.
          </p>
        )}
        <Note>
          Route distances are approximate road distances. Fares, fuel prices and consumption change often, so enter current figures. The estimate leaves out wear and tear, insurance, vehicle depreciation and your time.
        </Note>
      </Card>
    </div>
  );
}
