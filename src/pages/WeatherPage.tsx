import { AlertTriangle, Cloud, CloudRain, Sun } from 'lucide-react';
import { weather } from '@/data';
import { useLanguage } from '@/LanguageContext';
import { t } from '@/i18n';
import { Card, PageIntro, Pill } from '@/components/ui';

export default function WeatherPage() {
  const { language } = useLanguage();
  return (
    <>
      <PageIntro
        eyebrow={t('planYourDay', language)}
        title={t('weatherTitle', language)}
        text={t('weatherDesc', language)}
        action={<Pill tone="blue"><Cloud size={13} /> {t('sampleWeather', language)}</Pill>}
      />

      <Card className="overflow-hidden">
        <div className="bg-[#0b5b3b] p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <p className="text-sm text-emerald-100/70">{t('nashikToday', language)}</p>
              <p className="mt-3 text-6xl font-black">28°</p>
              <p className="mt-1 font-bold">{t('clearSkies', language)}</p>
            </div>
            <div className="grid h-16 w-16 place-items-center rounded-3xl bg-amber-300 text-amber-900">
              <Sun size={34} />
            </div>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 text-center sm:max-w-sm">
            <div className="rounded-2xl bg-white/10 p-3"><p className="text-xs text-emerald-100/60">{t('humidity', language)}</p><p className="mt-1 font-black">46%</p></div>
            <div className="rounded-2xl bg-white/10 p-3"><p className="text-xs text-emerald-100/60">{t('rain', language)}</p><p className="mt-1 font-black">10%</p></div>
            <div className="rounded-2xl bg-white/10 p-3"><p className="text-xs text-emerald-100/60">{t('wind', language)}</p><p className="mt-1 font-black">12 km/h</p></div>
          </div>
        </div>

        <div className="grid grid-cols-2 divide-x divide-slate-100 sm:grid-cols-5">
          {weather.map((day) => (
            <div key={day.day} className="border-b border-slate-100 p-4 text-center sm:border-b-0">
              <p className="text-xs font-black text-slate-700">{day.day}</p>
              <p className="mt-1 text-[10px] text-slate-400">{day.date}</p>
              <div className="my-4 flex justify-center text-amber-500">
                {day.icon === 'cloud' ? <Cloud size={23} /> : day.icon === 'cloud-rain' ? <CloudRain size={23} className="text-sky-500" /> : <Sun size={23} />}
              </div>
              <p className="font-black">{day.temp}° <span className="font-semibold text-slate-400">/ {day.low}°</span></p>
              <p className="mt-2 text-[10px] font-bold text-sky-600">{t('rain', language)} {day.rain}%</p>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-5 flex items-start gap-3 bg-amber-50/70 p-5">
        <AlertTriangle className="mt-0.5 shrink-0 text-amber-600" size={18} />
        <p className="text-sm leading-6 text-amber-900">
          <strong>{t('sampleWeather', language)}:</strong> {t('weatherDisclaimer', language)}
        </p>
      </Card>
    </>
  );
}
