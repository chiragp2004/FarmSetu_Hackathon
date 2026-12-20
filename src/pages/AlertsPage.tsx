import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { crops, getCrop, getMandi, initialAlerts, mandis, getCropName, getMandiName } from '@/data';
import { readStorage, saveStorage, money } from '@/utils';
import { useLanguage } from '@/LanguageContext';
import { t } from '@/i18n';
import { Card, Field, PageIntro, Pill } from '@/components/ui';
import type { Alert } from '@/types';

export default function AlertsPage() {
  const { language } = useLanguage();
  const [alerts, setAlerts] = useState<Alert[]>(() => readStorage('farmsetu_alerts', initialAlerts));
  const [showForm, setShowForm] = useState(false);
  const [cropId, setCropId] = useState('onion');
  const [mandiId, setMandiId] = useState('lasalgaon');
  const [target, setTarget] = useState(2800);

  const persist = (next: Alert[]) => { setAlerts(next); saveStorage('farmsetu_alerts', next); };
  const add = () => {
    persist([...alerts, { id: Date.now(), cropId, mandiId, target, condition: 'above', enabled: true, status: 'Watching' }]);
    setShowForm(false);
  };

  return (
    <>
      <PageIntro
        eyebrow={t('neverMissPrice', language)}
        title={t('priceAlerts', language)}
        text={t('alertsDesc', language)}
        action={
          <button onClick={() => setShowForm(!showForm)} className="rounded-xl bg-emerald-600 px-4 py-3 text-xs font-black text-white hover:bg-emerald-700">
            <Plus className="mr-1 inline" size={15} /> {t('newAlert', language)}
          </button>
        }
      />

      {showForm && (
        <Card className="mb-5 border-emerald-200 bg-emerald-50/40 p-5">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label={t('crop', language)}>
              <select value={cropId} onChange={(e) => setCropId(e.target.value)}>
                {crops.map((crop) => <option key={crop.id} value={crop.id}>{getCropName(crop.id, language)}</option>)}
              </select>
            </Field>
            <Field label={t('mandi', language)}>
              <select value={mandiId} onChange={(e) => setMandiId(e.target.value)}>
                {mandis.map((mandi) => <option key={mandi.id} value={mandi.id}>{getMandiName(mandi.id, language)}</option>)}
              </select>
            </Field>
            <Field label={t('notifyAbove', language)}>
              <input type="number" value={target} onChange={(e) => setTarget(Number(e.target.value))} />
            </Field>
          </div>
          <div className="mt-4 flex gap-2">
            <button onClick={add} className="rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-black text-white">{t('createAlert', language)}</button>
            <button onClick={() => setShowForm(false)} className="rounded-xl bg-white px-4 py-2.5 text-xs font-black text-slate-500">{t('cancel', language)}</button>
          </div>
        </Card>
      )}

      <div className="space-y-3">
        {alerts.map((alert) => {
          const crop = getCrop(alert.cropId);
          const mandi = getMandi(alert.mandiId);
          return (
            <Card key={alert.id} className="flex flex-wrap items-center gap-4 p-5">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-amber-50 text-xl text-amber-600">{crop.icon}</span>
              <div className="min-w-[170px] flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-black">{getCropName(alert.cropId, language)} {t('at', language)} {getMandiName(alert.mandiId, language)}</h3>
                  <Pill tone={alert.status === 'Triggered' ? 'amber' : 'green'}>{alert.status}</Pill>
                </div>
                <p className="mt-1 text-sm text-slate-500">{t('notifyWhenAbove', language)} <strong>{money(alert.target)}{t('perQ', language)}</strong></p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => persist(alerts.map((item) => item.id === alert.id ? { ...item, enabled: !item.enabled } : item))}
                  className={`relative h-6 w-11 rounded-full transition ${alert.enabled ? 'bg-emerald-600' : 'bg-slate-200'}`}
                >
                  <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${alert.enabled ? 'left-6' : 'left-1'}`} />
                </button>
                <button onClick={() => persist(alerts.filter((item) => item.id !== alert.id))} className="rounded-xl p-2 text-slate-300 hover:bg-rose-50 hover:text-rose-500">
                  <X size={17} />
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </>
  );
}
