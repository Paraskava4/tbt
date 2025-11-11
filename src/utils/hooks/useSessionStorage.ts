import { useState, useEffect } from 'react';

const useSessionStorage = (key: string) => {
  const [storedValue, setStoredValue] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const value = sessionStorage.getItem(key);
      setStoredValue(value);
    }
  }, [key]);

  return storedValue;
};

export default useSessionStorage;

export const deleteSessionStorageItem = (key: string) => {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(key);
  }
};


