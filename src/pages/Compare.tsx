import { useState } from 'react';
import { AlertTriangle, IndianRupee, MapPin, Sparkles } from 'lucide-react';
import { crops, getCrop, getMandi, prices, getCropName, getMandiName } from '@/data';
import { money } from '@/utils';
import { useLanguage } from '@/LanguageContext';
import { t } from '@/i18n';
import { Card, Field, PageIntro, Pill } from '@/components/ui';

export default function Compare() {
  const { language } = useLanguage();
  const [cropId, setCropId] = useState('onion');
  const [quantity, setQuantity] = useState(10);
  const [transport, setTransport] = useState(1800);
  const [other, setOther] = useState(900);

  const records = prices.filter(
    (item) => item.cropId === cropId && ['nashik', 'lasalgaon', 'pune'].includes(item.mandiId),
  );
  const results = records
    .map((record) => ({
      ...record,
      mandi: getMandi(record.mandiId),
      gross: quantity * record.modal,
      net: quantity * record.modal - transport * (getMandi(record.mandiId).distance / 42) - other,
    }))
    .sort((a, b) => b.net - a.net);
  const best = results[0];

  return (
    <>
      <PageIntro
        eyebrow={t('decisionSupport', language)}
        title={t('compareMandisTitle', language)}
        text={t('compareMandisDesc', language)}
        action={<Pill tone="green"><Sparkles size={13} /> {t('recommendationReady', language)}</Pill>}
      />
      <div className="grid gap-5 xl:grid-cols-[.7fr_1.3fr]">
        {/* Inputs */}
        <Card className="p-5">
          <h3 className="font-black">{t('yourHarvestPlan', language)}</h3>
          <div className="mt-5 space-y-5">
            <Field label={t('crop', language)}>
              <select value={cropId} onChange={(e) => setCropId(e.target.value)}>
                {crops.map((crop) => <option value={crop.id} key={crop.id}>{getCropName(crop.id, language)}</option>)}
              </select>
            </Field>
            <Field label={t('quantityQ', language)}>
              <input type="number" value={quantity} onChange={(e) => setQuantity(Number(e.target.value))} min={1} />
            </Field>
            <Field label={t('baseTransport', language)}>
              <div className="relative">
                <IndianRupee size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input className="pl-9" type="number" value={transport} onChange={(e) => setTransport(Number(e.target.value))} />
              </div>
            </Field>
            <Field label={t('otherExpenses', language)}>
              <div className="relative">
                <IndianRupee size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input className="pl-9" type="number" value={other} onChange={(e) => setOther(Number(e.target.value))} />
              </div>
            </Field>
          </div>
          <div className="mt-6 rounded-2xl bg-amber-50 p-4 text-xs leading-5 text-amber-800">
            <AlertTriangle className="mr-1 inline" size={14} /> {t('estimateWarning', language)}
          </div>
        </Card>

        {/* Results */}
        <div className="space-y-5">
          <Card className="overflow-hidden">
            <div className="border-b border-slate-100 px-5 py-4">
              <h3 className="font-black">{t('yourEstimatedReturns', language)}</h3>
              <p className="mt-1 text-xs text-slate-400">{getCropName(cropId, language)} · {quantity} {t('quintalsLabel', language)}</p>
            </div>
            <div className="divide-y divide-slate-100">
              {results.map((result, index) => (
                <div key={result.mandiId} className={`relative p-5 ${index === 0 ? 'bg-emerald-50/60' : ''}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className={`grid h-10 w-10 place-items-center rounded-xl ${index === 0 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-500'}`}>
                        {index === 0 ? <Sparkles size={18} /> : <MapPin size={18} />}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-black">{getMandiName(result.mandiId, language)}</h4>
                          {index === 0 && <Pill>{t('bestEstReturn', language)}</Pill>}
                        </div>
                        <p className="mt-1 text-xs text-slate-400">{result.mandi.distance} {t('kmLabel', language)} · {t('modalPerQ', language)} {money(result.modal)}/q</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-bold text-slate-400">{t('estimatedNetReturn', language)}</p>
                      <p className={`text-2xl font-black ${index === 0 ? 'text-emerald-700' : 'text-slate-800'}`}>{money(result.net)}</p>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                    <div className="rounded-xl bg-white/80 p-3"><p className="text-slate-400">{t('grossRevenue', language)}</p><p className="mt-1 font-black">{money(result.gross)}</p></div>
                    <div className="rounded-xl bg-white/80 p-3"><p className="text-slate-400">{t('transport', language)}</p><p className="mt-1 font-black">-{money(transport * (result.mandi.distance / 42))}</p></div>
                    <div className="rounded-xl bg-white/80 p-3"><p className="text-slate-400">{t('otherCosts', language)}</p><p className="mt-1 font-black">-{money(other)}</p></div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-100 text-amber-700"><Sparkles size={18} /></span>
              <div>
                <h3 className="font-black">{t('whyRecommended', language).replace('{mandi}', getMandiName(best.mandiId, language))}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {t('recommendedText', language)}{' '}
                  <strong className="text-emerald-700">{money(best.net - results[results.length - 1].net)}</strong> {t('recommendedText2', language)}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
