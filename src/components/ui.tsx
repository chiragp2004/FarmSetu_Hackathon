import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { IndianRupee, Leaf, MapPin } from 'lucide-react';
import type { IconComponent } from '@/types';
import type { Crop, Lang } from '@/data';
import { getMandi, getMandiName, getCropName } from '@/data';
import { money } from '@/utils';
import { prices } from '@/data';

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className={`flex items-center gap-3 ${light ? 'text-white' : 'text-slate-900'}`}>
      <span className={`grid h-10 w-10 place-items-center rounded-2xl ${light ? 'bg-white/15' : 'bg-emerald-100'} text-emerald-600`}>
        <Leaf size={22} strokeWidth={2.5} />
      </span>
      <span className="text-lg font-black tracking-tight">Farm<span className="text-emerald-600">Setu</span></span>
    </Link>
  );
}

export function Pill({ children, tone = 'green' }: { children: ReactNode; tone?: 'green' | 'blue' | 'amber' | 'slate' }) {
  const styles = {
    green: 'bg-emerald-50 text-emerald-700',
    blue: 'bg-sky-50 text-sky-700',
    amber: 'bg-amber-50 text-amber-700',
    slate: 'bg-slate-100 text-slate-600',
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${styles[tone]}`}>
      {children}
    </span>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-slate-100 bg-white shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-bold text-slate-700">{label}</label>
      {children}
    </div>
  );
}

export function PageIntro({
  eyebrow, title, text, action,
}: {
  eyebrow: string; title: string; text: string; action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="text-xs font-black uppercase tracking-[.18em] text-emerald-600">{eyebrow}</p>
        <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">{text}</p>
      </div>
      {action}
    </div>
  );
}

export function MetricCard({
  icon: Icon, label, value, detail, tone,
}: {
  icon: IconComponent; label: string; value: string; detail: string; tone: 'green' | 'amber' | 'blue';
}) {
  const color = {
    green: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700',
    blue: 'bg-sky-50 text-sky-700',
  };
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <span className="text-xs font-bold text-slate-400">{label}</span>
        <span className={`grid h-9 w-9 place-items-center rounded-xl ${color[tone]}`}>
          <Icon size={17} />
        </span>
      </div>
      <p className="mt-4 text-2xl font-black">{value}</p>
      <p className="mt-1 text-xs font-semibold text-slate-400">{detail}</p>
    </Card>
  );
}

export function PriceRow({ record, crop, language = 'English' }: { record: typeof prices[number]; crop: Crop; language?: Lang }) {
  const mandi = getMandi(record.mandiId);
  return (
    <div className="flex items-center gap-3 px-5 py-4">
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
        <MapPin size={16} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-black">{getMandiName(record.mandiId, language)}</p>
        <p className="text-xs text-slate-400">{mandi.distance} km · {getCropName(crop.id, language)}</p>
      </div>
      <div className="hidden text-right sm:block">
        <p className="text-xs font-bold text-slate-400">Min — Max</p>
        <p className="text-sm font-bold text-slate-600">{money(record.min)} — {money(record.max)}</p>
      </div>
      <div className="text-right">
        <p className="text-xs font-bold text-slate-400">Modal</p>
        <p className="text-base font-black text-emerald-700">{money(record.modal)}</p>
      </div>
      <span className={`text-xs font-black ${record.trend > 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
        {record.trend > 0 ? '+' : ''}{record.trend}%
      </span>
    </div>
  );
}

export function QuickTool({ icon: Icon, label, onClick }: { icon: IconComponent; label: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 text-left transition hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-emerald-50"
    >
      <Icon size={18} className="text-emerald-600" />
      <p className="mt-3 text-xs font-extrabold leading-5 text-slate-700">{label}</p>
    </button>
  );
}
