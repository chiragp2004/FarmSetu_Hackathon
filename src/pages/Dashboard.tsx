import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bell, Calculator, Cloud, Edit3, IndianRupee, MapPin, Mic, Plus, Sparkles, TrendingUp, Truck } from 'lucide-react';
import { crops, getCrop, getMandi, prices, getCropName, getMandiName } from '@/data';
import { money } from '@/utils';
import { useLanguage } from '@/LanguageContext';
import { t } from '@/i18n';
import { Card, MetricCard, Pill, PriceRow, QuickTool } from '@/components/ui';
import type { Profile } from '@/types';

export default function Dashboard({ profile }: { profile: Profile }) {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const mainCrop = profile.crops[0] ?? 'onion';
  const crop = getCrop(mainCrop);
  const selectedPrices = prices.filter((price) => price.cropId === mainCrop).slice(0, 3);
  const best = selectedPrices.reduce((winner, item) => (item.modal > winner.modal ? item : winner), selectedPrices[0]);

  return (
    <>
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-[28px] bg-[#0b5b3b] px-6 py-7 text-white sm:px-8">
        <div className="absolute -right-12 -top-24 h-64 w-64 rounded-full bg-emerald-400/20 blur-2xl" />
        <div className="relative">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-emerald-100/70">Saturday, 20 December 2026 · {profile.district}</p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">{t('namaste', language)}, {profile.name.split(' ')[0]}!</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-emerald-50/70">{t('harvestPlan', language)}</p>
            </div>
            <Pill tone="amber"><span className="h-1.5 w-1.5 rounded-full bg-amber-500" /> {t('demoData', language)}</Pill>
          </div>
          <div className="mt-7 flex flex-wrap gap-2">
            <button onClick={() => navigate('/app/compare')} className="rounded-xl bg-amber-300 px-4 py-2.5 text-xs font-black text-emerald-950 hover:bg-amber-200">
              {t('compareMandis', language)} <ArrowRight className="ml-1 inline" size={14} />
            </button>
            <button onClick={() => navigate('/app/voice')} className="rounded-xl bg-white/10 px-4 py-2.5 text-xs font-black text-white hover:bg-white/15">
              <Mic className="mr-1 inline" size={14} /> {t('askByVoice', language)}
            </button>
          </div>
        </div>
      </div>

      {/* Metric cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <MetricCard icon={IndianRupee} label={t('bestModalPrice', language)} value={money(best.modal)} detail={`${getMandiName(best.mandiId, language)} · ${getCropName(mainCrop, language)}`} tone="green" />
        <MetricCard icon={TrendingUp} label={t('marketMovement', language)} value={`${best.trend > 0 ? '+' : ''}${best.trend}%`} detail={t('vsLast7', language)} tone="amber" />
        <MetricCard icon={Cloud} label={t('nashikWeather', language)} value="28°C" detail="Clear · Rain 10%" tone="blue" />
      </div>

      {/* Prices + crops */}
      <div className="mt-8 grid gap-5 xl:grid-cols-[1.35fr_.65fr]">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="font-black">{t('todayMandiPrices', language)}</h3>
              <p className="mt-1 text-xs text-slate-400">{getCropName(mainCrop, language)} · {t('modalPricePerQ', language)}</p>
            </div>
            <button onClick={() => navigate('/app/prices')} className="text-xs font-black text-emerald-700">
              {t('seeAll', language)} <ArrowRight className="ml-1 inline" size={13} />
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {selectedPrices.map((record) => <PriceRow key={record.mandiId} record={record} crop={crop} language={language} />)}
          </div>
          <div className="px-5 py-3 text-[11px] text-slate-400">{t('demoDataFooter', language)}</div>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-black">{t('yourCrops', language)}</h3>
              <p className="mt-1 text-xs text-slate-400">{t('tapToSeePrices', language)}</p>
            </div>
            <button onClick={() => navigate('/app/profile')} className="rounded-lg bg-slate-50 p-2 text-slate-400 hover:text-emerald-600">
              <Edit3 size={15} />
            </button>
          </div>
          <div className="mt-5 space-y-3">
            {profile.crops.map((cropId) => {
              const item = getCrop(cropId);
              return (
                <button key={cropId} onClick={() => navigate('/app/prices')} className="flex w-full items-center gap-3 rounded-2xl border border-slate-100 p-3 text-left transition hover:border-emerald-200 hover:bg-emerald-50">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-50 text-lg text-amber-600">{item.icon}</span>
                  <span className="flex-1">
                    <span className="block text-sm font-extrabold">{getCropName(cropId, language)}</span>
                    <span className="text-xs text-slate-400">{getCropName(cropId, language)} · {t('marketReady', language)}</span>
                  </span>
                  <ArrowRight size={15} className="text-slate-300" />
                </button>
              );
            })}
          </div>
          <button onClick={() => navigate('/app/profile')} className="mt-5 w-full rounded-xl border border-dashed border-emerald-200 py-3 text-xs font-black text-emerald-700 hover:bg-emerald-50">
            <Plus className="mr-1 inline" size={14} /> {t('addCrop', language)}
          </button>
        </Card>
      </div>

      {/* Quick tools */}
      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-black">{t('yourQuickTools', language)}</h3>
              <p className="mt-1 text-xs text-slate-400">{t('usefulBeforeMandi', language)}</p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <QuickTool icon={Calculator} label={t('calculateMunafa', language)} onClick={() => navigate('/app/calculator')} />
            <QuickTool icon={Truck} label={t('transportCost', language)} onClick={() => navigate('/app/calculator')} />
            <QuickTool icon={MapPin} label={t('findMandi', language)} onClick={() => navigate('/app/more')} />
            <QuickTool icon={Bell} label={t('setPriceAlert', language)} onClick={() => navigate('/app/alerts')} />
          </div>
        </Card>
        <Card className="bg-amber-50/70 p-5">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-amber-100 text-amber-700"><Sparkles size={17} /></span>
            <h3 className="font-black">{t('ourPickForYou', language)}</h3>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            {t('lasalgaonPickText', language)} {getCropName(mainCrop, language).toLowerCase()}.
          </p>
          <button onClick={() => navigate('/app/compare')} className="mt-4 text-xs font-black text-emerald-700">
            {t('seeCalculation', language)} <ArrowRight className="ml-1 inline" size={13} />
          </button>
        </Card>
      </div>
    </>
  );
}
