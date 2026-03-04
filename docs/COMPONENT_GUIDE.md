# 组件开发指南

## 概述

本文档详细说明如何在React低代码平台中开发、注册和使用组件。

## 组件架构

### 组件层次结构
```
组件系统
├── 基础组件 (Basic Components)
│   ├── 布局组件 (Layout)
│   ├── 展示组件 (Display)
│   └── 表单组件 (Form)
├── 业务组件 (Business Components)
│   ├── 数据组件 (Data)
│   ├── 操作组件 (Operation)
│   └── 导航组件 (Navigation)
└── 复合组件 (Composite Components)
    ├── 卡片组件 (Card)
    ├── 列表组件 (List)
    └── 详情组件 (Detail)
```

## 组件开发流程

### 步骤1: 创建组件文件

#### 1.1 选择组件类型
- **基础组件**: 放在 `packages/component-ui/src/basic/`
- **业务组件**: 放在 `packages/component-ui/src/operate/`
- **布局组件**: 放在 `packages/component-ui/src/layout/`

#### 1.2 创建组件目录
```bash
cd packages/component-ui/src/basic
mkdir my-component
cd my-component
```

#### 1.3 创建组件文件
```typescript
// index.tsx - 主组件文件
import { HOCCodeWrapComponent } from '@brushes/core-transform';
import { useModuleContext } from "@brushes/component-core";

export interface MyComponentProps {
  // 组件属性定义
  title?: string;
  count?: number;
  dataKey?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const MyComponentJsx: React.FC<MyComponentProps> = ({
  title = "默认标题",
  count = 0,
  dataKey,
  className,
  style,
  ...rest
}) => {
  // 从store获取数据
  const moduleData = useModuleContext(s => s.moduleStore._data);

  // 如果有dataKey，从数据中获取值
  const dataValue = dataKey ? moduleData?.[dataKey] : null;

  return (
    <div
      className={`my-component ${className || ''}`}
      style={{ padding: '16px', ...style }}
      {...rest}
    >
      <h3>{title}</h3>
      <p>计数: {count}</p>
      {dataValue && <p>数据: {dataValue}</p>}
    </div>
  );
};

// 使用HOC包装组件
export const MyComponent = HOCCodeWrapComponent(MyComponentJsx);
```

### 步骤2: 导出组件

#### 2.1 在组件索引文件中导出
```typescript
// packages/component-ui/src/components/index.ts
export { MyComponent } from '../basic/my-component';
```

#### 2.2 验证导出
```typescript
// 测试导出
import { MyComponent } from '@brushes/lowcode-component-ui';
console.log(MyComponent); // 应该能正确导入
```

### 步骤3: 配置组件属性面板

#### 3.1 创建设置配置
```typescript
// 在component-setting包中创建设置
// packages/component-setting/src/my-component-setting.ts
import { FieldType } from '@brushes/form';

export const myComponentSetting: FieldType[] = [
  {
    label: "标题",
    name: "title",
    type: "input",
    defaultValue: "默认标题",
    rules: [{ required: true, message: "请输入标题" }]
  },
  {
    label: "计数",
    name: "count",
    type: "number",
    defaultValue: 0,
    min: 0,
    max: 100
  },
  {
    label: "数据键",
    name: "dataKey",
    type: "input",
    placeholder: "输入数据字段名"
  },
  {
    label: "样式类名",
    name: "className",
    type: "input"
  },
  {
    label: "内联样式",
    name: "style",
    type: "json",
    defaultValue: "{}"
  }
];
```

#### 3.2 注册设置
```typescript
// 在设置注册文件中添加
import { myComponentSetting } from './my-component-setting';

const settings = {
  MyComponent: myComponentSetting
};
```

### 步骤4: 在编辑器中注册组件

#### 4.1 编辑器组件注册
```typescript
// apps/editor/src/pages/left/menu-component/index.tsx
import { MyComponent } from "@brushes/lowcode-component-ui";

const components = [
  {
    name: "MyComponent",
    Component: MyComponent,
    setting: myComponentSetting, // 导入的设置配置
    category: "基础组件", // 组件分类
    icon: "📦", // 组件图标
    description: "我的自定义组件" // 组件描述
  }
];
```

#### 4.2 添加到组件面板
```typescript
// 在组件面板渲染中添加
{components.map((item) => (
  <ComponentItem
    key={item.name}
    name={item.name}
    icon={item.icon}
    description={item.description}
    category={item.category}
  />
))}
```

## 组件类型详解

### 1. 基础组件模板

#### 文本组件示例
```typescript
// packages/component-ui/src/basic/text/index.tsx
import { useMemo } from "react";
import { get } from "lodash";
import { useModuleContext } from "@brushes/component-core";
import { HOCCodeWrapComponent } from '@brushes/core-transform';

export interface TextProps {
  text?: string;
  code?: string; // 数据字段名
  storeKey?: string; // store键名
  fontSize?: number;
  color?: string;
  fontWeight?: number;
  textAlign?: string;
  transformData?: 'time' | 'format' | 'dataType'; // 数据转换类型
  format?: string; // 格式化字符串
}

export const TextJsx: React.FC<TextProps> = (props) => {
  const { code, storeKey = '_skuInfo', ...rest } = props;

  // 从store获取数据
  const data = useModuleContext(s => s.moduleStore[storeKey]) || {};

  // 获取显示值
  const value = useMemo(() => {
    if (code) {
      const result = get(data, code);
      // 数据转换逻辑
      if (props.transformData === 'time' && result) {
        return dayjs(result).format(props.format || 'YYYY-MM-DD HH:mm:ss');
      }
      return result ?? props.text;
    }
    return props.text;
  }, [code, data, props.text, props.transformData, props.format]);

  return (
    <div style={{
      fontSize: props.fontSize,
      color: props.color,
      fontWeight: props.fontWeight,
      textAlign: props.textAlign
    }}>
      {value}
    </div>
  );
};

export const Text = HOCCodeWrapComponent(TextJsx);
```

#### 容器组件示例
```typescript
// packages/component-ui/src/basic/container/index.tsx
import { HOCCodeWrapComponent } from '@brushes/core-transform';
import { Element, useNode } from '@craftjs/core';

export interface ContainerProps {
  width?: string | number;
  height?: string | number;
  background?: string;
  padding?: object;
  margin?: object;
  flexDirection?: 'row' | 'column';
  justifyContent?: string;
  alignItems?: string;
  children?: React.ReactNode;
}

export const ContainerJsx: React.FC<ContainerProps> = ({
  width = '100%',
  height = 'auto',
  background = 'transparent',
  padding = {},
  margin = {},
  flexDirection = 'column',
  justifyContent = 'flex-start',
  alignItems = 'stretch',
  children,
  ...rest
}) => {
  const { connectors: { connect, drag } } = useNode();

  return (
    <div
      ref={ref => connect(drag(ref as any))}
      style={{
        width,
        height,
        background,
        display: 'flex',
        flexDirection,
        justifyContent,
        alignItems,
        ...padding,
        ...margin
      }}
      {...rest}
    >
      {children}
    </div>
  );
};

// 容器组件需要设置isCanvas
ContainerJsx.craft = {
  displayName: 'Container',
  props: {
    width: '100%',
    height: 'auto',
    background: 'transparent'
  },
  rules: {
    canDrag: () => true,
    canDrop: () => true
  },
  related: {
    // 相关设置
  }
};

export const Container = HOCCodeWrapComponent(ContainerJsx, true); // 第二个参数表示是容器
```

### 2. 数据组件模板

#### API数据组件示例
```typescript
// packages/component-ui/src/basic/api/index.tsx
import { useState, useEffect } from 'react';
import { HOCCodeWrapComponent } from '@brushes/core-transform';
import { get } from "@brushes/optimize";
import { useModuleContext } from "@brushes/component-core";

export interface ApiComponentProps {
  api: string;
  componentType: 'list' | 'detail';
  params?: Array<{ key: string; value: any }>;
  pageSize?: number;
  dataPath?: string; // 数据路径
  children?: React.ReactNode;
}

export const ApiComponentJsx: React.FC<ApiComponentProps> = ({
  api,
  componentType,
  params = [],
  pageSize = 10,
  dataPath = '',
  children,
  ...rest
}) => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const setModuleStore = useModuleContext(s => s.setModuleStore);

  useEffect(() => {
    fetchData();
  }, [api, JSON.stringify(params)]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const queryParams = params.reduce((acc, { key, value }) => {
        acc[key] = value;
        return acc;
      }, {} as Record<string, any>);

      if (componentType === 'list') {
        queryParams.pageSize = pageSize;
      }

      const response = await get(api, { params: queryParams });

      // 提取数据
      let resultData = response;
      if (dataPath) {
        resultData = dataPath.split('.').reduce((obj, key) => obj?.[key], response);
      }

      setData(Array.isArray(resultData) ? resultData : [resultData]);

      // 存储到moduleStore
      setModuleStore({
        _apiData: resultData
      });
    } catch (error) {
      console.error('API请求失败:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>加载中...</div>;
  }

  return (
    <div {...rest}>
      {children}
      {/* 可以根据componentType渲染不同的UI */}
      {componentType === 'list' && (
        <div>
          {data.map((item, index) => (
            <div key={index}>{/* 渲染列表项 */}</div>
          ))}
        </div>
      )}
      {componentType === 'detail' && (
        <div>{/* 渲染详情 */}</div>
      )}
    </div>
  );
};

export const ApiComponent = HOCCodeWrapComponent(ApiComponentJsx);
```

### 3. 业务组件模板

#### 操作按钮组件示例
```typescript
// packages/component-ui/src/operate/save-operate/index.tsx
import { HOCCodeWrapComponent } from '@brushes/core-transform';
import { Button } from 'antd';
import { useModuleContext } from "@brushes/component-core";
import { post } from "@brushes/optimize";

export interface SaveOperateProps {
  text?: string;
  api?: string;
  successMessage?: string;
  onSuccess?: () => void;
}

export const SaveOperateJsx: React.FC<SaveOperateProps> = ({
  text = "保存",
  api = "web/api/save.json",
  successMessage = "保存成功",
  onSuccess,
  ...rest
}) => {
  const [loading, setLoading] = useState(false);
  const moduleStore = useModuleContext(s => s.moduleStore);
  const { message } = App.useApp();

  const handleSave = async () => {
    try {
      setLoading(true);
      const response = await post(api, { data: moduleStore });

      if (response.success) {
        message.success(successMessage);
        onSuccess?.();
      } else {
        message.error(response.message || "保存失败");
      }
    } catch (error) {
      message.error("保存失败");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      type="primary"
      loading={loading}
      onClick={handleSave}
      {...rest}
    >
      {text}
    </Button>
  );
};

export const SaveOperate = HOCCodeWrapComponent(SaveOperateJsx);
```

## 组件属性配置详解

### 属性类型系统

#### 1. 基础属性类型
```typescript
interface BasePropConfig {
  label: string;          // 显示标签
  name: string;          // 属性名
  type: PropType;        // 属性类型
  defaultValue?: any;    // 默认值
  required?: boolean;    // 是否必填
  description?: string;  // 描述
}

type PropType =
  | 'input'      // 文本输入
  | 'number'     // 数字输入
  | 'select'     // 下拉选择
  | 'checkbox'   // 复选框
  | 'radio'      // 单选框
  | 'color'      // 颜色选择
  | 'json'       // JSON编辑器
  | 'slot'       // 插槽
  | 'custom';    // 自定义类型
```

#### 2. 样式属性配置
```typescript
const styleProps = [
  {
    label: "宽度",
    name: "width",
    type: "input",
    defaultValue: "100%"
  },
  {
    label: "高度",
    name: "height",
    type: "input",
    defaultValue: "auto"
  },
  {
    label: "背景颜色",
    name: "background",
    type: "color",
    defaultValue: "transparent"
  },
  {
    label: "内边距",
    name: "padding",
    type: "json",
    defaultValue: "{}"
  },
  {
    label: "外边距",
    name: "margin",
    type: "json",
    defaultValue: "{}"
  }
];
```

#### 3. 数据绑定属性配置
```typescript
const dataBindingProps = [
  {
    label: "数据字段",
    name: "code",
    type: "input",
    placeholder: "输入数据字段名"
  },
  {
    label: "Store键名",
    name: "storeKey",
    type: "select",
    defaultValue: "_skuInfo",
    options: [
      { label: "商品信息", value: "_skuInfo" },
      { label: "用户信息", value: "_userInfo" },
      { label: "页面数据", value: "_pageData" }
    ]
  },
  {
    label: "数据转换",
    name: "transformData",
    type: "select",
    options: [
      { label: "无", value: "" },
      { label: "时间格式化", value: "time" },
      { label: "价格格式化", value: "format" },
      { label: "数据类型", value: "dataType" }
    ]
  }
];
```

## 高级组件特性

### 1. 插槽系统

#### 定义插槽
```typescript
interface CardComponentProps {
  title?: string;
  children?: React.ReactNode;
  extra?: React.ReactNode; // 额外插槽
  footer?: React.ReactNode; // 底部插槽
}

export const CardComponentJsx: React.FC<CardComponentProps> = ({
  title,
  children,
  extra,
  footer,
  ...rest
}) => {
  return (
    <div className="card" {...rest}>
      <div className="card-header">
        <h3>{title}</h3>
        <div className="card-extra">{extra}</div>
      </div>
      <div className="card-content">{children}</div>
      {footer && <div className="card-footer">{footer}</div>}
    </div>
  );
};

// 在设置中配置插槽
const cardSetting = [
  {
    label: "标题",
    name: "title",
    type: "input"
  },
  {
    label: "额外内容",
    name: "extra",
    type: "slot"
  },
  {
    label: "底部内容",
    name: "footer",
    type: "slot"
  }
];
```

### 2. 事件系统

#### 事件处理配置
```typescript
interface ButtonComponentProps {
  text?: string;
  onClick?: string; // 事件处理函数名
  $_actions?: string; // 自定义hook代码
}

export const ButtonComponentJsx: React.FC<ButtonComponentProps> = ({
  text = "按钮",
  onClick,
  $_actions,
  ...rest
}) => {
  // 动态加载自定义hook
  const customHook = useMemo(() => {
    if ($_actions) {
      try {
        // 解析和执行自定义hook
        const hookModule = eval($_actions);
        return hookModule?.default || hookModule;
      } catch (error) {
        console.error('加载自定义hook失败:', error);
      }
    }
    return null;
  }, [$_actions]);

  const handleClick = () => {
    if (customHook) {
      const action = customHook();
      action?.();
    } else if (onClick) {
      // 执行预定义事件
      console.log('执行事件:', onClick);
    }
  };

  return (
    <button onClick={handleClick} {...rest}>
      {text}
    </button>
  );
};
```

### 3. 条件渲染

#### 条件显示配置
```typescript
interface ConditionalComponentProps {
  showCondition?: string; // 显示条件表达式
  children?: React.ReactNode;
}

export const ConditionalComponentJsx: React.FC<ConditionalComponentProps> = ({
  showCondition,
  children,
  ...rest
}) => {
  const moduleStore = useModuleContext(s => s.moduleStore);

  // 评估显示条件
  const shouldShow = useMemo(() => {
    if (!showCondition) return true;

    try {
      // 安全地评估条件表达式
      const conditionFn = new Function('store', `return ${showCondition}`);
      return conditionFn(moduleStore);
    } catch (error) {
      console.error('条件评估失败:', error);
      return true;
    }
  }, [showCondition, moduleStore]);

  if (!shouldShow) {
    return null;
  }

  return (
    <div {...rest}>
      {children}
    </div>
  );
};
```

## 组件测试

### 单元测试
```typescript
// __tests__/MyComponent.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { MyComponent } from '../index';

describe('MyComponent', () => {
  test('渲染默认状态', () => {
    render(<MyComponent />);
    expect(screen.getByText('默认标题')).toBeInTheDocument();
    expect(screen.getByText('计数: 0')).toBeInTheDocument();
  });

  test('接受自定义属性', () => {
    render(<MyComponent title="自定义标题" count={42} />);
    expect(screen.getByText('自定义标题')).toBeInTheDocument();
    expect(screen.getByText('计数: 42')).toBeInTheDocument();
  });

  test('数据绑定功能', () => {
    const mockStore = { _data: { name: '测试数据' } };
    render(
      <StoreProvider value={mockStore}>
        <MyComponent dataKey="name" />
      </StoreProvider>
    );
    expect(screen.getByText('数据: 测试数据')).toBeInTheDocument();
  });
});
```

### 集成测试
```typescript
// __tests__/ComponentIntegration.test.tsx
describe('组件集成测试', () => {
  test('组件在编辑器中可拖拽', async () => {
    // 模拟编辑器环境
    const { container } = render(
      <EditorProvider>
        <ComponentPanel />
        <Canvas />
      </EditorProvider>
    );

    // 拖拽组件到画布
    const component = screen.getByText('MyComponent');
    const canvas = screen.getByTestId('canvas');

    fireEvent.dragStart(component);
    fireEvent.drop(canvas);

    // 验证组件被添加到画布
    expect(screen.getByText('默认标题')).toBeInTheDocument();
  });
});
```

## 性能优化

### 1. 组件优化技巧
```typescript
// 使用React.memo避免不必要的重渲染
const OptimizedComponent = React.memo(MyComponentJsx, (prevProps, nextProps) => {
  // 自定义比较逻辑
  return prevProps.title === nextProps.title &&
         prevProps.count === nextProps.count;
});

// 使用useMemo缓存计算值
const ComponentWithMemo: React.FC<Props> = ({ data, filter }) => {
  const filteredData = useMemo(() => {
    return data.filter(item => item.includes(filter));
  }, [data, filter]);

  return <div>{filteredData.length} 个项目</div>;
};

// 使用useCallback缓存函数
const ComponentWithCallback: React.FC<Props> = ({ onSave }) => {
  const handleClick = useCallback(() => {
    onSave?.();
  }, [onSave]);

  return <button onClick={handleClick}>保存</button>;
};
```

### 2. 懒加载组件
```typescript
// 动态导入重型组件
const HeavyComponent = React.lazy(() => import('./HeavyComponent'));

const App: React.FC = () => {
  return (
    <Suspense fallback={<div>加载中...</div>}>
      <HeavyComponent />
    </Suspense>
  );
};
```

## 调试技巧

### 1. 组件调试
```typescript
// 添加调试属性
const DebuggableComponent: React.FC<Props> = (props) => {
  // 在开发环境输出props
  if (process.env.NODE_ENV === 'development') {
    console.log('Component props:', props);
  }

  return (
    <div data-component-name="MyComponent" data-props={JSON.stringify(props)}>
      {/* 组件内容 */}
    </div>
  );
};
```

### 2. 状态调试
```typescript
// 添加状态监听
const ComponentWithStateDebug: React.FC = () => {
  const store = useModuleContext(s => s.moduleStore);

  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log('Store updated:', store);
    }
  }, [store]);

  return <div>{/* 组件内容 */}</div>;
};
```

## 最佳实践

### 1. 组件设计原则
1. **单一职责**: 每个组件只做一件事
2. **可复用性**: 设计通用的、可配置的组件
3. **可组合性**: 组件可以相互组合使用
4. **可测试性**: 组件应该易于测试
5. **可维护性**: 代码清晰，注释完整

### 2. 命名规范
- 组件文件: `PascalCase` (如 `MyComponent.tsx`)
- 组件名称: `PascalCase` (如 `MyComponent`)
- 属性名称: `camelCase` (如 `dataKey`, `onClick`)
- 事件处理: `on` + `PascalCase` (如 `onClick`, `onChange`)

### 3. 代码组织
```typescript
// 推荐的文件结构
MyComponent/
├── index.tsx          // 主组件文件
├── types.ts           // 类型定义
├── styles.module.scss // 样式文件
├── constants.ts       // 常量定义
├── utils.ts           // 工具函数
└── __tests__/        // 测试文件
    └── index.test.tsx
```

### 4. 错误处理
```typescript
const SafeComponent: React.FC<Props> = (props) => {
  try {
    // 组件逻辑
    return <div>{/* 组件内容 */}</div>;
  } catch (error) {
    // 错误处理
    console.error('组件渲染失败:', error);
    return <div>组件加载失败</div>;
  }
};
```

## 常见问题解决

### Q1: 组件不显示在编辑器中
**检查清单**:
1. ✅ 组件是否正确导出 (`export const MyComponent`)
2. ✅ 组件是否在 `components/index.ts` 中导出
3. ✅ 编辑器是否重新加载了组件列表
4. ✅ 组件设置配置是否正确
5. ✅ 控制台是否有错误信息

### Q2: 组件属性不生效
**检查清单**:
1. ✅ 属性名是否与设置配置匹配
2. ✅ 属性类型是否正确
3. ✅ 默认值是否设置
4. ✅ 组件是否接收了正确的props

### Q3: 数据绑定失败
**检查清单**:
1. ✅ store中是否存在对应的数据
2. ✅ 数据键名是否正确
3. ✅ 组件是否在正确的上下文中
4. ✅ 数据更新是否触发了重新渲染

### Q4: 样式问题
**检查清单**:
1. ✅ 样式类名是否唯一
2. ✅ CSS是否正确导入
3. ✅ 样式优先级是否正确
4. ✅ 是否使用了内联样式冲突

## 组件示例库

### 基础组件示例
- [Text组件](./examples/Text.md)
- [Button组件](./examples/Button.md)
- [Image组件](./examples/Image.md)
- [Container组件](./examples/Container.md)

### 业务组件示例
- [ApiComponent](./examples/ApiComponent.md)
- [CardComponent](./examples/CardComponent.md)
- [FormComponent](./examples/FormComponent.md)
- [TableComponent](./examples/TableComponent.md)

### 复合组件示例
- [ProductCard](./examples/ProductCard.md)
- [UserProfile](./examples/UserProfile.md)
- [OrderList](./examples/OrderList.md)
- [Dashboard](./examples/Dashboard.md)

---

**注意**: 本文档会持续更新。开发新组件时，请参考最新的最佳实践和规范。