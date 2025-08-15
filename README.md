# Collapsar 量化交易系统前端

这是一个基于 React + TypeScript + Vite 构建的量化交易系统前端应用，用于管理交易网关、执行交易操作和监控系统状态。

## 技术栈

- **框架**: React 19 + TypeScript
- **构建工具**: Vite
- **路由**: React Router DOM
- **状态管理**: TanStack Query (React Query)
- **样式**: Tailwind CSS
- **UI组件**: Headless UI + Heroicons
- **HTTP客户端**: Axios
- **代码规范**: ESLint + TypeScript

## 项目结构

```
src/
├── components/          # 可复用组件
│   ├── ui/             # 基础UI组件 (Button, Input, Card等)
│   ├── layout/         # 布局组件
│   └── charts/         # 图表组件
├── features/           # 功能模块
│   ├── auth/           # 认证相关
│   ├── dashboard/      # 仪表板
│   ├── gateway/        # 网关管理
│   └── trading/        # 交易功能
├── services/           # API服务层
│   ├── api_client.ts   # HTTP客户端
│   ├── auth_service.ts # 认证服务
│   ├── gateway_service.ts # 网关服务
│   ├── trading_service.ts # 交易服务
│   └── contract_service.ts # 合约服务
├── types/              # TypeScript类型定义
│   └── api.ts          # API相关类型
├── lib/                # 工具库
│   └── router.tsx      # 路由配置
├── hooks/              # 自定义React Hooks
├── utils/              # 工具函数
└── store/              # 状态管理 (预留)
```

## 开发规范

### 命名规范
- 所有变量、函数、组件使用 `snake_case` 命名
- 组件文件使用 `PascalCase` 命名
- 类型定义使用 `PascalCase` 命名

### 代码组织
- 按功能模块组织代码
- 使用 TypeScript 严格模式
- 组件采用函数式编程风格
- 使用 React Hooks 管理状态

## 快速开始

### 环境要求
- Node.js 18+
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 开发环境
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览构建结果
```bash
npm run preview
```

## 环境配置

创建 `.env.local` 文件配置环境变量：

```env
# API配置
VITE_API_BASE_URL=http://localhost:8080

# 应用配置
VITE_APP_TITLE=Collapsar量化交易系统
```

## 功能特性

### 1. 用户认证
- 登录/登出功能
- JWT Token 管理
- 路由保护

### 2. 网关管理
- 网关列表展示
- 连接/断开网关
- 网关状态监控
- 网关配置管理

### 3. 交易功能
- 订单提交
- 订单管理
- 交易历史
- 实时价格显示

### 4. 仪表板
- 系统概览
- 关键指标展示
- 最近活动
- 快速操作

## API 集成

项目已集成以下API服务：

- **认证服务** (`auth_service.ts`): 处理用户登录、登出、认证状态检查
- **网关服务** (`gateway_service.ts`): 管理交易网关的CRUD操作
- **交易服务** (`trading_service.ts`): 处理订单提交和取消
- **合约服务** (`contract_service.ts`): 查询合约信息

## 部署

### 构建客户端应用
```bash
npm run build
```

构建完成后，`dist` 目录包含可部署的静态文件。

### 打包为桌面应用
可以使用 Electron 或 Tauri 将 Web 应用打包为桌面客户端：

```bash
# 使用 Electron (需要额外配置)
npm install electron electron-builder --save-dev

# 使用 Tauri (推荐)
npm install @tauri-apps/cli --save-dev
```

## 开发指南

### 添加新页面
1. 在 `src/features/` 下创建新的功能模块
2. 在 `src/lib/router.tsx` 中添加路由配置
3. 在 `src/components/layout/AppLayout.tsx` 中添加导航项

### 添加新组件
1. 在 `src/components/ui/` 下创建基础UI组件
2. 在 `src/components/ui/index.ts` 中导出组件
3. 使用 TypeScript 定义组件接口

### 添加新API服务
1. 在 `src/services/` 下创建服务文件
2. 在 `src/types/api.ts` 中定义相关类型
3. 使用 `api_client` 进行HTTP请求

## 故障排除

### 常见问题

1. **TypeScript 编译错误**
   - 检查类型定义是否正确
   - 确保所有导入的类型都正确声明

2. **API 请求失败**
   - 检查后端服务是否运行
   - 验证 API 地址配置
   - 检查网络连接

3. **样式不生效**
   - 确保 Tailwind CSS 配置正确
   - 检查 PostCSS 配置

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 许可证

MIT License
