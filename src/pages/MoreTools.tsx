import { useNavigate } from 'react-router-dom';
import { ArrowRight, Bell, Cloud, MapPin, MessageCircle, Navigation, UserRound, Users } from 'lucide-react';
import { getPrice, mandis, getMandiName } from '@/data';
import { money } from '@/utils';
import { useLanguage } from '@/LanguageContext';
import { t } from '@/i18n';
import { Card, PageIntro, Pill } from '@/components/ui';

export default function MoreTools() {
  const { language } = useLanguage();
  const navigate = useNavigate();
  return (
    <>
      <PageIntro
        eyebrow={t('moreFromFarmsetu', language)}
        title={t('helpfulTools', language)}
        text={t('moreToolsDesc', language)}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { icon: MapPin, title: t('nearbyMandiFinder', language), text: t('nearbyMandiText', language), to: '/app/more#map' },
          { icon: Bell, title: t('priceAlertsTitle', language), text: t('priceAlertsText', language), to: '/app/alerts' },
          { icon: Users, title: t('buyerDirTitle', language), text: t('buyerDirText', language), to: '/app/buyers' },
          { icon: Cloud, title: t('weatherTitle2', language), text: t('weatherText', language), to: '/app/weather' },
          { icon: MessageCircle, title: t('notifTitle', language), text: t('notifText', language), to: '/app/notifications' },
          { icon: UserRound, title: t('myProfile', language), text: t('myProfileText', language), to: '/app/profile' },
        ].map(({ icon: Icon, title, text, to }) => (
          <button key={title} onClick={() => navigate(to)} className="rounded-3xl border border-slate-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-600"><Icon size={21} /></span>
            <h3 className="mt-5 font-black">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
            <span className="mt-5 block text-xs font-black text-emerald-700">{t('openTool', language)} <ArrowRight className="ml-1 inline" size={13} /></span>
          </button>
        ))}
      </div>

      {/* Map card */}
      <Card className="mt-6 overflow-hidden">
        <div className="grid gap-0 lg:grid-cols-[1fr_1.15fr]">
          <div className="bg-[#0b5b3b] p-6 text-white sm:p-8">
            <Pill tone="amber"><Navigation size={12} /> {t('nearbyDemoMarkets', language)}</Pill>
            <h3 className="mt-5 text-2xl font-black">{t('findMandiTitle', language)}</h3>
            <p className="mt-3 text-sm leading-6 text-emerald-50/70">{t('findMandiText', language)}</p>
            <div className="mt-8 space-y-3">
              {mandis.slice(0, 3).map((mandi, index) => (
                <div key={mandi.id} className="flex items-center gap-3 rounded-2xl bg-white/10 p-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-amber-300 text-xs font-black text-emerald-950">{index + 1}</span>
                  <div className="flex-1">
                    <p className="text-sm font-black">{getMandiName(mandi.id, language)}</p>
                    <p className="text-xs text-emerald-100/60">{mandi.distance} km · {getPrice('onion', mandi.id).modal ? money(getPrice('onion', mandi.id).modal) : '—'} /q</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Demo map */}
          <div className="relative min-h-[390px] overflow-hidden bg-[#dceee1] p-8">
            <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'linear-gradient(#8ab89a 1px, transparent 1px), linear-gradient(90deg, #8ab89a 1px, transparent 1px)', backgroundSize: '42px 42px' }} />
            <div className="absolute left-[45%] top-[22%] h-48 w-48 rounded-full border border-emerald-700/20" />
            <div className="absolute left-[18%] top-[52%] h-32 w-32 rounded-full border border-emerald-700/20" />
            <div className="absolute right-[17%] top-[45%] h-24 w-24 rounded-full border border-emerald-700/20" />
            {mandis.slice(0, 3).map((mandi, index) => (
              <div key={mandi.id} className={`absolute ${index === 0 ? 'left-[43%] top-[22%]' : index === 1 ? 'left-[20%] top-[54%]' : 'right-[20%] top-[43%]'} group`}>
                <span className="grid h-10 w-10 place-items-center rounded-full border-4 border-white bg-emerald-600 text-white shadow-xl">
                  <MapPin size={17} fill="currentColor" />
                </span>
                <span className="absolute left-1/2 top-11 -translate-x-1/2 whitespace-nowrap rounded-lg bg-white px-2 py-1 text-[10px] font-black text-slate-700 shadow-lg">
                  {getMandiName(mandi.id, language)}
                </span>
              </div>
            ))}
            <div className="absolute bottom-5 left-5 rounded-xl bg-white/85 px-3 py-2 text-[10px] font-bold text-slate-500 shadow-lg backdrop-blur">
              <MapPin size={12} className="mr-1 inline text-emerald-600" /> {t('demoMapLabel', language)}
            </div>
          </div>
        </div>
      </Card>
    </>
  );
}
