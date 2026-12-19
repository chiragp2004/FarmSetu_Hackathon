export type Crop = { id: string; name: string; hindi: string; marathi: string; icon: string };
export type Mandi = { id: string; name: string; hindi?: string; marathi?: string; district: string; distance: number; accent: string };
export type PriceRecord = { cropId: string; mandiId: string; min: number; max: number; modal: number; trend: number };

export const crops: Crop[] = [
  { id: 'onion', name: 'Onion', hindi: 'प्याज़', marathi: 'कांदा', icon: '◉' },
  { id: 'tomato', name: 'Tomato', hindi: 'टमाटर', marathi: 'टोमॅटो', icon: '●' },
  { id: 'soybean', name: 'Soybean', hindi: 'सोयाबीन', marathi: 'सोयाबीन', icon: '✦' },
  { id: 'wheat', name: 'Wheat', hindi: 'गेहूं', marathi: 'गहू', icon: '⌁' },
  { id: 'grapes', name: 'Grapes', hindi: 'अंगूर', marathi: 'द्राक्षे', icon: '◌' },
];

export const mandis: Mandi[] = [
  { id: 'nashik', name: 'Nashik', hindi: 'नासिक', marathi: 'नाशिक', district: 'Nashik', distance: 42, accent: 'green' },
  { id: 'lasalgaon', name: 'Lasalgaon', hindi: 'लासलगाव', marathi: 'लासलगाव', district: 'Nashik', distance: 58, accent: 'blue' },
  { id: 'pune', name: 'Pune', hindi: 'पुणे', marathi: 'पुणे', district: 'Pune', distance: 176, accent: 'amber' },
  { id: 'manmad', name: 'Manmad', hindi: 'मनमाड', marathi: 'मनमाड', district: 'Nashik', distance: 86, accent: 'orange' },
];

export const prices: PriceRecord[] = [
  { cropId: 'onion', mandiId: 'nashik', min: 2100, max: 2850, modal: 2480, trend: 8.4 },
  { cropId: 'onion', mandiId: 'lasalgaon', min: 2250, max: 3020, modal: 2680, trend: 12.2 },
  { cropId: 'onion', mandiId: 'pune', min: 1950, max: 2740, modal: 2380, trend: -2.3 },
  { cropId: 'onion', mandiId: 'manmad', min: 2020, max: 2780, modal: 2410, trend: 4.1 },
  { cropId: 'tomato', mandiId: 'nashik', min: 1400, max: 2300, modal: 1860, trend: 5.6 },
  { cropId: 'tomato', mandiId: 'lasalgaon', min: 1520, max: 2400, modal: 1980, trend: 7.4 },
  { cropId: 'tomato', mandiId: 'pune', min: 1280, max: 2180, modal: 1740, trend: -1.8 },
  { cropId: 'soybean', mandiId: 'nashik', min: 4100, max: 4860, modal: 4520, trend: 2.8 },
  { cropId: 'soybean', mandiId: 'pune', min: 4250, max: 4990, modal: 4630, trend: 6.1 },
  { cropId: 'wheat', mandiId: 'nashik', min: 2360, max: 2890, modal: 2610, trend: 1.4 },
  { cropId: 'wheat', mandiId: 'pune', min: 2480, max: 2970, modal: 2760, trend: 3.6 },
  { cropId: 'grapes', mandiId: 'nashik', min: 5200, max: 7000, modal: 6150, trend: 10.1 },
  { cropId: 'grapes', mandiId: 'pune', min: 4800, max: 6600, modal: 5720, trend: -3.2 },
];

export const trends = [
  { day: '14 Dec', price: 2290 }, { day: '15 Dec', price: 2360 }, { day: '16 Dec', price: 2310 },
  { day: '17 Dec', price: 2410 }, { day: '18 Dec', price: 2520 }, { day: '19 Dec', price: 2480 },
  { day: '20 Dec', price: 2680 },
];

export const buyers = [
  { id: 1, name: 'Rajesh Trading Co.', person: 'Rajesh Patil', location: 'Lasalgaon, Nashik', phone: '+91 98231 44782', crops: ['Onion', 'Tomato'], verified: true, initials: 'RT' },
  { id: 2, name: 'Sahyadri Fresh Link', person: 'Meena Kulkarni', location: 'Nashik Road', phone: '+91 97654 21890', crops: ['Onion', 'Grapes'], verified: true, initials: 'SF' },
  { id: 3, name: 'Kisan Connect Market', person: 'Amit Jadhav', location: 'Pune APMC', phone: '+91 98900 55214', crops: ['Soybean', 'Wheat'], verified: false, initials: 'KC' },
];

export const weather = [
  { day: 'Today', date: '20 Dec', temp: 28, low: 16, rain: 10, icon: 'sun' },
  { day: 'Sat', date: '21 Dec', temp: 27, low: 15, rain: 8, icon: 'sun' },
  { day: 'Sun', date: '22 Dec', temp: 26, low: 15, rain: 18, icon: 'cloud' },
  { day: 'Mon', date: '23 Dec', temp: 25, low: 14, rain: 32, icon: 'cloud-rain' },
  { day: 'Tue', date: '24 Dec', temp: 27, low: 15, rain: 12, icon: 'sun' },
];

export const initialAlerts = [
  { id: 1, cropId: 'onion', mandiId: 'lasalgaon', target: 2800, condition: 'above', enabled: true, status: 'Watching' },
  { id: 2, cropId: 'tomato', mandiId: 'nashik', target: 2000, condition: 'above', enabled: false, status: 'Triggered' },
];

export const initialNotifications = [
  { id: 1, title: 'Onion price is rising', body: 'Lasalgaon modal price moved up 12.2% this week.', time: '2 hours ago', read: false, type: 'price' },
  { id: 2, title: 'New market update', body: 'Today’s demo market prices are ready to explore.', time: 'Yesterday', read: false, type: 'market' },
  { id: 3, title: 'Welcome to FarmSetu', body: 'Compare mandis and estimate your return before you sell.', time: '2 days ago', read: true, type: 'welcome' },
];

export const adminSeed = {
  farmers: [
    { id: 1, name: 'Suresh Bhosale', phone: '+91 98765 43210', village: 'Yeola', district: 'Nashik', status: 'Active' },
    { id: 2, name: 'Kavita Shinde', phone: '+91 97654 10298', village: 'Sinnar', district: 'Nashik', status: 'Active' },
    { id: 3, name: 'Prakash More', phone: '+91 98901 76543', village: 'Baramati', district: 'Pune', status: 'Inactive' },
  ],
  crops: crops.map((crop, index) => ({ id: index + 1, name: crop.name, category: 'Field crop', status: 'Active' })),
  mandis: mandis.map((mandi, index) => ({ id: index + 1, name: mandi.name, district: mandi.district, state: 'Maharashtra', status: 'Active' })),
};

export function getPrice(cropId: string, mandiId: string) {
  return prices.find((price) => price.cropId === cropId && price.mandiId === mandiId) ?? prices[0];
}

export function getCrop(cropId: string) {
  return crops.find((crop) => crop.id === cropId) ?? crops[0];
}

export function getMandi(mandiId: string) {
  return mandis.find((mandi) => mandi.id === mandiId) ?? mandis[0];
}

export function getCropName(cropId: string, language: 'English' | 'हिंदी' | 'मराठी'): string {
  const crop = getCrop(cropId);
  if (language === 'हिंदी') return crop.hindi;
  if (language === 'मराठी') return crop.marathi;
  return crop.name;
}

export function getMandiName(mandiId: string, language: 'English' | 'हिंदी' | 'मराठी'): string {
  const mandi = getMandi(mandiId);
  if (language === 'हिंदी') return mandi.hindi || mandi.name;
  if (language === 'मराठी') return mandi.marathi || mandi.name;
  return mandi.name;
}

export function getMandiDistrict(mandiId: string, language: 'English' | 'हिंदी' | 'मराठी'): string {
  const mandi = getMandi(mandiId);
  // Add translations for district names
  const districtTranslations: Record<string, Record<string, string>> = {
    'Nashik': { 'English': 'Nashik', 'हिंदी': 'नासिक', 'मराठी': 'नाशिक' },
    'Pune': { 'English': 'Pune', 'हिंदी': 'पुणे', 'मराठी': 'पुणे' },
  };
  return districtTranslations[mandi.district]?.[language] ?? mandi.district;
}
