import { useState } from 'react';
import { NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3, Bell, Calculator, ChevronDown, IndianRupee, LineChart as LineChartIcon,
  LogOut, Menu, Mic, MoreHorizontal, X,
} from 'lucide-react';
import { MapPin } from 'lucide-react';
import { Logo } from '@/components/ui';
import { readStorage, saveStorage, getDistrictName } from '@/utils';
import { useLanguage } from '@/LanguageContext';
import { t } from '@/i18n';
import type { Profile, NotificationItem } from '@/types';
import { initialNotifications } from '@/data';

import Dashboard from '@/pages/Dashboard';
import MarketPrices from '@/pages/MarketPrices';
import Compare from '@/pages/Compare';
import CalculatorPage from '@/pages/CalculatorPage';
import VoicePage from '@/pages/VoicePage';
import MoreTools from '@/pages/MoreTools';
import AlertsPage from '@/pages/AlertsPage';
import BuyersPage from '@/pages/BuyersPage';
import WeatherPage from '@/pages/WeatherPage';
import NotificationsPage from '@/pages/NotificationsPage';
import ProfilePage from '@/pages/ProfilePage';

export const getNavItems = (lang: 'English' | 'हिंदी' | 'मराठी') => [
  { to: '/app/dashboard', label: t('home', lang), icon: BarChart3 },
  { to: '/app/prices', label: t('mandiPrices', lang), icon: IndianRupee },
  { to: '/app/compare', label: t('compare', lang), icon: LineChartIcon },
  { to: '/app/calculator', label: t('munafaCalc', lang), icon: Calculator },
  { to: '/app/voice', label: t('voiceHelp', lang), icon: Mic },
];

export default function FarmerShell({
  profile,
  unreadCount,
  markNotificationsRead,
  onProfileSaved,
}: {
  profile: Profile;
  unreadCount: number;
  markNotificationsRead: () => void;
  onProfileSaved: (profile: Profile) => void;
}) {
  const { language } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const navItems = getNavItems(language);
  const current = navItems.find((item) => location.pathname.startsWith(item.to))?.label ?? 'FarmSetu';

  return (
    <div className="min-h-screen bg-[#f8faf7] text-slate-900">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform border-r border-slate-100 bg-white p-5 transition-transform lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between">
          <Logo />
          <button className="lg:hidden" onClick={() => setMobileOpen(false)}><X size={20} /></button>
        </div>
        <div className="mt-10 rounded-2xl bg-emerald-50 p-3">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-emerald-600 text-sm font-black text-white">
              {profile.name.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-black">{profile.name}</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-emerald-700">
                <MapPin size={11} /> {getDistrictName(profile.district, language)}
              </p>
            </div>
          </div>
        </div>
        <nav className="mt-8 space-y-1">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition ${
                  isActive ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'text-slate-500 hover:bg-emerald-50 hover:text-emerald-700'
                }`
              }
            >
              <Icon size={18} />{label}
            </NavLink>
          ))}
          <div className="my-5 border-t border-slate-100" />
          <NavLink
            to="/app/more"
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition ${
                isActive ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:bg-slate-50'
              }`
            }
          >
            <MoreHorizontal size={18} />{t('moreTools', language)}
          </NavLink>
        </nav>
        <div className="absolute bottom-5 left-5 right-5">
          <button
            onClick={() => navigate('/')}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-slate-400 hover:bg-slate-50 hover:text-slate-700"
          >
            <LogOut size={18} />{t('exitDemo', language)}
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-100 bg-[#f8faf7]/90 px-5 backdrop-blur lg:px-10">
          <div className="flex items-center gap-3">
            <button className="rounded-xl bg-white p-2 lg:hidden" onClick={() => setMobileOpen(true)}>
              <Menu size={20} />
            </button>
            <div>
              <p className="hidden text-xs font-bold uppercase tracking-widest text-slate-400 sm:block">Farmer workspace</p>
              <h1 className="text-xl font-black">{current}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => { markNotificationsRead(); navigate('/app/notifications'); }}
              className="relative grid h-10 w-10 place-items-center rounded-xl bg-white text-slate-500 shadow-sm transition hover:text-emerald-600"
            >
              <Bell size={19} />
              {unreadCount > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />}
            </button>
            <button
              onClick={() => navigate('/app/profile')}
              className="hidden items-center gap-2 rounded-xl bg-white py-1.5 pl-1.5 pr-3 shadow-sm sm:flex"
            >
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-amber-100 text-xs font-black text-amber-700">
                {profile.name.slice(0, 1)}
              </span>
              <span className="text-xs font-bold text-slate-600">{profile.name.split(' ')[0]}</span>
              <ChevronDown size={14} className="text-slate-400" />
            </button>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-5 py-8 lg:px-10">
          <Routes>
            <Route path="dashboard" element={<Dashboard profile={profile} />} />
            <Route path="prices" element={<MarketPrices />} />
            <Route path="compare" element={<Compare />} />
            <Route path="calculator" element={<CalculatorPage />} />
            <Route path="voice" element={<VoicePage initialLanguage={profile.language} />} />
            <Route path="more" element={<MoreTools />} />
            <Route path="alerts" element={<AlertsPage />} />
            <Route path="buyers" element={<BuyersPage />} />
            <Route path="weather" element={<WeatherPage />} />
            <Route
              path="notifications"
              element={
                <NotificationsPage
                  notifications={readStorage<NotificationItem[]>('farmsetu_notifications', initialNotifications)}
                  onRead={markNotificationsRead}
                />
              }
            />
            <Route path="profile" element={<ProfilePage profile={profile} onProfileSaved={onProfileSaved} />} />
            <Route path="*" element={<Navigate to="dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
