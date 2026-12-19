import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity, AlertTriangle, ArrowRight, BarChart3, Bell, Edit3, IndianRupee, LogOut,
  MapPin, Phone, Plus, Search, ShieldCheck, Users, Wheat,
} from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { adminSeed, buyers, getCrop, getMandi, initialAlerts, prices } from '@/data';
import { money, readStorage, saveStorage } from '@/utils';
import { Card, Logo, MetricCard, PageIntro, Pill } from '@/components/ui';
import type { IconComponent } from '@/types';

const adminNav = [
  { key: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { key: 'farmers',   label: 'Farmers',   icon: Users },
  { key: 'crops',     label: 'Crops',     icon: Wheat },
  { key: 'mandis',    label: 'Mandis',    icon: MapPin },
  { key: 'prices',    label: 'Prices',    icon: IndianRupee },
  { key: 'buyers',    label: 'Buyers',    icon: Users },
  { key: 'ivr',       label: 'IVR calls', icon: Phone },
  { key: 'alerts',    label: 'Alerts',    icon: Bell },
  { key: 'analytics', label: 'Analytics', icon: Activity },
];

/* ── Health row ── */
function Health({ label, value, good }: { label: string; value: string; good?: boolean }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
      <span className="text-sm font-semibold text-slate-600">{label}</span>
      <span className={`text-xs font-black ${good ? 'text-emerald-600' : 'text-amber-600'}`}>
        <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-current" />{value}
      </span>
    </div>
  );
}

/* ── Admin dashboard ── */
function AdminDashboard({ onNavigate }: { onNavigate: (key: string) => void }) {
  const stats = [
    { label: 'Farmers',      value: '1,248', icon: Users,       tone: 'green', change: '+8.4%' },
    { label: 'Active crops', value: '24',    icon: Wheat,       tone: 'amber', change: '+2' },
    { label: 'Markets',      value: '38',    icon: MapPin,      tone: 'blue',  change: 'All healthy' },
    { label: 'IVR calls',    value: '386',   icon: Phone,       tone: 'slate', change: '+14.2%' },
  ];
  return (
    <>
      <PageIntro
        eyebrow="Good morning, admin"
        title="Platform overview"
        text="A quick pulse on the FarmSetu demo system and the farmers using it."
        action={<Pill tone="green"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> All systems normal</Pill>}
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, tone, change }) => (
          <MetricCard key={label} icon={Icon} label={label} value={value} detail={change} tone={tone as 'green' | 'amber' | 'blue'} />
        ))}
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1.3fr_.7fr]">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-black">Usage this month</h3>
              <p className="mt-1 text-xs text-slate-400">Farmer activity · demo analytics</p>
            </div>
            <Pill tone="blue">Last 30 days</Pill>
          </div>
          <div className="mt-7 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[{ day: '1 Dec', users: 18 }, { day: '6 Dec', users: 30 }, { day: '11 Dec', users: 26 }, { day: '16 Dec', users: 44 }, { day: '20 Dec', users: 52 }]}>
                <defs>
                  <linearGradient id="adminFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0284c7" stopOpacity={0.22} />
                    <stop offset="100%" stopColor="#0284c7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#eef2f0" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="users" stroke="#0284c7" strokeWidth={3} fill="url(#adminFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-black">Data health</h3>
          <div className="mt-5 space-y-4">
            <Health label="Market prices" value="Updated 2h ago" good />
            <Health label="Weather sample" value="Available" good />
            <Health label="Buyer records" value="3 sample records" good />
            <Health label="IVR simulator" value="Ready" good />
          </div>
          <button onClick={() => onNavigate('prices')} className="mt-6 text-xs font-black text-emerald-700">
            Review price records <ArrowRight className="ml-1 inline" size={13} />
          </button>
        </Card>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <button onClick={() => onNavigate('farmers')} className="rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm hover:border-emerald-200">
          <Users className="text-emerald-600" size={19} /><p className="mt-3 text-sm font-black">Manage farmers</p><p className="mt-1 text-xs text-slate-400">View and update accounts</p>
        </button>
        <button onClick={() => onNavigate('prices')} className="rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm hover:border-emerald-200">
          <IndianRupee className="text-amber-600" size={19} /><p className="mt-3 text-sm font-black">Review prices</p><p className="mt-1 text-xs text-slate-400">Flag sample records</p>
        </button>
        <button onClick={() => onNavigate('analytics')} className="rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-sm hover:border-emerald-200">
          <Activity className="text-sky-600" size={19} /><p className="mt-3 text-sm font-black">Open analytics</p><p className="mt-1 text-xs text-slate-400">See usage breakdown</p>
        </button>
      </div>
    </>
  );
}

/* ── Admin prices ── */
function AdminPrices() {
  const [flagged, setFlagged] = useState<string[]>([]);
  const toggle = (key: string) =>
    setFlagged((prev) => prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]);

  return (
    <>
      <PageIntro
        eyebrow="Data quality"
        title="Price management"
        text="Review demo market records, source details and flags before they are shown to farmers."
        action={<Pill tone="amber"><AlertTriangle size={13} /> {flagged.length} flagged</Pill>}
      />
      <Card className="overflow-hidden">
        <div className="hidden grid-cols-[1.1fr_1fr_1fr_1fr_.6fr] gap-4 bg-slate-50 px-5 py-3 text-[10px] font-black uppercase tracking-wider text-slate-400 sm:grid">
          <span>Crop / mandi</span><span>Min</span><span>Modal</span><span>Source</span><span>Review</span>
        </div>
        <div className="divide-y divide-slate-100">
          {prices.slice(0, 8).map((record) => {
            const key = `${record.cropId}-${record.mandiId}`;
            return (
              <div key={key} className="grid gap-2 px-5 py-4 sm:grid-cols-[1.1fr_1fr_1fr_1fr_.6fr] sm:items-center sm:gap-4">
                <div>
                  <p className="font-black">{getCrop(record.cropId).name} · {getMandi(record.mandiId).name}</p>
                  <p className="mt-1 text-xs text-slate-400">Market date 20 Dec 2026</p>
                </div>
                <span className="text-sm font-bold">{money(record.min)}</span>
                <span className="font-black text-emerald-700">{money(record.modal)}</span>
                <span><Pill tone="slate">Sample dataset</Pill></span>
                <button
                  onClick={() => toggle(key)}
                  className={`w-fit rounded-lg px-2 py-1 text-[11px] font-black ${flagged.includes(key) ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'}`}
                >
                  {flagged.includes(key) ? 'Flagged' : 'Review'}
                </button>
              </div>
            );
          })}
        </div>
      </Card>
    </>
  );
}

/* ── Admin activity (buyers / ivr / alerts) ── */
function AdminActivity({ type }: { type: string }) {
  const config = {
    buyers: {
      title: 'Buyer management',
      icon: Users as IconComponent,
      items: buyers.map((b) => ({ title: b.name, detail: `${b.location} · ${b.crops.join(', ')}`, status: b.verified ? 'Verified' : 'Pending' })),
    },
    ivr: {
      title: 'IVR call monitoring',
      icon: Phone as IconComponent,
      items: [
        { title: '+91 98765 43210', detail: 'Marathi · Onion · Nashik', status: 'Completed' },
        { title: '+91 97654 10298', detail: 'Hindi · Tomato · Pune', status: 'Completed' },
        { title: '+91 98901 76543', detail: 'English · Prices · Nashik', status: 'In progress' },
      ],
    },
    alerts: {
      title: 'Alert management',
      icon: Bell as IconComponent,
      items: initialAlerts.map((alert) => ({
        title: `${getCrop(alert.cropId).name} at ${getMandi(alert.mandiId).name}`,
        detail: `Target ${money(alert.target)} · Delivery simulation`,
        status: alert.status,
      })),
    },
  }[type as 'buyers' | 'ivr' | 'alerts'];

  const Icon = config.icon;
  return (
    <>
      <PageIntro
        eyebrow="Operations"
        title={config.title}
        text="Monitor the latest sample records and simulated delivery activity."
        action={<Pill tone="green"><Icon size={13} /> Live demo feed</Pill>}
      />
      <Card className="overflow-hidden divide-y divide-slate-100">
        {config.items.map((item) => (
          <div key={item.title} className="flex items-center gap-4 p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-slate-100 text-slate-500"><Icon size={18} /></span>
            <div className="flex-1">
              <p className="font-black">{item.title}</p>
              <p className="mt-1 text-sm text-slate-500">{item.detail}</p>
            </div>
            <Pill tone={item.status === 'Pending' ? 'amber' : 'green'}>{item.status}</Pill>
            <button className="rounded-xl p-2 text-slate-300 hover:bg-slate-50 hover:text-slate-600"><Edit3 size={16} /></button>
          </div>
        ))}
      </Card>
    </>
  );
}

/* ── Analytics ── */
function Analytics() {
  return (
    <>
      <PageIntro
        eyebrow="Understand usage"
        title="Analytics"
        text="Simple sample insights for a hackathon demo — focused on what farmers use most."
        action={<Pill tone="blue"><BarChart3 size={13} /> Demo analytics</Pill>}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard icon={Wheat}  label="Most explored crop"    value="Onion"      detail="42% of price views"    tone="green" />
        <MetricCard icon={MapPin} label="Most compared mandi"   value="Lasalgaon"  detail="1,084 comparisons"     tone="amber" />
        <MetricCard icon={Phone}  label="Top IVR language"      value="Marathi"    detail="58% of demo calls"     tone="blue" />
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <Card className="p-5">
          <h3 className="font-black">Crop popularity</h3>
          <div className="mt-6 space-y-4">
            {([['Onion', 82], ['Tomato', 58], ['Soybean', 44], ['Wheat', 29]] as [string, number][]).map(([name, value]) => (
              <div key={name}>
                <div className="flex justify-between text-xs font-bold"><span>{name}</span><span className="text-slate-400">{value}%</span></div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <h3 className="font-black">Farmer registrations</h3>
          <div className="mt-6 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={[{ day: 'Mon', value: 12 }, { day: 'Tue', value: 19 }, { day: 'Wed', value: 15 }, { day: 'Thu', value: 28 }, { day: 'Fri', value: 34 }, { day: 'Sat', value: 42 }]}>
                <CartesianGrid vertical={false} stroke="#eef2f0" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
                <YAxis hide />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#16a34a" strokeWidth={3} fill="#dcfce7" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </>
  );
}

/* ── Main portal shell ── */
export default function AdminPortal() {
  const navigate = useNavigate();
  const location = useLocation();
  const [section, setSection] = useState(location.pathname.split('/')[2] || 'dashboard');
  const [farmers, setFarmers] = useState(() => readStorage('farmsetu_admin_farmers', adminSeed.farmers));
  const [cropsAdmin, setCropsAdmin] = useState(() => readStorage('farmsetu_admin_crops', adminSeed.crops));
  const [mandisAdmin, setMandisAdmin] = useState(() => readStorage('farmsetu_admin_mandis', adminSeed.mandis));
  const [query, setQuery] = useState('');

  useEffect(() => {
    const seg = location.pathname.split('/')[2];
    if (seg) setSection(seg);
  }, [location.pathname]);

  const go = (key: string) => { setSection(key); navigate(`/admin/${key}`); };
  const logout = () => { localStorage.removeItem('farmsetu_admin'); navigate('/admin/login'); };

  const rows = section === 'farmers' ? farmers : section === 'crops' ? cropsAdmin : mandisAdmin;
  const filtered = rows.filter((row) => Object.values(row).join(' ').toLowerCase().includes(query.toLowerCase()));

  const toggleStatus = (id: number) => {
    if (section === 'farmers') {
      const next = farmers.map((r) => r.id === id ? { ...r, status: r.status === 'Active' ? 'Inactive' : 'Active' } : r);
      setFarmers(next); saveStorage('farmsetu_admin_farmers', next);
    } else if (section === 'crops') {
      const next = cropsAdmin.map((r) => r.id === id ? { ...r, status: r.status === 'Active' ? 'Inactive' : 'Active' } : r);
      setCropsAdmin(next); saveStorage('farmsetu_admin_crops', next);
    } else {
      const next = mandisAdmin.map((r) => r.id === id ? { ...r, status: r.status === 'Active' ? 'Inactive' : 'Active' } : r);
      setMandisAdmin(next); saveStorage('farmsetu_admin_mandis', next);
    }
  };

  const addRow = () => {
    if (section === 'crops') {
      const name = window.prompt('Crop name');
      if (name) { const next = [...cropsAdmin, { id: Date.now(), name, category: 'Field crop', status: 'Active' }]; setCropsAdmin(next); saveStorage('farmsetu_admin_crops', next); }
    } else if (section === 'mandis') {
      const name = window.prompt('Mandi name');
      if (name) { const next = [...mandisAdmin, { id: Date.now(), name, district: 'Nashik', state: 'Maharashtra', status: 'Active' }]; setMandisAdmin(next); saveStorage('farmsetu_admin_mandis', next); }
    }
  };

  return (
    <div className="min-h-screen bg-[#f8faf7] text-slate-900">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-100 bg-white p-5 lg:block">
        <Logo />
        <div className="mt-10 rounded-2xl bg-slate-900 p-4 text-white">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500"><ShieldCheck size={18} /></span>
            <div><p className="text-sm font-black">Admin workspace</p><p className="mt-0.5 text-[10px] text-slate-400">Demo access</p></div>
          </div>
        </div>
        <nav className="mt-7 space-y-1">
          {adminNav.map(({ key, label, icon: Icon }) => (
            <button key={key} onClick={() => go(key)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold ${section === key ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'text-slate-500 hover:bg-emerald-50 hover:text-emerald-700'}`}>
              <Icon size={17} />{label}
            </button>
          ))}
        </nav>
        <button onClick={logout} className="absolute bottom-5 left-5 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-slate-400 hover:text-rose-500">
          <LogOut size={17} />Sign out
        </button>
      </aside>

      <div className="lg:pl-64">
        {/* Header */}
        <header className="flex h-[76px] items-center justify-between border-b border-slate-100 bg-white px-5 lg:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">FarmSetu admin</p>
            <h1 className="mt-1 text-xl font-black">{adminNav.find((item) => item.key === section)?.label ?? 'Dashboard'}</h1>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/app/dashboard" className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-black text-slate-600">Farmer view</Link>
            <button onClick={logout} className="grid h-9 w-9 place-items-center rounded-xl bg-rose-50 text-rose-500 lg:hidden"><LogOut size={16} /></button>
          </div>
        </header>

        {/* Mobile nav */}
        <div className="border-b border-slate-100 bg-white px-5 py-3 lg:hidden">
          <div className="flex gap-2 overflow-x-auto">
            {adminNav.map(({ key, label }) => (
              <button key={key} onClick={() => go(key)} className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold ${section === key ? 'bg-emerald-600 text-white' : 'bg-slate-50 text-slate-500'}`}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <main className="mx-auto max-w-7xl px-5 py-8 lg:px-10">
          {section === 'dashboard' ? <AdminDashboard onNavigate={go} /> :
           section === 'analytics' ? <Analytics /> :
           section === 'prices'    ? <AdminPrices /> :
           section === 'buyers' || section === 'ivr' || section === 'alerts' ? <AdminActivity type={section} /> : (
            <>
              <PageIntro
                eyebrow="Local management"
                title={`${adminNav.find((item) => item.key === section)?.label ?? 'Records'} management`}
                text="Edit and review sample records stored in this browser for the prototype."
                action={
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input className="w-48 pl-9" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search records" />
                    </div>
                    {(section === 'crops' || section === 'mandis') && (
                      <button onClick={addRow} className="rounded-xl bg-emerald-600 px-3 py-2 text-xs font-black text-white">
                        <Plus className="mr-1 inline" size={14} /> Add
                      </button>
                    )}
                  </div>
                }
              />
              <Card className="overflow-hidden">
                <div className="hidden grid-cols-[1fr_1fr_1fr_.6fr] gap-4 bg-slate-50 px-5 py-3 text-[10px] font-black uppercase tracking-wider text-slate-400 sm:grid">
                  <span>Record</span><span>Details</span><span>Location / category</span><span>Status</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {filtered.map((row) => (
                    <div key={row.id} className="grid gap-3 px-5 py-4 sm:grid-cols-[1fr_1fr_1fr_.6fr] sm:items-center sm:gap-4">
                      <div className="font-black">
                        {'name' in row ? row.name : ''}
                        {'phone' in row && <span className="mt-1 block text-xs font-normal text-slate-400">{(row as { phone: string }).phone}</span>}
                      </div>
                      <div className="text-sm text-slate-500">
                        {'village' in row ? (row as { village: string }).village : 'category' in row ? (row as { category: string }).category : 'state' in row ? (row as { state: string }).state : ''}
                      </div>
                      <div className="text-sm text-slate-500">{'district' in row ? (row as { district: string }).district : ''}</div>
                      <button onClick={() => toggleStatus(row.id)} className="w-fit">
                        <Pill tone={row.status === 'Active' ? 'green' : 'slate'}>{row.status}</Pill>
                      </button>
                    </div>
                  ))}
                </div>
              </Card>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
