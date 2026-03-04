# React低代码平台开发文档

## 项目概述

这是一个基于Turborepo的Monorepo架构的React低代码平台，包含可视化编辑器应用和运行时渲染应用。

### 核心特性
- 🎨 可视化拖拽式页面构建
- ⚡ 基于Vite的快速开发体验
- 🏗️ 模块化的组件架构
- 📦 支持动态数据绑定和API集成
- 🎯 TypeScript类型安全
- 🎨 Ant Design UI组件库
- 🔧 可扩展的插件系统

## 项目结构

```
new-web-lowcode/
├── apps/                    # 应用目录
│   ├── editor/             # 低代码编辑器应用 (端口: 8181)
│   └── main/               # 低代码运行时应用 (端口: 8123)
├── packages/               # 共享包目录
│   ├── component-core/     # 核心组件库和工具
│   ├── component-ui/       # UI组件库
│   ├── editor-component/   # 编辑器专用组件
│   ├── component-tool/     # 工具函数
│   ├── component-setting/  # 组件设置
│   ├── component-store/    # 状态管理
│   ├── component-api/      # API组件
│   ├── a-core-transform/   # 核心转换工具
│   └── tsconfig/           # TypeScript配置
├── json.json              # 页面配置数据
├── package.json           # 根包配置
├── turbo.json            # Turborepo配置
└── README.md             # 项目说明
```

## 开发环境设置

### 前置要求
- Node.js 18+
- Yarn 1.22.19+
- Git

### 安装依赖
```bash
# 安装根依赖
yarn install

# 或者使用pnpm（如果配置了）
pnpm install
```

### 启动开发服务器
```bash
# 启动所有应用（编辑器 + 运行时）
yarn dev

# 单独启动编辑器应用
cd apps/editor && yarn dev

# 单独启动运行时应用
cd apps/main && yarn dev
```

### 构建项目
```bash
# 构建所有应用和包
yarn build

# 构建特定应用
cd apps/editor && yarn build
```

### 代码质量检查
```bash
# 代码格式化
yarn format

# 代码检查
yarn lint
```

## 应用说明

### 1. 编辑器应用 (apps/editor)
**端口**: 8181
**访问地址**: http://localhost:8181

#### 功能
- 左侧面板：组件库
- 中间区域：画布（拖拽编辑）
- 右侧面板：组件属性配置

#### 技术栈
- React 18 + TypeScript
- Vite 4.3.9
- Craft.js (低代码引擎)
- Ant Design 5
- React Router 6

### 2. 运行时应用 (apps/main)
**端口**: 8123
**访问地址**: http://localhost:8123

#### 功能
- 渲染低代码配置生成的页面
- 动态数据绑定
- API数据获取
- 主题切换

## 包说明

### 核心包 (@brushes/component-core)
**位置**: `packages/component-core`

#### 主要功能
- 上下文管理 (`ModuleRootProvider`, `useModuleContext`)
- 组件注册系统
- 基础工具函数
- 状态管理集成

#### 关键API
```typescript
// 使用根上下文
import { useModuleRootContext } from "@brushes/component-core";
const { rootStore, setModuleRootStore } = useModuleRootContext();

// 使用模块上下文
import { useModuleContext } from "@brushes/component-core";
const { moduleStore, setModuleStore } = useModuleContext();

// 组件注册工具
import { combine } from "@brushes/component-core";
```

### UI组件包 (@brushes/lowcode-component-ui)
**位置**: `packages/component-ui`

#### 组件分类
1. **基础组件** (`src/basic/`)
   - Text: 文本显示组件
   - Button: 按钮组件
   - Image: 图片组件
   - Container: 容器组件
   - Divider: 分割线组件
   - ApiComponent: API数据组件

2. **业务组件** (`src/operate/`)
   - 保存操作组件
   - 购买操作组件
   - 退出登录组件

3. **布局组件**
   - CardLRComponent: 左右卡片布局
   - NavigatorComponent: 导航组件

#### 组件开发规范
```typescript
// 组件模板
import { HOCCodeWrapComponent } from '@brushes/core-transform';
import { useModuleContext } from "@brushes/component-core";

export const MyComponentJsx: React.FC<MyComponentProps> = (props) => {
  // 组件逻辑
  const data = useModuleContext(s => s.moduleStore._data);

  return (
    <div>{/* 组件UI */}</div>
  );
};

// 使用HOC包装组件
export const MyComponent = HOCCodeWrapComponent(MyComponentJsx);
```

### 工具包 (@brushes/component-tool)
**位置**: `packages/tool`

#### 工具函数
- 数据格式化
- 导航工具
- 价格处理
- 工具类组件

### 编辑器组件包 (@brushes/editor-component)
**位置**: `packages/editor-component`

#### 功能
- 编辑器专用组件包装
- 画布容器组件
- 编辑器工具组件

## 开发指南

### 1. 创建新组件

#### 步骤1: 在component-ui中创建组件
```bash
cd packages/component-ui/src/basic
mkdir my-new-component
cd my-new-component
```

#### 步骤2: 创建组件文件
```typescript
// index.tsx
import { HOCCodeWrapComponent } from '@brushes/core-transform';
import { useModuleContext } from "@brushes/component-core";

export interface MyNewComponentProps {
  title?: string;
  count?: number;
  // 其他属性
}

export const MyNewComponentJsx: React.FC<MyNewComponentProps> = ({
  title = "默认标题",
  count = 0,
  ...rest
}) => {
  const data = useModuleContext(s => s.moduleStore._data);

  return (
    <div style={{ padding: '16px', border: '1px solid #ddd' }}>
      <h3>{title}</h3>
      <p>计数: {count}</p>
      <p>数据: {JSON.stringify(data)}</p>
    </div>
  );
};

export const MyNewComponent = HOCCodeWrapComponent(MyNewComponentJsx);
```

#### 步骤3: 导出组件
```typescript
// 在packages/component-ui/src/components/index.ts中添加
export { MyNewComponent } from '../basic/my-new-component';
```

#### 步骤4: 在编辑器中注册组件
```typescript
// 在编辑器应用的组件注册文件中添加
import { MyNewComponent } from "@brushes/lowcode-component-ui";

const components = [
  {
    name: "MyNewComponent",
    Component: MyNewComponent,
    setting: {
      // 组件配置
    }
  }
];
```

### 2. 配置组件属性面板

#### 创建组件设置
```typescript
// 在component-setting包中创建设置
export const myNewComponentSetting = [
  {
    label: "标题",
    name: "title",
    type: "input",
    defaultValue: "默认标题"
  },
  {
    label: "计数",
    name: "count",
    type: "number",
    defaultValue: 0
  }
];
```

### 3. 数据绑定

#### 从Store获取数据
```typescript
// 从模块store获取数据
const moduleData = useModuleContext(s => s.moduleStore._data);

// 从根store获取数据
const rootData = useModuleRootContext(s => s.rootStore._userInfo);

// 动态数据绑定（在组件props中）
const MyComponent = ({ code, storeKey = "_skuInfo" }) => {
  const data = useModuleContext(s => s.moduleStore[storeKey]);
  const value = data?.[code] || "默认值";

  return <div>{value}</div>;
};
```

### 4. API集成

#### 使用ApiComponent
```json
{
  "type": { "resolvedName": "ApiComponent" },
  "props": {
    "api": "web/api/endpoint.json",
    "componentType": "list",
    "pageSize": 10,
    "params": [
      { "key": "param1", "value": "value1" }
    ]
  }
}
```

#### 自定义API调用
```typescript
import { get, post } from "@brushes/optimize";

// GET请求
const data = await get('web/api/endpoint.json', { params });

// POST请求
const result = await post('web/api/endpoint.json', { data });
```

## 状态管理

### 状态结构
```typescript
interface RootStore {
  _userInfo: UserInfo;      // 用户信息
  _themeColor: ThemeConfig; // 主题配置
  _webConfig: WebConfig;    // 网站配置
}

interface ModuleStore {
  _skuInfo: SkuInfo;        // 商品信息
  _pageData: PageData;      // 页面数据
  // 其他模块数据
}
```

### 状态更新
```typescript
// 更新根store
const setModuleRootStore = useModuleRootContext(s => s.setModuleRootStore);
setModuleRootStore({
  _userInfo: { name: "新用户" }
});

// 更新模块store
const setModuleStore = useModuleContext(s => s.setModuleStore);
setModuleStore({
  _skuInfo: { price: 100 }
});
```

## 主题系统

### 主题配置
```typescript
import { ThemeProvider } from 'antd-style';

const theme = {
  token: {
    colorPrimary: '#1677ff', // 主色
    colorLink: '#1677ff',    // 链接色
    colorBgTextHover: '#f5f5f5' // 背景悬停色
  }
};

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>
```

### 动态主题
```typescript
// 从store获取主题配置
const { colorPrimary, colorBgTextHover } = useModuleRootContext(
  s => s.rootStore._themeColor
) || {};

// 应用到ThemeProvider
<ThemeProvider
  theme={{
    token: {
      colorPrimary: colorPrimary || '#1677ff',
      colorLink: colorPrimary || '#1677ff',
      colorBgTextHover
    }
  }}
>
  <App />
</ThemeProvider>
```

## 路由系统

### 编辑器路由
```typescript
// apps/editor/src/pages/index.tsx
const EditorMode = () => {
  return (
    <div className={'wrap'}>
      <div className={'left'}><Left/></div>      {/* 左侧面板 */}
      <div className={'container'}><ContainerMonitor/></div> {/* 画布 */}
      <div className={'right'}><Right/></div>    {/* 右侧面板 */}
    </div>
  );
};
```

### 运行时路由
```typescript
// apps/main/src/views/index.tsx
import { Routes, Route } from "react-router-dom";

const Root = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/user" element={<UserCenter />} />
      <Route path="/car" element={<ShoppingCart />} />
    </Routes>
  );
};
```

## 配置系统

### 页面配置格式
```json
{
  "componentId": {
    "type": { "resolvedName": "ComponentType" },
    "isCanvas": true,
    "props": {
      "width": "100%",
      "height": "auto",
      "text": "默认文本",
      "api": "web/api/endpoint.json"
    },
    "displayName": "组件显示名称",
    "nodes": ["childComponentId1", "childComponentId2"],
    "linkedNodes": {
      "slotName": "slotComponentId"
    },
    "parent": "parentComponentId",
    "hidden": false
  }
}
```

### 配置字段说明
- `type`: 组件类型
- `isCanvas`: 是否为容器（可包含子组件）
- `props`: 组件属性
- `nodes`: 子组件ID数组
- `linkedNodes`: 插槽组件映射
- `parent`: 父组件ID
- `hidden`: 是否隐藏

## 开发工作流

### 1. 功能开发流程
```mermaid
graph TD
    A[需求分析] --> B[组件设计]
    B --> C[在component-ui中开发组件]
    C --> D[在component-setting中配置属性]
    D --> E[在编辑器中注册组件]
    E --> F[测试组件功能]
    F --> G[文档更新]
```

### 2. 问题排查流程
1. 检查控制台错误
2. 验证组件是否正确注册
3. 检查数据绑定是否正确
4. 验证API接口是否正常
5. 检查状态管理是否正确更新

## 测试指南

### 组件测试
```typescript
// 示例：测试Text组件
import { render, screen } from '@testing-library/react';
import { Text } from '@brushes/lowcode-component-ui';

describe('Text Component', () => {
  test('显示默认文本', () => {
    render(<Text text="测试文本" />);
    expect(screen.getByText('测试文本')).toBeInTheDocument();
  });

  test('支持数据绑定', () => {
    // 模拟store数据
    const mockStore = { _skuInfo: { name: '商品名称' } };
    render(
      <StoreProvider value={mockStore}>
        <Text code="name" storeKey="_skuInfo" />
      </StoreProvider>
    );
    expect(screen.getByText('商品名称')).toBeInTheDocument();
  });
});
```

### E2E测试
```typescript
// 使用Cypress或Playwright进行端到端测试
describe('低代码编辑器', () => {
  it('可以拖拽组件到画布', () => {
    cy.visit('http://localhost:8181');
    cy.get('[data-cy="component-text"]').drag('[data-cy="canvas"]');
    cy.get('[data-cy="canvas"]').should('contain', '文本组件');
  });
});
```

## 部署指南

### 开发环境
```bash
# 1. 安装依赖
yarn install

# 2. 构建项目
yarn build

# 3. 启动服务
# 编辑器应用运行在 8181 端口
# 运行时应用运行在 8123 端口
```

### 生产环境
```bash
# 1. 设置环境变量
export NODE_ENV=production

# 2. 安装生产依赖
yarn install --production

# 3. 构建项目
yarn build

# 4. 使用PM2或Docker部署
pm2 start ecosystem.config.js
```

### Docker部署
```dockerfile
# Dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
RUN yarn build

FROM nginx:alpine
COPY --from=builder /app/apps/main/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 常见问题

### Q1: 组件在编辑器中不显示
**可能原因**:
1. 组件未正确注册
2. 组件导出路径错误
3. 编辑器未重新加载组件列表

**解决方案**:
1. 检查组件是否在`component-ui/src/components/index.ts`中导出
2. 验证编辑器中的组件注册代码
3. 重启开发服务器

### Q2: 数据绑定不生效
**可能原因**:
1. store中不存在对应的数据键
2. 组件props配置错误
3. 数据更新未触发重新渲染

**解决方案**:
1. 检查store数据结构
2. 验证组件props中的`code`和`storeKey`配置
3. 使用React DevTools检查组件props

### Q3: API请求失败
**可能原因**:
1. API路径错误
2. 跨域问题
3. 请求参数格式错误

**解决方案**:
1. 检查API路径配置
2. 配置CORS或代理
3. 使用浏览器开发者工具检查网络请求

### Q4: 样式不生效
**可能原因**:
1. 样式类名冲突
2. CSS模块未正确导入
3. 样式优先级问题

**解决方案**:
1. 使用唯一的类名
2. 检查样式文件导入
3. 使用CSS-in-JS或styled-components

## 性能优化

### 1. 代码分割
```typescript
// 动态导入组件
const LazyComponent = React.lazy(() => import('./HeavyComponent'));

// 使用Suspense包装
<Suspense fallback={<Loading />}>
  <LazyComponent />
</Suspense>
```

### 2. 组件优化
```typescript
// 使用React.memo避免不必要的重渲染
const MemoizedComponent = React.memo(MyComponent);

// 使用useMemo和useCallback
const memoizedValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
const memoizedCallback = useCallback(() => doSomething(a, b), [a, b]);
```

### 3. 图片优化
```typescript
// 使用懒加载
<ImageComponent lazy={true} />

// 使用WebP格式
<ImageComponent format="webp" />
```

## 贡献指南

### 代码规范
1. 使用TypeScript编写代码
2. 遵循ESLint规则
3. 使用Prettier格式化代码
4. 编写清晰的注释

### 提交规范
```bash
# 提交信息格式
git commit -m "feat: 添加新组件"
git commit -m "fix: 修复数据绑定问题"
git commit -m "docs: 更新开发文档"
```

### 分支管理
- `main`: 主分支，生产环境代码
- `develop`: 开发分支
- `feature/*`: 功能分支
- `fix/*`: 修复分支
- `release/*`: 发布分支

## 相关资源

### 文档链接
- [React官方文档](https://react.dev/)
- [TypeScript手册](https://www.typescriptlang.org/docs/)
- [Ant Design文档](https://ant.design/)
- [Craft.js文档](https://craft.js.org/)
- [Vite文档](https://vitejs.dev/)

### 工具链接
- [Turborepo](https://turbo.build/repo)
- [Zustand](https://zustand-demo.pmnd.rs/)
- [React Router](https://reactrouter.com/)
- [Day.js](https://day.js.org/)

## 更新日志

### v1.0.0 (2024-03-04)
- 初始版本发布
- 支持基础组件拖拽
- 支持JSON配置渲染
- 支持动态数据绑定
- 支持主题配置

---

**注意**: 本文档会随着项目发展持续更新。如有问题或建议，请提交Issue或Pull Request。