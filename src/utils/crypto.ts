import MD5 from 'crypto-js/md5';

/**
 * 对密码进行MD5加密
 * @param password 原始密码
 * @param timestamp 时间戳
 * @returns MD5加密后的字符串
 */
export const encrypt_password = (password: string, timestamp: number): string => {
    const combined = password + timestamp.toString();
    return MD5(combined).toString();
};

/**
 * 生成当前时间戳
 * @returns 毫秒级时间戳
 */
export const generate_timestamp = (): number => {
    return Date.now();
};
