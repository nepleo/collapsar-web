import api_client from './api_client';
import type { Contract, ApiResponse } from '../types/api';

export class ContractService {
  // 查询通道合约
  async get_contracts(channel_type: string, query?: string): Promise<ApiResponse<Contract[]>> {
    const params: Record<string, string> = { channel_type };
    if (query) {
      params.query = query;
    }
    return await api_client.get<Contract[]>('/api/v1/contracts', { params });
  }

  // 查询订阅合约
  async get_subscribed_contracts(gateway_id?: string, query?: string): Promise<ApiResponse<Contract[]>> {
    const params: Record<string, string> = {};
    if (gateway_id) {
      params.gateway_id = gateway_id;
    }
    if (query) {
      params.query = query;
    }
    return await api_client.get<Contract[]>('/api/v1/contracts/subscribed', { params });
  }
}

// 创建全局合约服务实例
export const contract_service = new ContractService();
export default contract_service;
