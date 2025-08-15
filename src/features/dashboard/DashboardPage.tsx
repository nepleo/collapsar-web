import React from 'react';

const DashboardPage: React.FC = () => {
    return (
        <div className="space-y-6">
            {/* 页面标题 */}
            <div>
                <h1 className="text-2xl font-semibold text-gray-900">仪表板</h1>
                <p className="mt-1 text-sm text-gray-500">
                    欢迎使用 Collapsar 量化交易系统
                </p>
            </div>

            {/* 简单内容 */}
            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">系统状态</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">3</div>
                        <div className="text-sm text-gray-600">活跃网关</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">12</div>
                        <div className="text-sm text-gray-600">今日交易</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">¥1,234,567</div>
                        <div className="text-sm text-gray-600">账户余额</div>
                    </div>
                    <div className="bg-yellow-50 p-4 rounded-lg">
                        <div className="text-2xl font-bold text-yellow-600">2</div>
                        <div className="text-sm text-gray-600">待处理订单</div>
                    </div>
                </div>
            </div>

            {/* 快速操作 */}
            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg font-medium text-gray-900 mb-4">快速操作</h2>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                        <div className="text-lg font-medium text-gray-900">管理网关</div>
                        <div className="text-sm text-gray-500">配置交易网关连接</div>
                    </button>
                    <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                        <div className="text-lg font-medium text-gray-900">开始交易</div>
                        <div className="text-sm text-gray-500">提交新的交易订单</div>
                    </button>
                    <button className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left">
                        <div className="text-lg font-medium text-gray-900">查看报告</div>
                        <div className="text-sm text-gray-500">查看交易历史报告</div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
export { DashboardPage };
