import { Bell, TrendingUp } from 'lucide-react';
import { useLanguage } from '@/LanguageContext';
import { t } from '@/i18n';
import { Card, PageIntro } from '@/components/ui';
import type { NotificationItem } from '@/types';

export default function NotificationsPage({
  notifications,
  onRead,
}: {
  notifications: NotificationItem[];
  onRead: () => void;
}) {
  const { language } = useLanguage();
  return (
    <>
      <PageIntro
        eyebrow={t('stayInLoop', language)}
        title={t('notifications', language)}
        text={t('notifDesc', language)}
        action={
          <button onClick={onRead} className="rounded-xl bg-white px-4 py-3 text-xs font-black text-slate-600 shadow-sm hover:text-emerald-700">
            {t('markAllRead', language)}
          </button>
        }
      />
      <Card className="divide-y divide-slate-100 overflow-hidden">
        {notifications.map((item) => (
          <div key={item.id} className={`flex gap-4 p-5 ${!item.read ? 'bg-emerald-50/40' : ''}`}>
            <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${item.type === 'price' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
              {item.type === 'price' ? <TrendingUp size={18} /> : <Bell size={18} />}
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-black">{item.title}</h3>
                <span className="text-xs text-slate-400">{item.time}</span>
              </div>
              <p className="mt-1 text-sm leading-6 text-slate-500">{item.body}</p>
            </div>
            {!item.read && <span className="mt-2 h-2 w-2 rounded-full bg-emerald-600" />}
          </div>
        ))}
      </Card>
    </>
  );
}
