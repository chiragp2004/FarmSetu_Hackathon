import { useState } from 'react';
import { Check } from 'lucide-react';
import { crops, getCropName } from '@/data';
import { Card, Field, PageIntro } from '@/components/ui';
import { useLanguage } from '@/LanguageContext';
import { t } from '@/i18n';
import type { Profile } from '@/types';

export default function ProfilePage({
  profile,
  onProfileSaved,
}: {
  profile: Profile;
  onProfileSaved: (profile: Profile) => void;
}) {
  const { language, setLanguage } = useLanguage();
  const [form, setForm] = useState(profile);
  const [saved, setSaved] = useState(false);

  const toggleCrop = (id: string) =>
    setForm({ ...form, crops: form.crops.includes(id) ? form.crops.filter((item) => item !== id) : [...form.crops, id] });

  return (
    <>
      <PageIntro eyebrow={t('yourAccount', language)} title={t('farmerProfile', language)} text={t('profileDesc', language)} />

      <Card className="max-w-3xl p-5 sm:p-7">
        <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
          <span className="grid h-16 w-16 place-items-center rounded-3xl bg-emerald-100 text-2xl font-black text-emerald-700">
            {form.name.slice(0, 1)}
          </span>
          <div>
            <h3 className="text-xl font-black">{form.name}</h3>
            <p className="mt-1 text-sm text-slate-500">{form.phone} · {form.district}</p>
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <Field label={t('fullName', language)}><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
          <Field label={t('mobileNumber', language)}><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></Field>
          <Field label={t('village', language)}><input value={form.village} onChange={(e) => setForm({ ...form, village: e.target.value })} /></Field>
          <Field label={t('district', language)}>
            <select value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })}>
              <option>{t('nashik', language)}</option>
              <option>{t('pune', language)}</option>
              <option>{t('ahmednagar', language)}</option>
            </select>
          </Field>
          <Field label={t('state', language)}>
            <select value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })}>
              <option>{t('maharashtra', language)}</option>
              <option>{t('madhyaPradesh', language)}</option>
              <option>{t('rajasthan', language)}</option>
            </select>
          </Field>
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700">{t('preferredLanguage', language)}</label>
            <div className="grid grid-cols-3 gap-2">
              {(['English', 'हिंदी', 'मराठी'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => { setForm({ ...form, language: lang }); setLanguage(lang); }}
                  className={`rounded-xl border px-2 py-3 text-sm font-bold transition ${
                    form.language === lang
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                      : 'border-slate-200 text-slate-500 hover:border-emerald-200'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-400">
              {t('langHint', language)}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <label className="mb-3 block text-sm font-bold text-slate-700">{t('yourCropsLabel', language)}</label>
          <div className="flex flex-wrap gap-2">
            {crops.map((crop) => (
              <button
                key={crop.id}
                onClick={() => toggleCrop(crop.id)}
                className={`rounded-xl border px-3 py-2 text-xs font-bold ${form.crops.includes(crop.id) ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-200 text-slate-500'}`}
              >
                {getCropName(crop.id, language)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3">
          <button
            onClick={() => { onProfileSaved(form); setSaved(true); setTimeout(() => setSaved(false), 2200); }}
            className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-black text-white"
          >
            {t('saveChanges', language)}
          </button>
          {saved && (
            <span className="text-sm font-bold text-emerald-700">
              <Check className="mr-1 inline" size={16} /> {t('savedOnDevice', language)}
            </span>
          )}
        </div>
      </Card>
    </>
  );
}
