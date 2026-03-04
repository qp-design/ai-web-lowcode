# API 文档

## 概述

本文档详细说明React低代码平台的API接口、工具函数和组件API。

## 核心API

### @brushes/component-core

#### ModuleRootProvider
根上下文提供者，用于管理全局状态。

```typescript
import { ModuleRootProvider } from "@brushes/component-core";

// 使用方式
<ModuleRootProvider>
  <App />
</ModuleRootProvider>
```

#### useModuleRootContext
获取根上下文的状态和方法。

```typescript
import { useModuleRootContext } from "@brushes/component-core";

const Component = () => {
  const {
    rootStore,           // 根状态数据
    setModuleRootStore,  // 更新根状态的方法
    getModuleRootStore   // 获取根状态的方法
  } = useModuleRootContext();

  // 使用示例
  const userInfo = rootStore._userInfo;

  const updateUser = () => {
    setModuleRootStore({
      _userInfo: { name: "新用户" }
    });
  };

  return <div>{userInfo?.name}</div>;
};
```

#### useModuleContext
获取模块上下文的状态和方法。

```typescript
import { useModuleContext } from "@brushes/component-core";

const Component = () => {
  const {
    moduleStore,        // 模块状态数据
    setModuleStore,     // 更新模块状态的方法
    getModuleStore      // 获取模块状态的方法
  } = useModuleContext();

  // 使用示例
  const skuInfo = moduleStore._skuInfo;

  const updateSku = () => {
    setModuleStore({
      _skuInfo: { price: 100, name: "商品名称" }
    });
  };

  return <div>{skuInfo?.name}</div>;
};
```

#### combine
组件注册工具函数。

```typescript
import { combine } from "@brushes/component-core";

const components = [
  {
    name: "MyComponent",
    Component: MyComponent,
    setting: componentSetting
  }
];

// 注册组件
combine(components);
```

### @brushes/lowcode-component-ui

#### 组件导入
```typescript
// 导入所有组件
import components from "@brushes/lowcode-component-ui";

// 导入特定组件
import { Text, Button, Container } from "@brushes/lowcode-component-ui";

// 组件列表
const {
  TextComponent,        // 文本组件
  ButtonComponent,      // 按钮组件
  ImageComponent,       // 图片组件
  ContainerComponent,   // 容器组件
  DividerComponent,     // 分割线组件
  ApiComponent,         // API组件
  CardLRComponent,      // 左右卡片组件
  NavigatorComponent,   // 导航组件
  // ... 其他组件
} = components;
```

#### TextComponent API
```typescript
interface TextProps {
  // 基础属性
  text?: string;                    // 显示文本
  fontSize?: number;                // 字体大小
  color?: string;                   // 字体颜色
  fontWeight?: number;              // 字体粗细
  textAlign?: string;               // 文本对齐

  // 数据绑定
  code?: string;                    // 数据字段名
  storeKey?: string;                // store键名，默认 "_skuInfo"
  module?: 'moduleStore' | 'rootStore'; // 数据来源

  // 数据转换
  transformData?: 'time' | 'format' | 'dataType'; // 转换类型
  format?: string;                  // 格式化字符串（用于时间）
  localScheme?: Array<{label: string; value: string}>; // 数据映射

  // 布局
  width?: number | string;          // 宽度
  height?: number;                  // 高度
  margin?: object;                  // 外边距
  padding?: object;                 // 内边距
  num?: number;                     // 行数限制（1=单行，其他=多行）

  // 其他
  className?: string;               // CSS类名
  style?: React.CSSProperties;      // 内联样式
}

// 使用示例
<TextComponent
  text="默认文本"
  code="productName"
  storeKey="_skuInfo"
  fontSize={14}
  color="#333"
  transformData="time"
  format="YYYY-MM-DD"
/>
```

#### ButtonComponent API
```typescript
interface ButtonProps {
  // 基础属性
  text?: string;                    // 按钮文本
  type?: 'primary' | 'default' | 'dashed' | 'link' | 'text'; // 按钮类型
  size?: 'large' | 'middle' | 'small'; // 按钮大小
  danger?: boolean;                 // 危险按钮
  loading?: boolean;                // 加载状态
  disabled?: boolean;               // 禁用状态

  // 样式
  fontSize?: number;                // 字体大小
  color?: string;                   // 字体颜色
  background?: string;              // 背景颜色
  borderColor?: string;             // 边框颜色
  borderRadius?: number;            // 圆角半径

  // 布局
  width?: number | string;          // 宽度
  height?: number;                  // 高度
  margin?: object;                  // 外边距
  padding?: object;                 // 内边距

  // 事件
  onClick?: () => void;             // 点击事件
  $_actions?: string;               // 自定义hook代码

  // 其他
  className?: string;               // CSS类名
  style?: React.CSSProperties;      // 内联样式
}

// 使用示例
<ButtonComponent
  text="点击我"
  type="primary"
  size="middle"
  onClick={() => console.log('clicked')}
  $_actions={`
    import { useNavigateImpl } from "@brushes/component-tool";
    export default function useDiyHook() {
      const { navigator } = useNavigateImpl();
      return () => navigator('/home');
    }
  `}
/>
```

#### ContainerComponent API
```typescript
interface ContainerProps {
  // 布局属性
  width?: string | number;          // 宽度
  height?: string | number;         // 高度
  flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse'; // 主轴方向
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly'; // 主轴对齐
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline'; // 交叉轴对齐
  flexWrap?: 'nowrap' | 'wrap' | 'wrap-reverse'; // 换行

  // 样式
  background?: string;              // 背景颜色
  backgroundImage?: string;         // 背景图片
  borderRadius?: number | string;   // 圆角
  border?: string;                  // 边框
  boxShadow?: string;               // 阴影

  // 间距
  padding?: object | number;        // 内边距
  margin?: object | number;         // 外边距
  gap?: number | string;            // 子元素间距

  // 定位
  position?: 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';
  top?: number | string;
  right?: number | string;
  bottom?: number | string;
  left?: number | string;

  // 其他
  className?: string;               // CSS类名
  style?: React.CSSProperties;      // 内联样式
  id?: string;                      // DOM ID
  children?: React.ReactNode;       // 子元素
}

// 使用示例
<ContainerComponent
  width="100%"
  height="auto"
  flexDirection="row"
  justifyContent="space-between"
  alignItems="center"
  padding={{ top: 10, bottom: 10, left: 20, right: 20 }}
  background="#f5f5f5"
  borderRadius={8}
>
  <TextComponent text="左侧内容" />
  <ButtonComponent text="右侧按钮" />
</ContainerComponent>
```

#### ApiComponent API
```typescript
interface ApiComponentProps {
  // API配置
  api: string;                      // API接口地址
  componentType: 'list' | 'detail' | 'card'; // 组件类型
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'; // 请求方法
  params?: Array<{                  // 请求参数
    key: string;
    value: any;
  }>;

  // 分页
  pageSize?: number;                // 每页数量
  pageNum?: number;                 // 当前页码
  isSearch?: boolean;               // 是否支持搜索

  // 数据处理
  dataPath?: string;                // 数据提取路径
  defaultValue?: string;            // 默认值（JSON字符串）
  comDefaultValue?: string;         // 组件默认值

  // 回调
  callbackName?: string;            // 回调函数名
  onSuccess?: (data: any) => void;  // 成功回调
  onError?: (error: any) => void;   // 错误回调

  // 布局
  width?: number | string;          // 宽度
  gap?: number;                     // 间距
  num?: number;                     // 显示数量

  // 插槽
  children?: React.ReactNode;       // 子组件（用于自定义渲染）
  linkedNodes?: Record<string, string>; // 关联节点配置

  // 其他
  className?: string;               // CSS类名
  style?: React.CSSProperties;      // 内联样式
}

// 使用示例
<ApiComponent
  api="web/api/product/list.json"
  componentType="list"
  params={[
    { key: "category", value: "electronics" },
    { key: "pageSize", value: 10 }
  ]}
  pageSize={10}
  dataPath="data.list"
  callbackName="handleDataLoaded"
>
  {/* 自定义渲染 */}
  <ContainerComponent>
    <TextComponent code="name" />
    <TextComponent code="price" transformData="format" />
  </ContainerComponent>
</ApiComponent>
```

### @brushes/component-tool

#### 工具函数
```typescript
import {
  fixPrice,          // 价格格式化
  formatDate,        // 日期格式化
  navigateTo,        // 页面跳转
  getQueryParams,    // 获取URL参数
  setQueryParams,    // 设置URL参数
  debounce,          // 防抖函数
  throttle,          // 节流函数
  deepClone,         // 深拷贝
  isEmpty,           // 判断是否为空
  isEqual,           // 深度比较
  // ... 其他工具函数
} from "@brushes/component-tool";

// 使用示例
const price = fixPrice(1234.56); // "1,234.56"
const date = formatDate(new Date(), 'YYYY-MM-DD');
navigateTo('/home?id=123');
```

#### useNavigateImpl
导航hook。

```typescript
import { useNavigateImpl } from "@brushes/component-tool";

const Component = () => {
  const {
    navigator,        // 导航函数
    goBack,           // 返回上一页
    goForward,        // 前进一页
    replace,          // 替换当前页面
    getCurrentPath    // 获取当前路径
  } = useNavigateImpl();

  const handleClick = () => {
    // 跳转到指定页面
    navigator('/product/detail?id=123');

    // 带参数跳转
    navigator('/search', { q: 'keyword', page: 1 });

    // 返回上一页
    goBack();
  };

  return <button onClick={handleClick}>跳转</button>;
};
```

### @brushes/optimize

#### HTTP请求
```typescript
import {
  get,      // GET请求
  post,     // POST请求
  put,      // PUT请求
  del,      // DELETE请求
  request,  // 通用请求
  cacheParams, // 缓存参数
  // ... 其他请求方法
} from "@brushes/optimize";

// 使用示例
// GET请求
const data = await get('web/api/data.json', {
  params: { id: 123 },
  headers: { 'X-Token': 'xxx' }
});

// POST请求
const result = await post('web/api/save.json', {
  data: { name: 'test', value: 123 },
  headers: { 'Content-Type': 'application/json' }
});

// 带缓存的请求
const cachedData = await get(
  'web/api/data.json',
  cacheParams({ id: 123 }, 60) // 缓存60秒
);
```

#### 请求配置
```typescript
interface RequestConfig {
  baseURL?: string;           // 基础URL
  timeout?: number;           // 超时时间（毫秒）
  headers?: Record<string, string>; // 请求头
  params?: any;               // URL参数
  data?: any;                 // 请求体数据
  responseType?: 'json' | 'text' | 'blob' | 'arraybuffer'; // 响应类型
  withCredentials?: boolean;  // 是否携带凭证
}

// 全局配置
import { configure } from "@brushes/optimize";

configure({
  baseURL: 'https://api.example.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});
```

### @brushes/form

#### 表单组件
```typescript
import { FormWithValidate, Field } from "@brushes/form";

// 表单包装器
<FormWithValidate>
  <YourFormComponent />
</FormWithValidate>

// 表单字段
<Field
  name="username"
  type="input"
  label="用户名"
  rules={[{ required: true, message: '请输入用户名' }]}
/>

<Field
  name="email"
  type="input"
  label="邮箱"
  rules={[
    { required: true, message: '请输入邮箱' },
    { type: 'email', message: '邮箱格式不正确' }
  ]}
/>
```

#### 表单hook
```typescript
import { useForm } from "@brushes/form";

const FormComponent = () => {
  const {
    values,           // 表单值
    errors,           // 错误信息
    touched,          // 触摸状态
    handleChange,     // 处理变化
    handleBlur,       // 处理失去焦点
    handleSubmit,     // 处理提交
    setFieldValue,    // 设置字段值
    setFieldError,    // 设置字段错误
    resetForm,        // 重置表单
    isValid,          // 表单是否有效
    isSubmitting      // 是否正在提交
  } = useForm({
    initialValues: {
      username: '',
      email: ''
    },
    onSubmit: (values) => {
      console.log('提交数据:', values);
    },
    validate: (values) => {
      const errors = {};
      if (!values.username) errors.username = '用户名不能为空';
      if (!values.email) errors.email = '邮箱不能为空';
      return errors;
    }
  });

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="username"
        value={values.username}
        onChange={handleChange}
        onBlur={handleBlur}
      />
      {errors.username && touched.username && (
        <div>{errors.username}</div>
      )}

      <button type="submit" disabled={!isValid || isSubmitting}>
        提交
      </button>
    </form>
  );
};
```

## 状态管理API

### Store结构
```typescript
// 根Store结构
interface RootStore {
  _userInfo: {
    userId: string;
    userName: string;
    avatar?: string;
    email?: string;
    phone?: string;
    roles: string[];
    permissions: string[];
  };

  _themeColor: {
    colorPrimary: string;
    colorBgTextHover: string;
    colorLink: string;
    // ... 其他主题颜色
  };

  _webConfig: {
    proappEnvIconUrl: string;
    proappEnvIndexc: string;
    proappEnvLogo: string;
    // ... 其他网站配置
  };

  // 自定义根状态
  [key: string]: any;
}

// 模块Store结构
interface ModuleStore {
  _skuInfo: {
    skuCode: string;
    skuName: string;
    price: number;
    stock: number;
    images: string[];
    // ... 其他商品信息
  };

  _pageData: {
    pageTitle: string;
    pageParams: Record<string, any>;
    breadcrumbs: Array<{ title: string; path?: string }>;
    // ... 其他页面数据
  };

  _apiData: any; // API返回数据

  // 自定义模块状态
  [key: string]: any;
}
```

### Store操作方法
```typescript
// 更新根Store
const setModuleRootStore = useModuleRootContext(s => s.setModuleRootStore);

// 设置整个根Store
setModuleRootStore(newRootStore);

// 合并更新根Store
setModuleRootStore({
  _userInfo: { userName: '新用户' }
});

// 更新模块Store
const setModuleStore = useModuleContext(s => s.setModuleStore);

// 设置整个模块Store
setModuleStore(newModuleStore);

// 合并更新模块Store
setModuleStore({
  _skuInfo: { price: 100 }
});

// 获取Store数据
const getModuleRootStore = useModuleRootContext(s => s.getModuleRootStore);
const getModuleStore = useModuleContext(s => s.getModuleStore);

const rootStore = getModuleRootStore();
const moduleStore = getModuleStore();
```

## 主题API

### ThemeProvider
```typescript
import { ThemeProvider } from 'antd-style';

const theme = {
  token: {
    colorPrimary: '#1677ff',
    colorLink: '#1677ff',
    colorBgTextHover: '#f5f5f5',
    borderRadius: 6,
    // ... 其他token
  },
  components: {
    Button: {
      colorPrimary: '#1890ff',
      algorithm: true,
    },
    Input: {
      colorPrimary: '#1890ff',
      algorithm: true,
    },
    // ... 其他组件配置
  }
};

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>
```

### 动态主题
```typescript
const DynamicTheme = () => {
  const { colorPrimary, colorBgTextHover } = useModuleRootContext(
    s => s.rootStore._themeColor
  ) || {};

  return (
    <ThemeProvider
      theme={{
        token: {
          colorPrimary: colorPrimary || '#1677ff',
          colorLink: colorPrimary || '#1677ff',
          colorBgTextHover: colorBgTextHover || '#f5f5f5',
        }
      }}
    >
      <App />
    </ThemeProvider>
  );
};
```

## 路由API

### 路由配置
```typescript
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

const AppRoutes = () => {
  return (
    <BrowserRouter basename={`/paas/${packageName}`}>
      <Routes>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/user/*" element={<UserRoutes />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
```

### 路由hook
```typescript
import { useNavigate, useLocation, useParams, useSearchParams } from "react-router-dom";

const ProductDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  // 获取路由参数
  const productId = params.id;
  const tab = searchParams.get('tab');

  // 导航操作
  const goBack = () => navigate(-1);
  const goToHome = () => navigate('/home');
  const updateQuery = () => setSearchParams({ tab: 'reviews' });

  return (
    <div>
      <h1>产品详情: {productId}</h1>
      <button onClick={goBack}>返回</button>
    </div>
  );
};
```

## 事件系统API

### 自定义事件
```typescript
// 事件发布/订阅
import { EventEmitter } from "@brushes/component-core";

const emitter = new EventEmitter();

// 订阅事件
emitter.on('dataLoaded', (data) => {
  console.log('数据加载完成:', data);
});

// 发布事件
emitter.emit('dataLoaded', { id: 123, name: 'test' });

// 取消订阅
emitter.off('dataLoaded', handler);

// 一次性订阅
emitter.once('initialized', () => {
  console.log('应用已初始化');
});
```

### 组件事件
```typescript
// 组件内部事件处理
const ComponentWithEvents = () => {
  const handleClick = useCallback(() => {
    // 触发自定义事件
    const event = new CustomEvent('componentClick', {
      detail: { timestamp: Date.now() },
      bubbles: true
    });
    document.dispatchEvent(event);
  }, []);

  // 监听事件
  useEffect(() => {
    const handleCustomEvent = (e: CustomEvent) => {
      console.log('收到事件:', e.detail);
    };

    document.addEventListener('componentClick', handleCustomEvent);
    return () => {
      document.removeEventListener('componentClick', handleCustomEvent);
    };
  }, []);

  return <button onClick={handleClick}>触发事件</button>;
};
```

## 工具函数API

### 数据处理
```typescript
import {
  // 数组操作
  chunk,          // 数组分块
  flatten,        // 数组扁平化
  uniq,          // 数组去重
  groupBy,       // 数组分组

  // 对象操作
  pick,          // 选取对象属性
  omit,          // 排除对象属性
  merge,         // 对象合并

  // 字符串操作
  camelCase,     // 转驼峰
  snakeCase,     // 转蛇形
  kebabCase,     // 转短横线

  // 类型判断
  isString,
  isNumber,
  isObject,
  isArray,
  isFunction,

  // 其他
  cloneDeep,
  debounce,
  throttle,
  memoize
} from "@brushes/component-tool";

// 使用示例
const grouped = groupBy(products, 'category');
const uniqueIds = uniq(ids);
const debouncedSearch = debounce(search, 300);
```

### 日期时间
```typescript
import {
  formatDate,      // 格式化日期
  parseDate,       // 解析日期
  addDays,         // 添加天数
  addMonths,       // 添加月数
  addYears,        // 添加年数
  diffDays,        // 计算天数差
  diffMonths,      // 计算月数差
  isSameDay,       // 是否同一天
  isSameMonth,     // 是否同一月
  startOfDay,      // 当天开始时间
  endOfDay,        // 当天结束时间
  startOfMonth,    // 当月开始时间
  endOfMonth       // 当月结束时间
} from "@brushes/component-tool";

// 使用示例
const today = formatDate(new Date(), 'YYYY-MM-DD');
const nextWeek = addDays(new Date(), 7);
const daysDiff = diffDays(startDate, endDate);
```

## 错误处理API

### 错误边界
```typescript
import { ErrorBoundary } from "react-error-boundary";

const ErrorFallback = ({ error, resetErrorBoundary }) => {
  return (
    <div role="alert">
      <p>出错了:</p>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>重试</button>
    </div>
  );
};

const App = () => {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onReset={() => {
        // 重置应用状态
      }}
      onError={(error, info) => {
        // 记录错误
        console.error('组件错误:', error, info);
      }}
    >
      <YourApp />
    </ErrorBoundary>
  );
};
```

### API错误处理
```typescript
import { get, handleApiError } from "@brushes/optimize";

const fetchData = async () => {
  try {
    const data = await get('web/api/data.json');
    return data;
  } catch (error) {
    // 统一错误处理
    handleApiError(error, {
      onNetworkError: () => {
        console.error('网络错误');
      },
      onAuthError: () => {
        // 跳转到登录页
        navigate('/login');
      },
      onServerError: (status) => {
        console.error(`服务器错误: ${status}`);
      },
      onTimeout: () => {
        console.error('请求超时');
      }
    });

    // 重新抛出错误或返回默认值
    throw error;
  }
};
```

## 性能监控API

### 性能测量
```typescript
import { performance } from "@brushes/component-tool";

// 开始测量
performance.mark('component-start');

// 组件渲染...

// 结束测量
performance.mark('component-end');
performance.measure('component-render', 'component-start', 'component-end');

// 获取测量结果
const measures = performance.getEntriesByName('component-render');
console.log('渲染时间:', measures[0]?.duration);
```

### 资源监控
```typescript
import { ResourceMonitor } from "@brushes/component-tool";

const monitor = new ResourceMonitor();

// 开始监控
monitor.start();

// 获取资源使用情况
const stats = monitor.getStats();
console.log('内存使用:', stats.memory);
console.log('CPU使用:', stats.cpu);
console.log('网络请求:', stats.network);

// 停止监控
monitor.stop();
```

## 配置API

### 应用配置
```typescript
import { AppConfig } from "@brushes/component-core";

// 获取配置
const config = AppConfig.get();

// 更新配置
AppConfig.set({
  api: {
    baseURL: 'https://api.example.com',
    timeout: 10000
  },
  theme: {
    primaryColor: '#1677ff'
  },
  features: {
    enableAnalytics: true,
    enableCache: true
  }
});

// 监听配置变化
AppConfig.onChange((newConfig, oldConfig) => {
  console.log('配置已更新:', newConfig);
});
```

### 环境配置
```typescript
// 环境变量
const env = {
  NODE_ENV: process.env.NODE_ENV, // 'development' | 'production'
  API_URL: process.env.VITE_API_URL,
  APP_VERSION: process.env.VITE_APP_VERSION,
  // ... 其他环境变量
};

// 环境判断
const isDevelopment = env.NODE_ENV === 'development';
const isProduction = env.NODE_ENV === 'production';
```

## 类型定义

### 通用类型
```typescript
// 组件基础类型
type ComponentType = string | { resolvedName: string };

// 节点配置
interface NodeConfig {
  type: ComponentType;
  isCanvas: boolean;
  props: Record<string, any>;
  displayName: string;
  custom: Record<string, any>;
  hidden: boolean;
  nodes: string[];
  linkedNodes: Record<string, string>;
  parent?: string;
}

// 页面配置
interface PageConfig {
  ROOT: NodeConfig;
  [nodeId: string]: NodeConfig;
}

// API响应
interface ApiResponse<T = any> {
  success: boolean;
  code: string;
  message: string;
  data: T;
  timestamp: number;
}

// 分页参数
interface PaginationParams {
  pageNum: number;
  pageSize: number;
  total: number;
  pages: number;
}

// 分页响应
interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: PaginationParams;
}
```

## 示例代码

### 完整组件示例
```typescript
import { HOCCodeWrapComponent } from '@brushes/core-transform';
import { useModuleContext } from "@brushes/component-core";
import { get } from "@brushes/optimize";

export interface ProductCardProps {
  productId?: string;
  showPrice?: boolean;
  showButton?: boolean;
  onViewDetail?: () => void;
}

export const ProductCardJsx: React.FC<ProductCardProps> = ({
  productId,
  showPrice = true,
  showButton = true,
  onViewDetail,
  ...rest
}) => {
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const moduleStore = useModuleContext(s => s.moduleStore);

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const data = await get(`web/api/product/${productId}.json`);
      setProduct(data);

      // 更新store
      moduleStore.setModuleStore({
        _currentProduct: data
      });
    } catch (error) {
      console.error('获取产品失败:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>加载中...</div>;
  }

  if (!product) {
    return <div>暂无产品信息</div>;
  }

  return (
    <div className="product-card" {...rest}>
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      {showPrice && (
        <div className="price">¥{product.price}</div>
      )}
      {showButton && (
        <button onClick={onViewDetail}>
          查看详情
        </button>
      )}
    </div>
  );
};

export const ProductCard = HOCCodeWrapComponent(ProductCardJsx);
```

### 完整页面示例
```typescript
import { ModuleRootProvider } from "@brushes/component-core";
import { ThemeProvider } from 'antd-style';
import { BrowserRouter } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>
      <ModuleRootProvider
        initialState={{
          _userInfo: {
            userId: '123',
            userName: '用户'
          },
          _themeColor: {
            colorPrimary: '#1890ff'
          }
        }}
      >
        <ThemeProvider
          theme={{
            token: {
              colorPrimary: '#1890ff'
            }
          }}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductList />} />
            <Route path="/products/:id" element={<ProductDetail />} />
          </Routes>
        </ThemeProvider>
      </ModuleRootProvider>
    </BrowserRouter>
  );
};
```

---

**注意**: 本文档中的API可能会随着项目发展而更新。使用前请确认API版本兼容性。