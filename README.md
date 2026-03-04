# React低代码平台

一个基于React的可视化低代码开发平台，支持通过拖拽方式快速构建企业级Web应用。

## 特性

- 🎨 **可视化编辑**: 拖拽式组件布局，实时预览
- ⚡ **高性能**: 基于Vite构建，支持代码分割和懒加载
- 🏗️ **模块化架构**: Monorepo结构，清晰的包分离
- 📦 **丰富组件库**: 内置Ant Design组件，支持自定义组件
- 🔗 **数据绑定**: 支持Store数据绑定和API数据集成
- 🎯 **类型安全**: 全面使用TypeScript
- 🎨 **主题系统**: 支持动态主题切换
- 🔧 **可扩展**: 插件化架构，易于扩展

## 项目结构

```
new-web-lowcode/
├── apps/                    # 应用目录
│   ├── editor/             # 低代码编辑器 (端口: 8181)
│   └── main/               # 低代码运行时 (端口: 8123)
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
├── json.json              # 页面配置示例
└── docs/                  # 文档目录
    ├── DEVELOPMENT.md      # 开发文档
    ├── COMPONENT_GUIDE.md  # 组件开发指南
    ├── API_DOCUMENTATION.md # API文档
    ├── QUICK_START.md      # 快速入门
    └── ARCHITECTURE.md     # 架构设计
```

## 快速开始

### 环境要求
- Node.js 18+
- Yarn 1.22+

### 安装和运行

```bash
# 1. 克隆项目
git clone <项目地址>
cd new-web-lowcode

# 2. 安装依赖
yarn install

# 3. 启动开发服务器
yarn dev

# 4. 访问应用
# 编辑器: http://localhost:8181
# 运行时: http://localhost:8123
```

### 构建部署

```bash
# 构建所有应用
yarn build

# 构建产物在:
# - apps/editor/dist/
# - apps/main/dist/
```

## 文档

### 核心文档
- [快速入门](./docs/QUICK_START.md) - 5分钟上手教程
- [开发文档](./docs/DEVELOPMENT.md) - 完整开发指南
- [组件开发指南](./docs/COMPONENT_GUIDE.md) - 组件开发详细说明
- [API文档](./docs/API_DOCUMENTATION.md) - API接口和工具函数
- [架构设计](./docs/ARCHITECTURE.md) - 系统架构设计

### 学习路径
1. **初学者**: 从 [快速入门](./docs/QUICK_START.md) 开始
2. **开发者**: 阅读 [开发文档](./docs/DEVELOPMENT.md) 和 [组件开发指南](./docs/COMPONENT_GUIDE.md)
3. **架构师**: 查看 [架构设计](./docs/ARCHITECTURE.md)
4. **API参考**: 使用 [API文档](./docs/API_DOCUMENTATION.md)

## 技术栈

### 前端
- **框架**: React 18 + TypeScript
- **构建工具**: Vite 4.3.9
- **包管理**: Yarn + Turborepo (Monorepo)
- **UI组件**: Ant Design 5 + Ant Design Style
- **状态管理**: Zustand 5
- **路由**: React Router 6
- **低代码引擎**: Craft.js

### 开发工具
- **代码检查**: ESLint + Prettier
- **类型检查**: TypeScript 5
- **测试**: Jest + React Testing Library
- **打包**: Rollup

## 核心概念

### 1. 组件系统
- **基础组件**: 文本、按钮、图片、容器等
- **业务组件**: 数据展示、操作按钮、导航等
- **复合组件**: 卡片、列表、详情页等
- **自定义组件**: 支持开发自定义组件

### 2. 数据绑定
- **Store绑定**: 从状态管理获取数据
- **API绑定**: 从后端API获取数据
- **事件绑定**: 组件交互事件处理
- **计算属性**: 基于其他数据的计算值

### 3. 状态管理
- **根状态**: 全局状态（用户、主题、配置）
- **模块状态**: 页面级状态（数据、参数）
- **编辑器状态**: 编辑器的状态管理

### 4. 配置系统
- **JSON配置**: 页面结构和组件属性
- **主题配置**: 颜色、字体、间距等
- **组件配置**: 组件属性和行为配置

## 示例

### 页面配置示例
```json
{
  "header": {
    "type": { "resolvedName": "Container" },
    "props": {
      "width": "100%",
      "height": "60px",
      "background": "#1890ff"
    },
    "nodes": ["logo", "nav"]
  },
  "logo": {
    "type": { "resolvedName": "Text" },
    "props": {
      "text": "我的应用",
      "fontSize": 20,
      "color": "#ffffff"
    }
  }
}
```

### 组件开发示例
```typescript
// 自定义组件
import { HOCCodeWrapComponent } from '@brushes/core-transform';
import { useModuleContext } from "@brushes/component-core";

export const MyComponentJsx: React.FC<MyComponentProps> = (props) => {
  const data = useModuleContext(s => s.moduleStore._data);
  return <div>Hello {data?.name}</div>;
};

export const MyComponent = HOCCodeWrapComponent(MyComponentJsx);
```

## 开发指南

### 创建新组件
1. 在 `packages/component-ui/src/basic/` 创建组件目录
2. 实现组件逻辑和样式
3. 在 `packages/component-ui/src/components/index.ts` 中导出
4. 在编辑器中注册组件

### 添加新页面
1. 在编辑器中设计页面
2. 导出JSON配置
3. 在运行时应用中加载配置
4. 配置路由和权限

### 集成后端API
1. 配置API接口地址
2. 使用ApiComponent获取数据
3. 处理响应数据和错误
4. 实现数据缓存和更新

## 贡献指南

### 代码规范
- 使用TypeScript编写代码
- 遵循ESLint规则
- 使用Prettier格式化代码
- 编写清晰的注释和文档

### 提交规范
```bash
git commit -m "feat: 添加新功能"
git commit -m "fix: 修复问题"
git commit -m "docs: 更新文档"
git commit -m "refactor: 代码重构"
```

### 分支管理
- `main`: 主分支，生产环境代码
- `develop`: 开发分支
- `feature/*`: 功能分支
- `fix/*`: 修复分支
- `release/*`: 发布分支

## 许可证

MIT License

## 支持

- 文档: 查看项目文档
- 问题: 提交GitHub Issue
- 讨论: 加入社区讨论

## 更新日志

### v1.0.0 (2024-03-04)
- 初始版本发布
- 支持基础组件拖拽
- 支持JSON配置渲染
- 支持动态数据绑定
- 支持主题配置

---

**开始使用**: 查看 [快速入门](./docs/QUICK_START.md) 开始你的低代码开发之旅！
