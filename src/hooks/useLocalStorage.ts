import { useEffect, useState } from 'react';
export function useLocalStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(() => {
    try { const saved = window.localStorage.getItem(key); return saved ? JSON.parse(saved) as T : defaultValue; }
    catch { return defaultValue; }
  });
  useEffect(() => { try { window.localStorage.setItem(key, JSON.stringify(value)); } catch { /* optional local demo storage */ } }, [key, value]);
  return [value, setValue] as const;
}
