import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button } from '../../components/ui';
import {
    PlusIcon,
    PlayIcon,
    StopIcon,
    TrashIcon,
    PencilIcon
} from '@heroicons/react/24/outline';
import { gateway_service } from '../../services/gateway_service';
import type { Gateway } from '../../types/api';

export const GatewayPage: React.FC = () => {
    const [gateways, set_gateways] = useState<Gateway[]>([]);
    const [loading, set_loading] = useState(true);
    const [error, set_error] = useState('');

    useEffect(() => {
        load_gateways();
    }, []);

    const load_gateways = async () => {
        try {
            set_loading(true);
            const response = await gateway_service.get_gateways();
            if (response.status === 200) {
                set_gateways(response.data || []);
            } else {
                set_error('加载网关列表失败');
            }
        } catch (err: any) {
            set_error(err.message || '加载网关列表失败');
        } finally {
            set_loading(false);
        }
    };

    const handle_connect = async (gateway_id: string) => {
        try {
            const response = await gateway_service.connect_gateway(gateway_id);
            if (response.status === 200) {
                // 重新加载网关列表以更新状态
                await load_gateways();
            }
        } catch (err: any) {
            console.error('连接网关失败:', err);
        }
    };

    const handle_disconnect = async (gateway_id: string) => {
        try {
            const response = await gateway_service.disconnect_gateway(gateway_id);
            if (response.status === 200) {
                // 重新加载网关列表以更新状态
                await load_gateways();
            }
        } catch (err: any) {
            console.error('断开网关失败:', err);
        }
    };

    const get_connection_status_color = (status: string) => {
        switch (status) {
            case 'CONNECTED':
                return 'text-success-600 bg-success-100';
            case 'DISCONNECTED':
                return 'text-gray-600 bg-gray-100';
            case 'CONNECTING':
                return 'text-warning-600 bg-warning-100';
            default:
                return 'text-gray-600 bg-gray-100';
        }
    };

    const get_connection_status_text = (status: string) => {
        switch (status) {
            case 'CONNECTED':
                return '已连接';
            case 'DISCONNECTED':
                return '已断开';
            case 'CONNECTING':
                return '连接中';
            default:
                return '未知';
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-gray-500">加载中...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* 页面标题 */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">网关管理</h1>
                    <p className="mt-1 text-sm text-gray-500">
                        管理您的交易网关连接
                    </p>
                </div>
                <Button>
                    <PlusIcon className="h-4 w-4 mr-2" />
                    添加网关
                </Button>
            </div>

            {/* 错误提示 */}
            {error && (
                <div className="bg-danger-50 border border-danger-200 rounded-md p-4">
                    <div className="text-danger-800">{error}</div>
                </div>
            )}

            {/* 网关列表 */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {gateways.map((gateway) => (
                    <Card key={gateway.gateway_id}>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="text-lg">{gateway.gateway_id}</CardTitle>
                                    <p className="text-sm text-gray-500 mt-1">{gateway.description}</p>
                                </div>
                                <div className="flex space-x-2">
                                    <button className="p-1 text-gray-400 hover:text-gray-600">
                                        <PencilIcon className="h-4 w-4" />
                                    </button>
                                    <button className="p-1 text-gray-400 hover:text-danger-600">
                                        <TrashIcon className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {/* 网关信息 */}
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <span className="text-gray-500">通道类型:</span>
                                        <span className="ml-2 font-medium">{gateway.channel_type}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-500">用途:</span>
                                        <span className="ml-2 font-medium">{gateway.gateway_usage}</span>
                                    </div>
                                    <div>
                                        <span className="text-gray-500">自动连接:</span>
                                        <span className="ml-2 font-medium">
                                            {gateway.auto_connect ? '是' : '否'}
                                        </span>
                                    </div>
                                    <div>
                                        <span className="text-gray-500">订阅合约:</span>
                                        <span className="ml-2 font-medium">
                                            {gateway.subscribed_contracts.length} 个
                                        </span>
                                    </div>
                                </div>

                                {/* 连接状态 */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                        <span className="text-sm text-gray-500">状态:</span>
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${get_connection_status_color(gateway.connection_state)}`}>
                                            {get_connection_status_text(gateway.connection_state)}
                                        </span>
                                    </div>

                                    {/* 操作按钮 */}
                                    <div className="flex space-x-2">
                                        {gateway.connection_state === 'CONNECTED' ? (
                                            <Button
                                                variant="danger"
                                                size="sm"
                                                onClick={() => handle_disconnect(gateway.gateway_id)}
                                            >
                                                <StopIcon className="h-4 w-4 mr-1" />
                                                断开
                                            </Button>
                                        ) : (
                                            <Button
                                                variant="primary"
                                                size="sm"
                                                onClick={() => handle_connect(gateway.gateway_id)}
                                            >
                                                <PlayIcon className="h-4 w-4 mr-1" />
                                                连接
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* 空状态 */}
            {gateways.length === 0 && !loading && (
                <Card>
                    <CardContent className="text-center py-12">
                        <div className="text-gray-400 mb-4">
                            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">暂无网关</h3>
                        <p className="text-gray-500 mb-4">您还没有配置任何网关</p>
                        <Button>
                            <PlusIcon className="h-4 w-4 mr-2" />
                            添加第一个网关
                        </Button>
                    </CardContent>
                </Card>
            )}
        </div>
    );
};
