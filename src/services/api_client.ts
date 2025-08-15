import axios from 'axios';
import type { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import type { ApiResponse } from '../types/api';
import { app_config } from '../config/app';

// API客户端配置
class ApiClient {
  private client: AxiosInstance;
  private base_url: string;

  constructor() {
    // 从配置文件获取API基础URL
    this.base_url = app_config.api_base_url;
    
    this.client = axios.create({
      baseURL: this.base_url,
      timeout: app_config.request_timeout,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // 请求拦截器：自动添加认证token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // 响应拦截器：统一处理错误
    this.client.interceptors.response.use(
      (response: AxiosResponse) => {
        return response;
      },
      (error) => {
        // 处理401未授权错误
        if (error.response?.status === 401) {
          localStorage.removeItem('auth_token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // 通用GET请求
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.get<ApiResponse<T>>(url, config);
    return response.data;
  }

  // 通用POST请求
  async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.post<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  // 通用PUT请求
  async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.put<ApiResponse<T>>(url, data, config);
    return response.data;
  }

  // 通用DELETE请求
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
    const response = await this.client.delete<ApiResponse<T>>(url, config);
    return response.data;
  }

      // 设置认证token
    set_auth_token(token: string): void {
      localStorage.setItem(app_config.auth.token_key, token);
    }

    // 清除认证token
    clear_auth_token(): void {
      localStorage.removeItem(app_config.auth.token_key);
    }

    // 获取当前token
    get_auth_token(): string | null {
      return localStorage.getItem(app_config.auth.token_key);
    }
}

// 创建全局API客户端实例
export const api_client = new ApiClient();
export default api_client;
