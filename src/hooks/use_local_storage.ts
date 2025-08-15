import { useState, useEffect } from 'react';

export function use_local_storage<T>(key: string, initial_value: T) {
  // 获取初始值
  const get_stored_value = (): T => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initial_value;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initial_value;
    }
  };

  const [stored_value, set_stored_value] = useState<T>(get_stored_value);

  // 设置值的函数
  const set_value = (value: T | ((val: T) => T)) => {
    try {
      // 允许值是一个函数，这样我们就有了与useState相同的API
      const value_to_store = value instanceof Function ? value(stored_value) : value;
      set_stored_value(value_to_store);
      window.localStorage.setItem(key, JSON.stringify(value_to_store));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  // 移除值的函数
  const remove_value = () => {
    try {
      set_stored_value(initial_value);
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error);
    }
  };

  // 监听其他标签页的更改
  useEffect(() => {
    const handle_storage_change = (e: StorageEvent) => {
      if (e.key === key && e.newValue !== null) {
        try {
          set_stored_value(JSON.parse(e.newValue));
        } catch (error) {
          console.error(`Error parsing localStorage value for key "${key}":`, error);
        }
      }
    };

    window.addEventListener('storage', handle_storage_change);
    return () => window.removeEventListener('storage', handle_storage_change);
  }, [key]);

  return [stored_value, set_value, remove_value] as const;
}
