import React from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { auth_service } from '../services/auth_service';

// 直接导入组件（暂时不使用懒加载来排除问题）
import { LoginPage } from '../features/auth/LoginPage';
import { DashboardPage } from '../features/dashboard/DashboardPage';
import { AppLayout } from '../components/layout/AppLayout';

// 受保护的路由组件
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    if (!auth_service.is_logged_in()) {
        return <Navigate to="/login" replace />;
    }
    return <>{children}</>;
};

// 公共路由组件（已登录用户重定向到仪表板）
const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    if (auth_service.is_logged_in()) {
        return <Navigate to="/dashboard" replace />;
    }
    return <>{children}</>;
};

export const router = createBrowserRouter([
    {
        path: '/',
        element: (
            <ProtectedRoute>
                <AppLayout />
            </ProtectedRoute>
        ),
        children: [
            {
                index: true,
                element: <Navigate to="/dashboard" replace />,
            },
            {
                path: 'dashboard',
                element: <DashboardPage />,
            },
        ],
    },
    {
        path: '/login',
        element: (
            <PublicRoute>
                <LoginPage />
            </PublicRoute>
        ),
    },
]);
