export function readStorage<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null') ?? fallback;
  } catch {
    return fallback;
  }
}

export function saveStorage<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export const money = (value: number) =>
  `₹${Math.round(value).toLocaleString('en-IN')}`;

export function getDistrictName(district: string, language: 'English' | 'हिंदी' | 'मराठी'): string {
  const districtTranslations: Record<string, Record<string, string>> = {
    'Nashik': { 'English': 'Nashik', 'हिंदी': 'नासिक', 'मराठी': 'नाशिक' },
    'Pune': { 'English': 'Pune', 'हिंदी': 'पुणे', 'मराठी': 'पुणे' },
    'Ahmednagar': { 'English': 'Ahmednagar', 'हिंदी': 'अहमदनगर', 'मराठी': 'अहमदनगर' },
  };
  return districtTranslations[district]?.[language] ?? district;
}
