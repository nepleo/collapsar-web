import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button, Input } from '../../components/ui';
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/outline';
import { trading_service } from '../../services/trading_service';
import type { TradeRequest } from '../../types/api';

export const TradingPage: React.FC = () => {
    const [order_form, set_order_form] = useState<TradeRequest>({
        contract_id: '',
        price: '',
        stop_price: '',
        gateway_id: '',
        volume: 1,
        price_type: 'LAST_PRICE',
        trade_operation: 'BK',
    });
    const [loading, set_loading] = useState(false);
    const [error, set_error] = useState('');
    const [success, set_success] = useState('');

    const handle_input_change = (field: keyof TradeRequest, value: string | number) => {
        set_order_form(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const handle_submit_order = async (e: React.FormEvent) => {
        e.preventDefault();
        set_loading(true);
        set_error('');
        set_success('');

        try {
            const response = await trading_service.submit_order(order_form);
            if (response.status === 200) {
                set_success('订单提交成功');
                // 重置表单
                set_order_form({
                    contract_id: '',
                    price: '',
                    stop_price: '',
                    gateway_id: '',
                    volume: 1,
                    price_type: 'LAST_PRICE',
                    trade_operation: 'BK',
                });
            } else {
                set_error(response.message || '订单提交失败');
            }
        } catch (err: any) {
            set_error(err.message || '订单提交失败');
        } finally {
            set_loading(false);
        }
    };

    const trade_operations = [
        { value: 'BK', label: '买入开仓', icon: ArrowUpIcon, color: 'text-success-600' },
        { value: 'SK', label: '卖出开仓', icon: ArrowDownIcon, color: 'text-danger-600' },
        { value: 'BP', label: '买入平仓', icon: ArrowUpIcon, color: 'text-warning-600' },
        { value: 'SP', label: '卖出平仓', icon: ArrowDownIcon, color: 'text-warning-600' },
    ];

    const price_types = [
        { value: 'LAST_PRICE', label: '最新价' },
        { value: 'LIMIT_PRICE', label: '限价' },
        { value: 'MARKET_PRICE', label: '市价' },
    ];

    return (
        <div className="space-y-6">
            {/* 页面标题 */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">交易</h1>
                <p className="mt-1 text-sm text-gray-500">
                    提交和管理您的交易订单
                </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* 下单表单 */}
                <Card>
                    <CardHeader>
                        <CardTitle>下单</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handle_submit_order} className="space-y-4">
                            {/* 合约选择 */}
                            <Input
                                label="合约代码"
                                value={order_form.contract_id}
                                onChange={(e) => handle_input_change('contract_id', e.target.value)}
                                placeholder="例如: sim0001@CMC@SPOT@SIM"
                                required
                            />

                            {/* 网关选择 */}
                            <Input
                                label="网关ID"
                                value={order_form.gateway_id}
                                onChange={(e) => handle_input_change('gateway_id', e.target.value)}
                                placeholder="例如: SIM_TRADE"
                                required
                            />

                            {/* 交易方向 */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    交易方向
                                </label>
                                <div className="grid grid-cols-2 gap-2">
                                    {trade_operations.map((op) => (
                                        <button
                                            key={op.value}
                                            type="button"
                                            onClick={() => handle_input_change('trade_operation', op.value)}
                                            className={`p-3 border rounded-lg text-left transition-colors ${order_form.trade_operation === op.value
                                                ? 'border-primary-500 bg-primary-50'
                                                : 'border-gray-300 hover:border-gray-400'
                                                }`}
                                        >
                                            <div className="flex items-center">
                                                <op.icon className={`h-5 w-5 mr-2 ${op.color}`} />
                                                <span className="text-sm font-medium">{op.label}</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* 价格类型 */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    价格类型
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {price_types.map((type) => (
                                        <button
                                            key={type.value}
                                            type="button"
                                            onClick={() => handle_input_change('price_type', type.value)}
                                            className={`p-2 border rounded-lg text-sm transition-colors ${order_form.price_type === type.value
                                                ? 'border-primary-500 bg-primary-50 text-primary-700'
                                                : 'border-gray-300 hover:border-gray-400'
                                                }`}
                                        >
                                            {type.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* 价格和数量 */}
                            <div className="grid grid-cols-2 gap-4">
                                <Input
                                    label="价格"
                                    type="number"
                                    step="0.01"
                                    value={order_form.price}
                                    onChange={(e) => handle_input_change('price', e.target.value)}
                                    placeholder="0.00"
                                />
                                <Input
                                    label="数量"
                                    type="number"
                                    value={order_form.volume}
                                    onChange={(e) => handle_input_change('volume', parseInt(e.target.value) || 0)}
                                    placeholder="1"
                                    min="1"
                                />
                            </div>

                            {/* 止损价格 */}
                            <Input
                                label="止损价格 (可选)"
                                type="number"
                                step="0.01"
                                value={order_form.stop_price}
                                onChange={(e) => handle_input_change('stop_price', e.target.value)}
                                placeholder="0.00"
                            />

                            {/* 错误和成功提示 */}
                            {error && (
                                <div className="text-danger-600 text-sm bg-danger-50 border border-danger-200 rounded-md p-3">
                                    {error}
                                </div>
                            )}

                            {success && (
                                <div className="text-success-600 text-sm bg-success-50 border border-success-200 rounded-md p-3">
                                    {success}
                                </div>
                            )}

                            {/* 提交按钮 */}
                            <Button
                                type="submit"
                                loading={loading}
                                disabled={loading}
                                className="w-full"
                            >
                                提交订单
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* 订单信息 */}
                <Card>
                    <CardHeader>
                        <CardTitle>订单信息</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="text-sm text-gray-500">
                                这里将显示您的订单历史记录和当前持仓信息
                            </div>

                            {/* 模拟订单信息 */}
                            <div className="border border-gray-200 rounded-lg p-4">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-sm font-medium text-gray-900">订单 #12345</span>
                                    <span className="text-xs text-success-600 bg-success-100 px-2 py-1 rounded-full">
                                        已成交
                                    </span>
                                </div>
                                <div className="text-xs text-gray-500 space-y-1">
                                    <div>合约: sim0001@CMC@SPOT@SIM</div>
                                    <div>方向: 买入开仓</div>
                                    <div>价格: 3500.50</div>
                                    <div>数量: 20</div>
                                    <div>时间: 2024-01-15 14:30:25</div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
