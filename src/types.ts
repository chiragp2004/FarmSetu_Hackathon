import type { Leaf } from 'lucide-react';
import type { initialAlerts, initialNotifications } from '@/data';

export type Profile = {
  name: string;
  phone: string;
  village: string;
  district: string;
  state: string;
  language: 'English' | 'हिंदी' | 'मराठी';
  crops: string[];
};

export type Alert = typeof initialAlerts[number];
export type NotificationItem = typeof initialNotifications[number];
export type IconComponent = typeof Leaf;
