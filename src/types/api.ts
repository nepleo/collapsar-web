// API响应基础类型
export interface ApiResponse<T = any> {
  status: number;
  message: string | null;
  data: T;
}

// 认证相关类型
export interface LoginRequest {
  username: string;
  password: string;
  timestamp: number;
}

// LoginResponse实际上就是JWT token字符串
export type LoginResponse = string;

// 网关相关类型
export interface GatewaySettings {
  user_id?: string;
  password?: string;
  broker_id?: string;
  td_host?: string;
  md_host?: string;
  auth_code?: string;
  app_id?: string;
  simulation_rate?: number;
  init_balance?: number;
}

export interface SubscribedContract {
  name: string;
  unified_symbol: string;
  value: string;
  precision: number;
  channel_type: string;
}

export interface Gateway {
  gateway_id: string;
  description: string;
  auto_connect: boolean;
  channel_type: string;
  gateway_usage: string;
  connection_state: string;
  setting: GatewaySettings;
  subscribed_contracts: SubscribedContract[];
  binded_mkt_gateway_id?: string | null;
}

export interface CreateGatewayRequest {
  gateway_id: string;
  description: string;
  auto_connect: boolean;
  channel_type: string;
  gateway_usage: string;
  connection_state: string;
  setting: GatewaySettings;
  subscribed_contracts: SubscribedContract[];
}

// 交易相关类型
export interface TradeRequest {
  contract_id: string;
  price: string;
  stop_price?: string;
  gateway_id: string;
  volume: number;
  price_type: string;
  trade_operation: string;
}

export interface CancelOrderRequest {
  origin_order_id: string;
  gateway_id: string;
}

// 合约相关类型
export interface Contract {
  name: string;
  unified_symbol: string;
  value: string;
  precision: number;
  channel_type: string;
}
