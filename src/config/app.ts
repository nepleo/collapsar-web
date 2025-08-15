// 应用配置
export const app_config = {
    // API基础URL
    api_base_url: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
    
    // 应用标题
    app_title: import.meta.env.VITE_APP_TITLE || 'Collapsar量化交易系统',
    
    // 请求超时时间（毫秒）
    request_timeout: 10000,
    
    // 认证相关
    auth: {
        token_key: 'auth_token',
        refresh_token_key: 'refresh_token',
    },
    
    // 功能开关
    features: {
        enable_websocket: true,
        enable_real_time_data: true,
        enable_auto_refresh: true,
    },
};
