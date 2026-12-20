import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Leaf, UserRound } from 'lucide-react';
import { crops, getCropName } from '@/data';
import { Logo, Pill, Field } from '@/components/ui';
import { useLanguage } from '@/LanguageContext';
import { t } from '@/i18n';
import type { Profile } from '@/types';

export default function AuthPage({
  mode,
  onProfileSaved,
}: {
  mode: 'register' | 'login';
  onProfileSaved: (profile: Profile) => void;
}) {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [step, setStep] = useState(mode === 'login' ? 1 : 0);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [form, setForm] = useState({
    name: '',
    village: '',
    district: 'Nashik',
    state: 'Maharashtra',
    language: language as Profile['language'],
    crops: ['onion'],
  });

  const toggleCrop = (id: string) =>
    setForm((current) => ({
      ...current,
      crops: current.crops.includes(id)
        ? current.crops.filter((crop) => crop !== id)
        : [...current.crops, id],
    }));

  const finish = () => {
    const profile = { ...form, phone: phone || '+91 98765 43210', name: form.name || 'Suresh' };
    onProfileSaved(profile);
    navigate('/app/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#f8faf7] px-5 py-6">
      <div className="mx-auto max-w-6xl">
        <Logo />
        <div className="grid min-h-[calc(100vh-90px)] items-center gap-12 py-10 lg:grid-cols-[.9fr_1.1fr]">
          {/* Left panel */}
          <div className="hidden lg:block">
            <Pill tone="green"><Leaf size={12} /> Welcome to your smarter mandi</Pill>
            <h1 className="mt-5 max-w-lg text-5xl font-black leading-tight tracking-tight">Your next good decision starts here.</h1>
            <p className="mt-5 max-w-md text-lg leading-8 text-slate-500">One simple place to check prices, compare markets and understand your estimated return.</p>
            <div className="mt-10 flex gap-3">
              <div className="rounded-2xl bg-emerald-100 px-4 py-3">
                <p className="text-xl font-black text-emerald-800">₹2,680</p>
                <p className="text-xs font-bold text-emerald-700/70">best modal price</p>
              </div>
              <div className="rounded-2xl bg-amber-100 px-4 py-3">
                <p className="text-xl font-black text-amber-800">+12.2%</p>
                <p className="text-xs font-bold text-amber-700/70">onion this week</p>
              </div>
            </div>
          </div>

          {/* Form card */}
          <div className="mx-auto w-full max-w-lg rounded-[32px] border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/60 sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-emerald-700">FarmSetu</p>
                <h2 className="mt-2 text-3xl font-black">
                  {mode === 'register' && step === 0 ? t('letsGetStarted', language) : t('welcomeBack', language)}
                </h2>
              </div>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                <UserRound size={22} />
              </div>
            </div>

            {/* Step 0 — name + phone + language */}
            {mode === 'register' && step === 0 ? (
              <div className="mt-8 space-y-5">
                <Field label={t('yourName', language)}>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t('namePlaceholder', language)} />
                </Field>
                <Field label={t('mobileNumber', language)}>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t('mobilePlaceholder', language)} inputMode="numeric" />
                </Field>
                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">{t('preferredLanguage', language)}</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['English', 'हिंदी', 'मराठी'] as const).map((lng) => (
                      <button
                        key={lng}
                        onClick={() => setForm((prev) => ({ ...prev, language: lng }))}
                        className={`rounded-xl border px-2 py-3 text-sm font-bold transition ${
                          form.language === lng
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                            : 'border-slate-200 text-slate-500 hover:border-emerald-200'
                        }`}
                      >
                        {lng}
                      </button>
                    ))}
                  </div>
                </div>
                <label className="flex items-start gap-2 text-xs leading-5 text-slate-500">
                  <input type="checkbox" className="mt-1 accent-emerald-600" defaultChecked />
                  {t('agreeText', language)}
                </label>
                <button onClick={() => setStep(1)} className="w-full rounded-xl bg-emerald-600 py-3.5 text-sm font-extrabold text-white transition hover:bg-emerald-700">
                  {t('continueOtp', language)} <ArrowRight className="ml-2 inline" size={16} />
                </button>
                <p className="text-center text-sm text-slate-500">
                  {t('alreadyAccount', language)}{' '}
                  <Link to="/login" className="font-bold text-emerald-700">{t('logIn', language)}</Link>
                </p>
              </div>
            ) : (
              /* Step 1 — OTP + details */
              <div className="mt-8 space-y-5">
                <div className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800">
                  <p className="font-extrabold">{t('demoOtp', language)}</p>
                  <p className="mt-1">{t('demoOtpDesc', language)}</p>
                </div>
                <Field label={t('mobileNumber', language)}>
                  <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t('mobilePlaceholder', language)} inputMode="numeric" />
                </Field>
                <Field label={t('enterOtp', language)}>
                  <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder="123456" inputMode="numeric" maxLength={6} />
                </Field>
                {mode === 'register' && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <Field label={t('village', language)}>
                        <input value={form.village} onChange={(e) => setForm({ ...form, village: e.target.value })} placeholder={t('village', language)} />
                      </Field>
                      <Field label={t('district', language)}>
                        <select value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })}>
                          <option>{t('nashik', language)}</option>
                          <option>{t('pune', language)}</option>
                          <option>{t('ahmednagar', language)}</option>
                        </select>
                      </Field>
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-bold text-slate-700">{t('whatDoYouGrow', language)}</label>
                      <div className="flex flex-wrap gap-2">
                        {crops.map((crop) => (
                          <button
                            key={crop.id}
                            onClick={() => toggleCrop(crop.id)}
                            className={`rounded-xl border px-3 py-2 text-xs font-bold ${
                              form.crops.includes(crop.id)
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                                : 'border-slate-200 text-slate-500'
                            }`}
                          >
                            {getCropName(crop.id, language)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
                <button onClick={finish} className="w-full rounded-xl bg-emerald-600 py-3.5 text-sm font-extrabold text-white transition hover:bg-emerald-700">
                  {t('verifyOpen', language)} <Check className="ml-2 inline" size={16} />
                </button>
                <button onClick={() => setStep(mode === 'register' ? 0 : 1)} className="w-full text-sm font-bold text-slate-400 hover:text-slate-700">
                  {t('changeDetails', language)}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
