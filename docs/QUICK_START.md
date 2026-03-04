# 快速入门指南

## 5分钟上手React低代码平台

### 第一步：环境准备

#### 1.1 安装Node.js和Yarn
```bash
# 检查Node.js版本（需要18+）
node --version

# 检查Yarn版本（需要1.22+）
yarn --version

# 如果未安装Yarn
npm install -g yarn
```

#### 1.2 克隆项目
```bash
git clone <项目地址>
cd new-web-lowcode
```

#### 1.3 安装依赖
```bash
yarn install
```

### 第二步：启动项目

#### 2.1 启动开发服务器
```bash
# 启动所有应用（编辑器 + 运行时）
yarn dev

# 或者分别启动
cd apps/editor && yarn dev  # 编辑器应用 (端口: 8181)
cd apps/main && yarn dev    # 运行时应用 (端口: 8123)
```

#### 2.2 访问应用
- **编辑器**: http://localhost:8181
- **运行时**: http://localhost:8123

### 第三步：创建第一个页面

#### 3.1 使用编辑器创建页面
1. 打开编辑器 (http://localhost:8181)
2. 从左侧拖拽组件到画布
3. 在右侧配置组件属性
4. 点击保存生成JSON配置

#### 3.2 手动创建JSON配置
创建 `my-page.json` 文件：
```json
{
  "ROOT": {
    "type": { "resolvedName": "ContainerWrap" },
    "isCanvas": true,
    "props": {
      "width": "100%",
      "background": "#ffffff"
    },
    "displayName": "页面容器",
    "nodes": ["header", "content", "footer"]
  },
  "header": {
    "type": { "resolvedName": "Container" },
    "isCanvas": true,
    "props": {
      "width": "100%",
      "height": "60px",
      "background": "#1890ff",
      "flexDirection": "row",
      "justifyContent": "space-between",
      "alignItems": "center",
      "padding": { "left": 20, "right": 20 }
    },
    "displayName": "头部",
    "parent": "ROOT",
    "nodes": ["logo", "nav"]
  },
  "logo": {
    "type": { "resolvedName": "Text" },
    "isCanvas": false,
    "props": {
      "text": "我的应用",
      "fontSize": 20,
      "fontWeight": 700,
      "color": "#ffffff"
    },
    "displayName": "Logo",
    "parent": "header"
  },
  "content": {
    "type": { "resolvedName": "Container" },
    "isCanvas": true,
    "props": {
      "width": "100%",
      "height": "auto",
      "padding": { "top": 40, "bottom": 40, "left": 20, "right": 20 }
    },
    "displayName": "内容区",
    "parent": "ROOT",
    "nodes": ["welcomeText", "actionButton"]
  },
  "welcomeText": {
    "type": { "resolvedName": "Text" },
    "isCanvas": false,
    "props": {
      "text": "欢迎使用低代码平台！",
      "fontSize": 24,
      "fontWeight": 600,
      "color": "#333333"
    },
    "displayName": "欢迎文本",
    "parent": "content"
  },
  "actionButton": {
    "type": { "resolvedName": "ButtonComponent" },
    "isCanvas": false,
    "props": {
      "text": "开始使用",
      "type": "primary",
      "margin": { "top": 20 }
    },
    "displayName": "操作按钮",
    "parent": "content"
  },
  "footer": {
    "type": { "resolvedName": "Container" },
    "isCanvas": true,
    "props": {
      "width": "100%",
      "height": "80px",
      "background": "#f5f5f5",
      "justifyContent": "center",
      "alignItems": "center"
    },
    "displayName": "底部",
    "parent": "ROOT",
    "nodes": ["copyright"]
  },
  "copyright": {
    "type": { "resolvedName": "Text" },
    "isCanvas": false,
    "props": {
      "text": "© 2024 我的公司 版权所有",
      "fontSize": 14,
      "color": "#666666"
    },
    "displayName": "版权信息",
    "parent": "footer"
  }
}
```

### 第四步：开发第一个组件

#### 4.1 创建组件文件
```bash
cd packages/component-ui/src/basic
mkdir welcome-message
cd welcome-message
```

创建 `index.tsx`:
```typescript
import { HOCCodeWrapComponent } from '@brushes/core-transform';
import { useModuleContext } from "@brushes/component-core";

export interface WelcomeMessageProps {
  userName?: string;
  greeting?: string;
  fontSize?: number;
  color?: string;
}

export const WelcomeMessageJsx: React.FC<WelcomeMessageProps> = ({
  userName = "访客",
  greeting = "欢迎",
  fontSize = 16,
  color = "#333",
  ...rest
}) => {
  // 从store获取用户信息（如果未提供userName）
  const userInfo = useModuleContext(s => s.moduleStore._userInfo);
  const displayName = userName || userInfo?.userName || "访客";

  return (
    <div
      style={{
        fontSize,
        color,
        padding: '10px',
        border: '1px solid #eee',
        borderRadius: '4px'
      }}
      {...rest}
    >
      {greeting}，{displayName}！
    </div>
  );
};

export const WelcomeMessage = HOCCodeWrapComponent(WelcomeMessageJsx);
```

#### 4.2 导出组件
编辑 `packages/component-ui/src/components/index.ts`:
```typescript
export { WelcomeMessage } from '../basic/welcome-message';
```

#### 4.3 创建设置配置
创建 `packages/component-setting/src/welcome-message-setting.ts`:
```typescript
import { FieldType } from '@brushes/form';

export const welcomeMessageSetting: FieldType[] = [
  {
    label: "用户名称",
    name: "userName",
    type: "input",
    placeholder: "留空则使用store中的用户信息"
  },
  {
    label: "欢迎语",
    name: "greeting",
    type: "input",
    defaultValue: "欢迎"
  },
  {
    label: "字体大小",
    name: "fontSize",
    type: "number",
    defaultValue: 16,
    min: 12,
    max: 48
  },
  {
    label: "字体颜色",
    name: "color",
    type: "color",
    defaultValue: "#333333"
  }
];
```

#### 4.4 在编辑器中注册
编辑 `apps/editor/src/pages/left/menu-component/index.tsx`:
```typescript
import { WelcomeMessage } from "@brushes/lowcode-component-ui";
import { welcomeMessageSetting } from "@brushes/component-setting";

const components = [
  // ... 其他组件
  {
    name: "WelcomeMessage",
    Component: WelcomeMessage,
    setting: welcomeMessageSetting,
    category: "基础组件",
    icon: "👋",
    description: "欢迎消息组件"
  }
];
```

### 第五步：使用数据绑定

#### 5.1 创建数据绑定的组件
```typescript
// packages/component-ui/src/basic/user-profile/index.tsx
import { HOCCodeWrapComponent } from '@brushes/core-transform';
import { useModuleContext } from "@brushes/component-core";

export interface UserProfileProps {
  showAvatar?: boolean;
  showEmail?: boolean;
  showPhone?: boolean;
}

export const UserProfileJsx: React.FC<UserProfileProps> = ({
  showAvatar = true,
  showEmail = true,
  showPhone = false,
  ...rest
}) => {
  const userInfo = useModuleContext(s => s.moduleStore._userInfo) || {};

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} {...rest}>
      {showAvatar && userInfo.avatar && (
        <img
          src={userInfo.avatar}
          alt="头像"
          style={{ width: '40px', height: '40px', borderRadius: '50%' }}
        />
      )}
      <div>
        <div style={{ fontWeight: 'bold' }}>{userInfo.userName || '未登录'}</div>
        {showEmail && userInfo.email && (
          <div style={{ fontSize: '12px', color: '#666' }}>{userInfo.email}</div>
        )}
        {showPhone && userInfo.phone && (
          <div style={{ fontSize: '12px', color: '#666' }}>{userInfo.phone}</div>
        )}
      </div>
    </div>
  );
};

export const UserProfile = HOCCodeWrapComponent(UserProfileJsx);
```

#### 5.2 在页面中使用
```json
{
  "userProfile": {
    "type": { "resolvedName": "UserProfile" },
    "isCanvas": false,
    "props": {
      "showAvatar": true,
      "showEmail": true
    },
    "displayName": "用户信息",
    "parent": "header"
  }
}
```

### 第六步：集成API数据

#### 6.1 使用ApiComponent获取数据
```json
{
  "productList": {
    "type": { "resolvedName": "ApiComponent" },
    "isCanvas": false,
    "props": {
      "api": "web/api/product/list.json",
      "componentType": "list",
      "pageSize": 10,
      "params": [
        { "key": "category", "value": "electronics" }
      ]
    },
    "displayName": "产品列表",
    "linkedNodes": {
      "card-basic": "productCard"
    }
  },
  "productCard": {
    "type": { "resolvedName": "Container" },
    "isCanvas": true,
    "props": {
      "width": "100%",
      "flexDirection": "row",
      "gap": 20
    },
    "displayName": "产品卡片容器",
    "parent": "productList",
    "nodes": ["productImage", "productInfo"]
  }
}
```

### 第七步：添加交互功能

#### 7.1 创建交互按钮
```typescript
// packages/component-ui/src/basic/interactive-button/index.tsx
import { HOCCodeWrapComponent } from '@brushes/core-transform';
import { useModuleContext } from "@brushes/component-core";

export interface InteractiveButtonProps {
  text?: string;
  actionType?: 'increment' | 'decrement' | 'reset';
  storeKey?: string;
  dataKey?: string;
}

export const InteractiveButtonJsx: React.FC<InteractiveButtonProps> = ({
  text = "点击",
  actionType = "increment",
  storeKey = "_counter",
  dataKey = "count",
  ...rest
}) => {
  const { moduleStore, setModuleStore } = useModuleContext();
  const counter = moduleStore[storeKey] || { [dataKey]: 0 };

  const handleClick = () => {
    const currentValue = counter[dataKey] || 0;
    let newValue = currentValue;

    switch (actionType) {
      case 'increment':
        newValue = currentValue + 1;
        break;
      case 'decrement':
        newValue = currentValue - 1;
        break;
      case 'reset':
        newValue = 0;
        break;
    }

    setModuleStore({
      [storeKey]: { ...counter, [dataKey]: newValue }
    });
  };

  return (
    <button
      onClick={handleClick}
      style={{
        padding: '8px 16px',
        background: '#1890ff',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
      }}
      {...rest}
    >
      {text} ({counter[dataKey] || 0})
    </button>
  );
};

export const InteractiveButton = HOCCodeWrapComponent(InteractiveButtonJsx);
```

### 第八步：部署应用

#### 8.1 构建应用
```bash
# 构建所有应用
yarn build

# 构建产物在以下目录
# 编辑器: apps/editor/dist/
# 运行时: apps/main/dist/
```

#### 8.2 使用Docker部署
创建 `Dockerfile`:
```dockerfile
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

创建 `nginx.conf`:
```nginx
server {
    listen 80;
    server_name localhost;

    location / {
        root /usr/share/nginx/html;
        index index.html;
        try_files $uri $uri/ /index.html;
    }

    location /api/ {
        proxy_pass http://backend:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

构建并运行:
```bash
docker build -t lowcode-app .
docker run -p 8080:80 lowcode-app
```

### 第九步：常见任务速查

#### 9.1 添加新页面
1. 在编辑器中设计页面
2. 导出JSON配置
3. 将配置保存到数据库或文件系统
4. 在运行时应用中加载配置

#### 9.2 修改现有组件
1. 找到组件文件 `packages/component-ui/src/basic/[组件名]/index.tsx`
2. 修改组件逻辑或样式
3. 更新组件设置（如果需要）
4. 重启开发服务器

#### 9.3 添加新API接口
1. 在后端实现API接口
2. 在前端使用ApiComponent调用
3. 配置API路径和参数
4. 处理响应数据

#### 9.4 自定义主题
1. 修改根store中的 `_themeColor`
2. 更新ThemeProvider配置
3. 应用主题到所有组件

### 第十步：下一步学习

#### 10.1 深入学习
- 阅读 [DEVELOPMENT.md](./DEVELOPMENT.md) - 完整开发文档
- 阅读 [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) - 组件开发指南
- 阅读 [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - API文档

#### 10.2 示例项目
查看项目中的示例：
- `json.json` - 完整页面配置示例
- `apps/editor/src/` - 编辑器实现
- `apps/main/src/` - 运行时实现

#### 10.3 社区资源
- [React官方文档](https://react.dev/)
- [Ant Design组件库](https://ant.design/)
- [Craft.js低代码引擎](https://craft.js.org/)

## 故障排除

### 常见问题

#### Q1: 启动时端口被占用
```bash
# 停止占用端口的进程
yarn stop

# 或者手动停止
lsof -ti:8181 | xargs kill -9
lsof -ti:8123 | xargs kill -9
```

#### Q2: 依赖安装失败
```bash
# 清除缓存并重新安装
rm -rf node_modules
rm -rf yarn.lock
yarn cache clean
yarn install
```

#### Q3: 组件不显示
1. 检查组件是否正确导出
2. 检查编辑器是否重新加载了组件列表
3. 查看浏览器控制台错误信息

#### Q4: 数据绑定不生效
1. 检查store中是否存在对应数据
2. 检查组件props配置
3. 使用React DevTools检查组件props

### 获取帮助
- 查看控制台错误信息
- 使用浏览器开发者工具
- 查阅本文档和相关文档
- 在项目中搜索类似实现

---

**恭喜！** 你已经完成了React低代码平台的快速入门。现在可以开始构建自己的应用了！

> 提示：开发过程中遇到问题，请参考完整文档或搜索项目中的示例代码。