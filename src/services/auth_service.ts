import api_client from './api_client';
import type { LoginRequest, LoginResponse, ApiResponse } from '../types/api';

export class AuthService {
  // 用户登录
  async login(credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    const response = await api_client.post<LoginResponse>('/api/v1/auth/login', credentials);
    
    if (response.status === 200 && response.data) {
      // 登录成功后保存token
      api_client.set_auth_token(response.data);
    }
    
    return response;
  }

  // 用户登出
  async logout(): Promise<void> {
    try {
      await api_client.get('/lodestar/auth/logout');
    } finally {
      // 无论请求是否成功，都清除本地token
      api_client.clear_auth_token();
    }
  }

  // 测试认证状态
  async test_auth(): Promise<ApiResponse<boolean>> {
    return await api_client.get<boolean>('/api/v1/auth/test');
  }

  // 健康检查
  async health_check(): Promise<ApiResponse<string>> {
    return await api_client.get<string>('/api/v1/auth/health');
  }

  // 检查是否已登录
  is_logged_in(): boolean {
    return !!api_client.get_auth_token();
  }

  // 获取当前token
  get_current_token(): string | null {
    return api_client.get_auth_token();
  }
}

// 创建全局认证服务实例
export const auth_service = new AuthService();
export default auth_service;
