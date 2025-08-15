import api_client from './api_client';
import type { 
  Gateway, 
  CreateGatewayRequest, 
  ApiResponse 
} from '../types/api';

export class GatewayService {
  // 获取网关列表
  async get_gateways(usage?: string): Promise<ApiResponse<Gateway[]>> {
    const params = usage ? { usage } : {};
    return await api_client.get<Gateway[]>('/api/v1/gateway', { params });
  }

  // 获取特定网关
  async get_gateway(gateway_id: string): Promise<ApiResponse<Gateway>> {
    return await api_client.get<Gateway>('/api/v1/gateway/specific', {
      params: { gateway_id }
    });
  }

  // 创建网关
  async create_gateway(gateway_data: CreateGatewayRequest): Promise<ApiResponse<boolean>> {
    return await api_client.post<boolean>('/api/v1/gateway', gateway_data);
  }

  // 更新网关
  async update_gateway(gateway_data: CreateGatewayRequest): Promise<ApiResponse<boolean>> {
    return await api_client.put<boolean>('/api/v1/gateway', gateway_data);
  }

  // 删除网关
  async delete_gateway(gateway_id: string): Promise<ApiResponse<boolean>> {
    return await api_client.delete<boolean>('/api/v1/gateway', {
      params: { gateway_id }
    });
  }

  // 连接网关
  async connect_gateway(gateway_id: string): Promise<ApiResponse<boolean>> {
    return await api_client.get<boolean>('/api/v1/gateway/connection', {
      params: { gateway_id }
    });
  }

  // 断开网关连接
  async disconnect_gateway(gateway_id: string): Promise<ApiResponse<boolean>> {
    return await api_client.delete<boolean>('/api/v1/gateway/connection', {
      params: { gateway_id }
    });
  }

  // 检查网关活跃状态
  async check_gateway_active(gateway_id: string): Promise<ApiResponse<boolean>> {
    return await api_client.get<boolean>('/api/v1/gateway/active', {
      params: { gateway_id }
    });
  }

  // 模拟资金入金
  async sim_money_io(gateway_id: string, money: string): Promise<ApiResponse<any>> {
    return await api_client.get<any>('/api/v1/gateway/sim_money_io', {
      params: { gateway_id, money }
    });
  }

  // 获取配置信息
  async get_settings(channel_type?: string): Promise<ApiResponse<any>> {
    const params = channel_type ? { channel_type } : {};
    return await api_client.get<any>('/api/v1/gateway/settings', { params });
  }
}

// 创建全局网关服务实例
export const gateway_service = new GatewayService();
export default gateway_service;
