import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Calculator, Cloud, Mic, IndianRupee, ShieldCheck, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { trends } from '@/data';
import { Logo, Pill } from '@/components/ui';
import type { IconComponent } from '@/types';

const heroImage =
  'https://images.pexels.com/photos/20457315/pexels-photo-20457315.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

function Stat({ number, label }: { number: string; label: string }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm">
      <p className="text-2xl font-black text-slate-900">{number}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}

function Feature({ icon: Icon, title, text, tone }: { icon: IconComponent; title: string; text: string; tone: 'green' | 'amber' | 'blue' }) {
  const colors = { green: 'bg-emerald-100 text-emerald-700', amber: 'bg-amber-100 text-amber-700', blue: 'bg-sky-100 text-sky-700' };
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <span className={`grid h-12 w-12 place-items-center rounded-2xl ${colors[tone]}`}><Icon size={23} /></span>
      <h3 className="mt-6 text-xl font-black">{title}</h3>
      <p className="mt-2 leading-7 text-slate-500">{text}</p>
    </div>
  );
}

function Step({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <div className="flex gap-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-100 text-xs font-black text-emerald-700">{n}</span>
      <div>
        <h3 className="font-extrabold">{title}</h3>
        <p className="mt-1 text-sm leading-6 text-slate-500">{text}</p>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen overflow-hidden bg-[#f8faf7] text-slate-900">
      <header className="absolute left-0 right-0 top-0 z-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <Logo light />
          <div className="hidden items-center gap-8 text-sm font-semibold text-white/80 md:flex">
            <a href="#features">Features</a>
            <a href="#how">How it works</a>
            <a href="#languages">Languages</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden text-sm font-bold text-white sm:block">Log in</Link>
            <button onClick={() => navigate('/register')} className="rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-emerald-800 shadow-lg shadow-emerald-950/10 transition hover:bg-amber-50">
              Get started <ArrowRight className="ml-1 inline" size={15} />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative min-h-[680px] overflow-hidden bg-[#073b2b] pt-28">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_15%,rgba(40,184,111,.35),transparent_35%),linear-gradient(120deg,#06392c_20%,#0a5137_60%,#0d6644)]" />
          <div className="absolute -right-24 top-28 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute right-8 top-52 h-72 w-72 rounded-full border border-white/10" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 lg:grid-cols-[1.03fr_.97fr] lg:px-8 lg:pb-28">
            <div className="max-w-2xl">
              <Pill tone="green"><Sparkles size={12} /> Smart decisions for every harvest</Pill>
              <h1 className="mt-6 max-w-2xl text-5xl font-black leading-[1.02] tracking-[-.055em] text-white sm:text-6xl lg:text-[76px]">
                Apni fasal ka <span className="text-amber-300">sahi daam,</span> sahi mandi mein.
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-8 text-emerald-50/75">
                Compare mandi prices, estimate your net return and find a better market for your crops — all in one simple place.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => navigate('/register')} className="rounded-2xl bg-amber-300 px-5 py-3.5 text-sm font-extrabold text-emerald-950 shadow-xl shadow-amber-950/20 transition hover:-translate-y-0.5 hover:bg-amber-200">
                  Start your journey <ArrowRight className="ml-2 inline" size={17} />
                </button>
                <button onClick={() => navigate('/app/prices')} className="rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/15">
                  Explore prices
                </button>
              </div>
              <div className="mt-10 flex items-center gap-6 text-sm text-white/60">
                <span className="flex items-center gap-2"><ShieldCheck size={17} className="text-emerald-300" /> Farmer-first</span>
                <span className="flex items-center gap-2"><Zap size={17} className="text-amber-300" /> Simple & practical</span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-xl lg:pt-8">
              <div className="absolute -left-8 top-12 z-10 rounded-2xl border border-white/60 bg-white/95 p-3 shadow-2xl shadow-emerald-950/30">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><TrendingUp size={17} /></span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Best today</p>
                    <p className="text-sm font-black text-slate-800">Lasalgaon · ₹2,680/q</p>
                  </div>
                </div>
              </div>
              <div className="relative overflow-hidden rounded-[32px] border border-white/20 bg-white/10 p-3 shadow-2xl shadow-black/30 backdrop-blur-sm">
                <img src={heroImage} alt="Farmer in an onion field" className="h-[390px] w-full rounded-[24px] object-cover object-center" />
                <div className="absolute bottom-7 left-7 right-7 rounded-2xl bg-[#073b2b]/85 p-4 text-white backdrop-blur">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-xs text-emerald-100/70">Your harvest plan</p>
                      <p className="mt-1 text-lg font-extrabold">Onion · 1,000 kg</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-emerald-100/70">Estimated return</p>
                      <p className="text-xl font-black text-amber-300">₹24,480</p>
                    </div>
                  </div>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/15">
                    <div className="h-full w-4/5 rounded-full bg-amber-300" />
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-5 -right-5 rounded-2xl bg-white p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-sky-50 text-sky-600"><Cloud size={18} /></span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Nashik today</p>
                    <p className="font-black text-slate-800">28° · Clear sky</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Content sections */}
        <section className="relative z-[1] -mt-1 bg-[#f8faf7] px-5 pb-20 pt-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-4 sm:grid-cols-3">
              <Stat number="12.4k+" label="farmers exploring" />
              <Stat number="38" label="markets compared" />
              <Stat number="3 languages" label="made for everyone" />
            </div>

            <div id="features" className="mt-28 text-center">
              <Pill tone="green">Built around your next sale</Pill>
              <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-black tracking-tight text-slate-900">Everything you need to sell with confidence.</h2>
              <p className="mx-auto mt-4 max-w-xl text-slate-500">From a quick price check to a complete profit estimate, FarmSetu keeps the important answers close at hand.</p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              <Feature icon={IndianRupee} title="Know the market" text="See minimum, maximum and modal prices with clear dates and sources." tone="green" />
              <Feature icon={Calculator} title="Know your munafa" text="Add transport and expenses to see what may reach your pocket." tone="amber" />
              <Feature icon={Mic} title="Ask in your language" text="Get helpful answers through voice in English, Hindi or Marathi." tone="blue" />
            </div>

            <div id="how" className="mt-28 grid items-center gap-12 lg:grid-cols-2">
              <div>
                <Pill tone="amber">Simple by design</Pill>
                <h2 className="mt-4 text-4xl font-black tracking-tight">A better decision in three steps.</h2>
                <div className="mt-8 space-y-6">
                  <Step n="01" title="Choose your crop" text="Pick what you are taking to market. No confusing forms." />
                  <Step n="02" title="Compare nearby mandis" text="Look beyond the highest price. We account for your travel too." />
                  <Step n="03" title="Sell with a plan" text="Carry a clear estimate and a little more confidence." />
                </div>
              </div>
              <div className="rounded-[32px] border border-emerald-100 bg-emerald-50/60 p-5">
                <div className="rounded-3xl bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-400">Market snapshot</p>
                      <p className="mt-1 text-2xl font-black">Onion prices</p>
                    </div>
                    <Pill>DEMO DATA</Pill>
                  </div>
                  <div className="mt-8 h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trends}>
                        <defs>
                          <linearGradient id="landingFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#16a34a" stopOpacity={0.24} />
                            <stop offset="100%" stopColor="#16a34a" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} stroke="#e8eee9" />
                        <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                        <YAxis hide />
                        <Tooltip contentStyle={{ border: '0', borderRadius: 12, boxShadow: '0 8px 30px rgba(0,0,0,.1)' }} />
                        <Area type="monotone" dataKey="price" stroke="#16a34a" strokeWidth={3} fill="url(#landingFill)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-sm text-slate-500">7 day change</span>
                    <span className="font-black text-emerald-600">+12.2% ↗</span>
                  </div>
                </div>
              </div>
            </div>

            <div id="languages" className="mt-24 rounded-[32px] bg-[#073b2b] px-6 py-10 text-center text-white sm:px-10">
              <div className="mx-auto max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-[.2em] text-emerald-300">Aapki bhasha, aapka adhikaar</p>
                <h2 className="mt-4 text-3xl font-black sm:text-4xl">Market information that speaks your language.</h2>
                <p className="mt-4 text-emerald-50/70">Switch between English, हिंदी and मराठी anytime. FarmSetu remembers your choice.</p>
                <div className="mt-6 flex justify-center gap-2">
                  <span className="rounded-xl bg-white/10 px-4 py-2 font-bold">English</span>
                  <span className="rounded-xl bg-white/10 px-4 py-2 font-bold">हिंदी</span>
                  <span className="rounded-xl bg-amber-300 px-4 py-2 font-bold text-emerald-950">मराठी</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#f8faf7] px-5 pb-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-slate-200 pt-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <p>Demo prototype · Sample data for demonstration only</p>
          <Link to="/admin/login" className="font-bold text-emerald-700">Admin portal</Link>
        </div>
      </footer>
    </div>
  );
}
