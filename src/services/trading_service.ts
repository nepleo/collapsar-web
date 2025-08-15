import api_client from './api_client';
import type { 
  TradeRequest, 
  CancelOrderRequest, 
  ApiResponse 
} from '../types/api';

export class TradingService {
  // 提交订单
  async submit_order(order_data: TradeRequest): Promise<ApiResponse<any>> {
    return await api_client.post<any>('/api/v1/trade/submit', order_data);
  }

  // 取消订单
  async cancel_order(cancel_data: CancelOrderRequest): Promise<ApiResponse<any>> {
    return await api_client.post<any>('/api/v1/trade/cancel', cancel_data);
  }
}

// 创建全局交易服务实例
export const trading_service = new TradingService();
export default trading_service;
