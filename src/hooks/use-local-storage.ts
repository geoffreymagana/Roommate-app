
"use client";
import { useState, useEffect, useCallback, useMemo } from "react";

function getStorageValue<T>(key: string, defaultValue: T): T {
  // getting stored value
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        return JSON.parse(saved) as T;
      } catch (e) {
        console.error("Failed to parse JSON from localStorage", e);
        return defaultValue;
      }
    }
  }
  return defaultValue;
}

export function useLocalStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState(() => getStorageValue(key, defaultValue));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  
  const handleStorageChange = useCallback(
    (event: StorageEvent) => {
      if (event.key === key) {
        const saved = localStorage.getItem(key);
        if (saved) {
          try {
            setValue(JSON.parse(saved));
          } catch (e) {
            console.error("Failed to parse JSON from localStorage on storage event", e);
          }
        } else {
           setValue(defaultValue)
        }
      }
    },
    [key, defaultValue]
  );

  useEffect(() => {
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [handleStorageChange]);


  return [value, setValue] as const;
};

    
