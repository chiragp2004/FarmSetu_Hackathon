import { useState } from 'react';
import { MapPin, Phone, Search, ShieldCheck, Wheat, X } from 'lucide-react';
import { buyers } from '@/data';
import { useLanguage } from '@/LanguageContext';
import { t } from '@/i18n';
import { Card, PageIntro, Pill } from '@/components/ui';

export default function BuyersPage() {
  const { language } = useLanguage();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof buyers[number] | null>(null);
  const filtered = buyers.filter((buyer) =>
    `${buyer.name} ${buyer.location} ${buyer.crops.join(' ')}`.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <PageIntro
        eyebrow={t('trustedConnections', language)}
        title={t('buyerDirectory', language)}
        text={t('buyersDesc', language)}
        action={
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input className="w-56 pl-9" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t('searchBuyers', language)} />
          </div>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((buyer) => (
          <Card key={buyer.id} className="p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sky-100 text-sm font-black text-sky-700">{buyer.initials}</span>
                <div>
                  <h3 className="text-sm font-black">{buyer.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">{buyer.person}</p>
                </div>
              </div>
              {buyer.verified && <Pill><ShieldCheck size={12} /> {t('verifiedDemo', language)}</Pill>}
            </div>
            <div className="mt-5 space-y-2 text-sm text-slate-500">
              <p><MapPin className="mr-2 inline text-slate-400" size={15} />{buyer.location}</p>
              <p><Wheat className="mr-2 inline text-slate-400" size={15} />{buyer.crops.join(' · ')}</p>
            </div>
            <div className="mt-5 flex gap-2">
              <button onClick={() => setSelected(buyer)} className="flex-1 rounded-xl bg-slate-50 py-2.5 text-xs font-black text-slate-600 hover:bg-emerald-50 hover:text-emerald-700">
                {t('viewDetails', language)}
              </button>
              <a href={`tel:${buyer.phone}`} className="grid h-9 w-10 place-items-center rounded-xl bg-emerald-600 text-white">
                <Phone size={15} />
              </a>
            </div>
          </Card>
        ))}
      </div>

      {/* Detail modal */}
      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/30 p-5" onClick={() => setSelected(null)}>
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <Pill tone="green">{t('sampleRecord', language)}</Pill>
                <h3 className="mt-3 text-2xl font-black">{selected.name}</h3>
                <p className="mt-1 text-sm text-slate-500">{selected.person}</p>
              </div>
              <button onClick={() => setSelected(null)} className="rounded-xl bg-slate-50 p-2 text-slate-400"><X size={18} /></button>
            </div>
            <div className="mt-6 space-y-4 rounded-2xl bg-slate-50 p-4 text-sm">
              <p><MapPin className="mr-2 inline text-emerald-600" size={16} />{selected.location}</p>
              <p><Phone className="mr-2 inline text-emerald-600" size={16} />{selected.phone}</p>
              <p><Wheat className="mr-2 inline text-emerald-600" size={16} />{t('buys', language)} {selected.crops.join(', ')}</p>
            </div>
            <a href={`tel:${selected.phone}`} className="mt-5 block rounded-xl bg-emerald-600 py-3 text-center text-sm font-black text-white">
              {t('contactBuyer', language)}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
