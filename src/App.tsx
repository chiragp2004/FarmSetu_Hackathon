import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { initialNotifications } from '@/data';
import { readStorage, saveStorage } from '@/utils';
import { LanguageProvider } from '@/LanguageContext';
import type { NotificationItem, Profile } from '@/types';

import LandingPage    from '@/pages/LandingPage';
import AuthPage       from '@/pages/AuthPage';
import FarmerShell    from '@/components/FarmerShell';
import AdminLogin     from '@/pages/admin/AdminLogin';
import AdminPortal    from '@/pages/admin/AdminPortal';

export default function App() {
  const [profile, setProfile] = useState<Profile | null>(() =>
    readStorage<Profile | null>('farmsetu_profile', null),
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    readStorage('farmsetu_notifications', initialNotifications),
  );

  const unreadCount = notifications.filter((item) => !item.read).length;

  const updateProfile = (next: Profile) => {
    setProfile(next);
    saveStorage('farmsetu_profile', next);
  };

  const markNotificationsRead = () => {
    const next = notifications.map((item) => ({ ...item, read: true }));
    setNotifications(next);
    saveStorage('farmsetu_notifications', next);
  };

  return (
    <LanguageProvider profile={profile} onProfileUpdate={updateProfile}>
      <BrowserRouter>
        <Routes>
          <Route path="/"            element={<LandingPage />} />
          <Route path="/register"    element={<AuthPage mode="register" onProfileSaved={updateProfile} />} />
          <Route path="/login"       element={<AuthPage mode="login"    onProfileSaved={updateProfile} />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/*"     element={<AdminPortal />} />
          <Route
            path="/app/*"
            element={
              profile
                ? <FarmerShell
                    profile={profile}
                    unreadCount={unreadCount}
                    markNotificationsRead={markNotificationsRead}
                    onProfileSaved={updateProfile}
                  />
                : <Navigate to="/register" replace />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
