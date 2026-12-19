import { createContext, useContext, useEffect, useState } from 'react';
import type { Lang } from '@/i18n';
import type { Profile } from '@/types';

type LanguageContextType = {
  language: Lang;
  setLanguage: (lang: Lang) => void;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({
  children,
  profile,
  onProfileUpdate,
}: {
  children: React.ReactNode;
  profile: Profile | null;
  onProfileUpdate: (profile: Profile) => void;
}) {
  const [language, setLanguageState] = useState<Lang>(
    (profile?.language as Lang) ?? 'English'
  );

  useEffect(() => {
    if (profile?.language) {
      setLanguageState(profile.language as Lang);
    }
  }, [profile?.language]);

  const setLanguage = (lang: Lang) => {
    setLanguageState(lang);
    if (profile) {
      onProfileUpdate({ ...profile, language: lang });
    }
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
