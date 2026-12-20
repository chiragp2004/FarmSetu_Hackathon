import { useState } from 'react';
import { ArrowRight, Check, IndianRupee, Truck } from 'lucide-react';
import { crops, getCropName } from '@/data';
import { money } from '@/utils';
import { useLanguage } from '@/LanguageContext';
import { t, ui } from '@/i18n';
import { Card, Field, PageIntro, Pill } from '@/components/ui';

function ProfitCalculator({ onTransport, language }: { onTransport: () => void; language: 'English' | 'हिंदी' | 'मराठी' }) {
  const [quantity, setQuantity] = useState(10);
  const [price, setPrice] = useState(2680);
  const [expenses, setExpenses] = useState({ transport: 1800, loading: 500, packaging: 700, market: 420, other: 300 });
  const gross = quantity * price;
  const total = Object.values(expenses).reduce((sum, item) => sum + item, 0);
  const net = gross - total;
  const update = (key: keyof typeof expenses, value: number) => setExpenses({ ...expenses, [key]: value });

  return (
    <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
      <Card className="p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-black">{t('yourNumbers', language)}</h3>
          <Pill tone="amber">{t('estimateOnly', language)}</Pill>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <Field label={t('crop', language)}>
            <select defaultValue="onion">
              {crops.map((crop) => <option key={crop.id} value={crop.id}>{getCropName(crop.id, language)}</option>)}
            </select>
          </Field>
          <Field label={t('quantityQ', language)}>
            <input type="number" value={quantity} min={1} onChange={(e) => setQuantity(Number(e.target.value))} />
          </Field>
          <Field label={t('sellingPriceQ', language)}>
            <div className="relative">
              <IndianRupee size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="pl-9" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} />
            </div>
          </Field>
        </div>
        <div className="mt-7 border-t border-slate-100 pt-6">
          <h4 className="text-sm font-black">{t('expenses', language)}</h4>
          <div className="mt-4 space-y-3">
            {Object.entries(expenses).map(([key, value]) => {
              let labelKey: keyof typeof ui;
              if (key === 'transport') labelKey = 'expTransport';
              else if (key === 'loading') labelKey = 'expLoading';
              else if (key === 'packaging') labelKey = 'expPackaging';
              else if (key === 'market') labelKey = 'expMarket';
              else labelKey = 'expOther';
              return (
                <div key={key} className="flex items-center gap-3">
                  <label className="w-32 text-sm font-semibold capitalize text-slate-500">
                    {t(labelKey, language)}
                  </label>
                  <div className="relative flex-1">
                    <IndianRupee size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input className="pl-8" type="number" value={value} onChange={(e) => update(key as keyof typeof expenses, Number(e.target.value))} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <button onClick={onTransport} className="mt-6 text-xs font-black text-emerald-700">
          {t('needHelpTransport', language)} <ArrowRight className="ml-1 inline" size={13} />
        </button>
      </Card>

      <Card className="overflow-hidden bg-[#0b5b3b] text-white">
        <div className="p-6 sm:p-8">
          <p className="text-sm font-bold text-emerald-100/70">{t('estimatedNetRet', language)}</p>
          <p className="mt-3 text-5xl font-black tracking-tight text-amber-300">{money(net)}</p>
          <p className="mt-2 text-sm text-emerald-100/70">{t('forQQuintals', language).replace('{q}', quantity.toString())}</p>
          <div className="mt-10 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs text-emerald-100/60">{t('grossRevenueLabel', language)}</p>
              <p className="mt-1 text-xl font-black">{money(gross)}</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-4">
              <p className="text-xs text-emerald-100/60">{t('totalExpenses', language)}</p>
              <p className="mt-1 text-xl font-black">-{money(total)}</p>
            </div>
          </div>
          <div className="mt-8">
            <div className="flex justify-between text-xs font-bold text-emerald-100/70">
              <span>{t('moneyKept', language)}</span>
              <span>{gross ? Math.round((net / gross) * 100) : 0}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-white/15">
              <div className="h-full rounded-full bg-amber-300" style={{ width: `${gross ? Math.max(0, Math.min(100, (net / gross) * 100)) : 0}%` }} />
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-4 text-xs leading-5 text-emerald-100/60 sm:px-8">
          {t('calcDisclaimer', language)}
        </div>
      </Card>
    </div>
  );
}

function TransportCalculator({ language }: { language: 'English' | 'हिंदी' | 'मराठी' }) {
  const [vehicle, setVehicle] = useState('Pickup');
  const [distance, setDistance] = useState(58);
  const [rate, setRate] = useState(32);
  const [loading, setLoading] = useState(500);
  const [unloading, setUnloading] = useState(300);
  const total = distance * rate + loading + unloading;

  return (
    <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]">
      <Card className="p-5 sm:p-6">
        <h3 className="font-black">{t('estimateYourTrip', language)}</h3>
        <div className="mt-6 space-y-5">
          <Field label={t('vehicle', language)}>
            <select value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
              <option>{t('tractor', language)}</option>
              <option>{t('pickup', language)}</option>
              <option>{t('miniTruck', language)}</option>
              <option>{t('truck', language)}</option>
            </select>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label={t('distanceKm', language)}>
              <input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} />
            </Field>
            <Field label={t('costPerKm', language)}>
              <div className="relative">
                <IndianRupee size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input className="pl-8" type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
              </div>
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Field label={t('loading', language)}>
              <input type="number" value={loading} onChange={(e) => setLoading(Number(e.target.value))} />
            </Field>
            <Field label={t('unloading', language)}>
              <input type="number" value={unloading} onChange={(e) => setUnloading(Number(e.target.value))} />
            </Field>
          </div>
        </div>
      </Card>
      <Card className="flex flex-col justify-between bg-sky-50 p-6">
        <div>
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-100 text-sky-700"><Truck size={24} /></span>
          <p className="mt-8 text-sm font-bold text-sky-800">{t('estimatedCost', language).replace('{v}', vehicle.toLowerCase())}</p>
          <p className="mt-2 text-5xl font-black tracking-tight text-slate-900">{money(total)}</p>
          <p className="mt-3 text-sm leading-6 text-slate-600">{distance} km × {money(rate)} {t('perKm', language)}, {t('plusLoadingUnloading', language)}</p>
        </div>
        <div className="mt-10 rounded-2xl bg-white/70 p-4 text-xs leading-5 text-slate-500">
          <Check className="mr-1 inline text-emerald-600" size={14} /> {t('useEstimate', language)}
        </div>
      </Card>
    </div>
  );
}

export default function CalculatorPage() {
  const { language } = useLanguage();
  const [tab, setTab] = useState<'profit' | 'transport'>('profit');
  return (
    <>
      <PageIntro
        eyebrow={t('planBeforeSell', language)}
        title={t('munafaCalcTitle', language)}
        text={t('munafaCalcDesc', language)}
        action={
          <div className="flex rounded-xl bg-white p-1 shadow-sm">
            <button onClick={() => setTab('profit')} className={`rounded-lg px-3 py-2 text-xs font-black ${tab === 'profit' ? 'bg-emerald-600 text-white' : 'text-slate-500'}`}>{t('netReturn', language)}</button>
            <button onClick={() => setTab('transport')} className={`rounded-lg px-3 py-2 text-xs font-black ${tab === 'transport' ? 'bg-emerald-600 text-white' : 'text-slate-500'}`}>{t('transportTab', language)}</button>
          </div>
        }
      />
      {tab === 'profit' ? <ProfitCalculator onTransport={() => setTab('transport')} language={language} /> : <TransportCalculator language={language} />}
    </>
  );
}
