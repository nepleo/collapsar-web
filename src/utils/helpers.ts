// 格式化数字为货币格式
export const format_currency = (amount: number, currency = 'CNY'): string => {
  return new Intl.NumberFormat('zh-CN', {
    style: 'currency',
    currency,
  }).format(amount);
};

// 格式化日期时间
export const format_datetime = (date: Date | string): string => {
  const d = new Date(date);
  return d.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
};

// 格式化相对时间
export const format_relative_time = (date: Date | string): string => {
  const now = new Date();
  const target = new Date(date);
  const diff_in_seconds = Math.floor((now.getTime() - target.getTime()) / 1000);

  if (diff_in_seconds < 60) {
    return '刚刚';
  } else if (diff_in_seconds < 3600) {
    return `${Math.floor(diff_in_seconds / 60)}分钟前`;
  } else if (diff_in_seconds < 86400) {
    return `${Math.floor(diff_in_seconds / 3600)}小时前`;
  } else {
    return `${Math.floor(diff_in_seconds / 86400)}天前`;
  }
};

// 生成随机ID
export const generate_id = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

// 防抖函数
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// 节流函数
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let in_throttle: boolean;
  return (...args: Parameters<T>) => {
    if (!in_throttle) {
      func(...args);
      in_throttle = true;
      setTimeout(() => (in_throttle = false), limit);
    }
  };
};

// 验证邮箱格式
export const is_valid_email = (email: string): boolean => {
  const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return email_regex.test(email);
};

// 验证手机号格式
export const is_valid_phone = (phone: string): boolean => {
  const phone_regex = /^1[3-9]\d{9}$/;
  return phone_regex.test(phone);
};

// 深拷贝对象
export const deep_clone = <T>(obj: T): T => {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  if (obj instanceof Date) {
    return new Date(obj.getTime()) as unknown as T;
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deep_clone(item)) as unknown as T;
  }
  
  if (typeof obj === 'object') {
    const cloned_obj = {} as T;
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned_obj[key] = deep_clone(obj[key]);
      }
    }
    return cloned_obj;
  }
  
  return obj;
};
