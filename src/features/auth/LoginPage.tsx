import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserIcon, LockClosedIcon, EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline';
import { auth_service } from '../../services/auth_service';
import { encrypt_password, generate_timestamp } from '../../utils/crypto';
import type { LoginRequest } from '../../types/api';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const [form_data, set_form_data] = useState<LoginRequest>({
        username: '',
        password: '',
        timestamp: Date.now(),
    });
    const [loading, set_loading] = useState(false);
    const [error, set_error] = useState('');
    const [show_password, set_show_password] = useState(false);

    const handle_input_change = (field: keyof LoginRequest, value: string | number) => {
        set_form_data(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const handle_submit = async (e: React.FormEvent) => {
        e.preventDefault();
        set_loading(true);
        set_error('');

        try {
            // 生成时间戳并加密密码
            const timestamp = generate_timestamp();
            const encrypted_password = encrypt_password(form_data.password, timestamp);

            const login_data = {
                username: form_data.username,
                password: encrypted_password,
                timestamp: timestamp,
            };

            const response = await auth_service.login(login_data);

            if (response.status === 200) {
                navigate('/dashboard');
            } else {
                set_error(response.message || '登录失败');
            }
        } catch (err: any) {
            set_error(err.response?.data?.message || '登录失败，请检查网络连接');
        } finally {
            set_loading(false);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-black">
            {/* 背景渐变 */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-black"></div>

            {/* 浮动装饰 */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

            {/* 登录表单 */}
            <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    {/* Logo和标题 */}
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-20 h-20 mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full shadow-2xl">
                            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                                <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full animate-pulse"></div>
                            </div>
                        </div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
                            Collapsar
                        </h1>
                        <p className="text-gray-400 text-lg">量化交易系统</p>
                        <p className="text-gray-500 text-sm mt-2">进入黑洞，探索无限可能</p>
                    </div>

                    {/* 登录卡片 */}
                    <div className="bg-black/20 backdrop-blur-xl border border-gray-800 rounded-2xl p-8 shadow-2xl">
                        <div className="mb-6">
                            <h2 className="text-2xl font-semibold text-white mb-2">欢迎回来</h2>
                            <p className="text-gray-400">请登录您的账户</p>
                        </div>

                        <form onSubmit={handle_submit} className="space-y-6">
                            {/* 用户名输入 */}
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <UserIcon className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    value={form_data.username}
                                    onChange={(e) => handle_input_change('username', e.target.value)}
                                    placeholder="用户名"
                                    className="w-full pl-12 pr-4 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    required
                                />
                            </div>

                            {/* 密码输入 */}
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <LockClosedIcon className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type={show_password ? 'text' : 'password'}
                                    value={form_data.password}
                                    onChange={(e) => handle_input_change('password', e.target.value)}
                                    placeholder="密码"
                                    className="w-full pl-12 pr-12 py-3 bg-gray-900/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => set_show_password(!show_password)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-300 transition-colors"
                                >
                                    {show_password ? (
                                        <EyeSlashIcon className="h-5 w-5" />
                                    ) : (
                                        <EyeIcon className="h-5 w-5" />
                                    )}
                                </button>
                            </div>

                            {/* 错误提示 */}
                            {error && (
                                <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                                    <p className="text-red-400 text-sm">{error}</p>
                                </div>
                            )}

                            {/* 登录按钮 */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-black transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                            >
                                <span className="relative z-10 flex items-center justify-center">
                                    {loading && (
                                        <svg
                                            className="animate-spin -ml-1 mr-3 h-5 w-5"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            />
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                            />
                                        </svg>
                                    )}
                                    {loading ? '登录中...' : '进入系统'}
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                            </button>
                        </form>

                        {/* 底部信息 */}
                        <div className="mt-6 text-center">
                            <p className="text-gray-500 text-sm">
                                安全连接 · 数据加密 · 实时监控
                            </p>
                        </div>
                    </div>

                    {/* 装饰元素 */}
                    <div className="mt-8 text-center">
                        <div className="flex justify-center space-x-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                            <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
export { LoginPage };
