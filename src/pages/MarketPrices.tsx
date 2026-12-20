import { useState } from 'react';
import { Activity, AlertTriangle, LineChart as LineChartIcon, Search, TrendingUp } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { crops, getCrop, getMandi, prices, trends, getCropName, getMandiName, getMandiDistrict } from '@/data';
import { money } from '@/utils';
import { useLanguage } from '@/LanguageContext';
import { t } from '@/i18n';
import { Card, PageIntro, Pill } from '@/components/ui';

export default function MarketPrices() {
  const { language } = useLanguage();
  const [cropId, setCropId] = useState('onion');
  const [search, setSearch] = useState('');
  const filtered = prices.filter((item) => {
    if (item.cropId !== cropId) return false;
    const mandi = getMandi(item.mandiId);
    const mandiEnglish = mandi.name.toLowerCase();
    const mandiLang = getMandiName(item.mandiId, language).toLowerCase();
    return mandiEnglish.includes(search.toLowerCase()) || mandiLang.includes(search.toLowerCase());
  });
  const crop = getCrop(cropId);

  return (
    <>
      <PageIntro
        eyebrow={t('marketIntelligence', language)}
        title={t('mandiPricesTitle', language)}
        text={t('mandiPricesDesc', language)}
        action={<Pill tone="amber"><Activity size={13} /> {t('updated20Dec', language)}</Pill>}
      />

      {/* Crop tabs */}
      <div className="flex flex-wrap gap-2">
        {crops.map((item) => (
          <button
            key={item.id}
            onClick={() => setCropId(item.id)}
            className={`rounded-xl px-4 py-2.5 text-sm font-bold transition ${
              cropId === item.id ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-white text-slate-500 shadow-sm hover:text-emerald-700'
            }`}
          >
            {getCropName(item.id, language)}
          </button>
        ))}
      </div>

      {/* Price table */}
      <Card className="mt-6 overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-50 text-xl text-amber-600">{crop.icon}</span>
            <div>
              <h3 className="font-black">{getCropName(cropId, language)} {t('mandiSnapshot', language)}</h3>
              <p className="text-xs text-slate-400">{t('allPricesPerQ', language)}</p>
            </div>
          </div>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 sm:w-64"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('searchMandi', language)}
            />
          </div>
        </div>
        <div className="hidden grid-cols-[1.3fr_1fr_1fr_1fr_.7fr] gap-4 bg-slate-50 px-5 py-3 text-[10px] font-black uppercase tracking-wider text-slate-400 sm:grid">
          <span>{t('colMandi', language)}</span><span>{t('colMin', language)}</span><span>{t('colModal', language)}</span><span>{t('colMax', language)}</span><span>{t('colTrend', language)}</span>
        </div>
        <div className="divide-y divide-slate-100">
          {filtered.map((record) => {
            const mandi = getMandi(record.mandiId);
            return (
              <div key={record.mandiId} className="grid gap-2 px-5 py-4 sm:grid-cols-[1.3fr_1fr_1fr_1fr_.7fr] sm:items-center sm:gap-4">
                <div>
                  <p className="font-black">{getMandiName(record.mandiId, language)} <span className="ml-1 align-middle"><Pill tone="green">{mandi.distance} km</Pill></span></p>
                  <p className="mt-1 text-xs text-slate-400">{getMandiDistrict(record.mandiId, language)} · {t('marketDate', language)}</p>
                </div>
                <div><span className="text-[10px] font-bold text-slate-400 sm:hidden">{t('colMin', language)} </span><span className="font-bold">{money(record.min)}</span></div>
                <div className="font-black text-emerald-700"><span className="text-[10px] font-bold text-slate-400 sm:hidden">{t('colModal', language)} </span>{money(record.modal)}</div>
                <div><span className="text-[10px] font-bold text-slate-400 sm:hidden">{t('colMax', language)} </span><span className="font-bold">{money(record.max)}</span></div>
                <div className={record.trend > 0 ? 'font-black text-emerald-600' : 'font-black text-rose-500'}>
                  {record.trend > 0 ? '↗' : '↘'} {Math.abs(record.trend)}%
                </div>
              </div>
            );
          })}
        </div>
        <div className="border-t border-slate-100 bg-amber-50/60 px-5 py-3 text-xs font-semibold text-amber-800">
          <AlertTriangle className="mr-1 inline" size={14} /> {t('demoDataBanner', language)}
        </div>
      </Card>

      {/* Trend chart */}
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-sky-50 text-sky-600"><LineChartIcon size={19} /></span>
            <div>
              <h3 className="font-black">{t('seePriceTrends', language)}</h3>
              <p className="text-xs text-slate-400">{t('trendSubtitle', language)}</p>
            </div>
          </div>
          <div className="mt-5 h-40">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trends}>
                <defs>
                  <linearGradient id="priceFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#eef2f0" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis hide domain={['dataMin - 100', 'dataMax + 100']} />
                <Tooltip />
                <Area type="monotone" dataKey="price" stroke="#0284c7" strokeWidth={2.5} fill="url(#priceFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="flex items-center justify-between gap-4 bg-emerald-50/70 p-5">
          <div>
            <Pill>{t('goodMovement', language)}</Pill>
            <h3 className="mt-3 text-xl font-black">{t('onionUpWeek', language)}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{t('lasalgaonStrongest', language)}</p>
          </div>
          <TrendingUp size={46} className="shrink-0 text-emerald-600" />
        </Card>
      </div>
    </>
  );
}
