---
name: antd_skills
version: 1.0.0
description: Ant Design React 组件库调用配置
---

library_info:
name: "antd"
version: "5.x"
framework: "React"
import_method: "import { Component } from 'antd';"
style_import: "import 'antd/dist/reset.css';"
official_docs: "https://ant.design/components/"

# 通用组件配置
common_props:
size:
type: enum
options: ["large", "middle", "small"]
default: "middle"

className:
type: string
description: "自定义CSS类名"

style:
type: object
description: "自定义样式对象"

# 组件详细配置
components:
- name: Button
  description: "按钮组件，用于触发操作"
  import: "import { Button } from 'antd';"

  props:
    - name: type
      type: enum
      options: ["primary", "default", "dashed", "text", "link"]
      default: "default"
      description: "按钮类型"
      example: "primary"

    - name: size
      extends: common_props.size

    - name: danger
      type: boolean
      default: false
      description: "是否危险按钮"

    - name: ghost
      type: boolean
      default: false
      description: "是否幽灵按钮"

    - name: block
      type: boolean
      default: false
      description: "是否块级按钮"

    - name: disabled
      type: boolean
      default: false
      description: "是否禁用"

    - name: loading
      type: [boolean, object]
      default: false
      description: "是否加载中"

    - name: shape
      type: enum
      options: ["default", "circle", "round"]
      default: "default"
      description: "按钮形状"

    - name: icon
      type: ReactNode
      description: "图标组件"

    - name: href
      type: string
      description: "点击跳转地址"

  events:
    - name: onClick
      type: function
      params: ["event"]
      description: "点击事件"

  example: |
    ```jsx
    <Button 
      type="primary" 
      size="large"
      onClick={() => console.log('clicked')}
    >
      主要按钮
    </Button>
    ```

- name: Modal
  description: "模态对话框"
  import: "import { Modal } from 'antd';"

  props:
    - name: title
      type: [string, ReactNode]
      description: "对话框标题"

    - name: open
      type: boolean
      default: false
      description: "是否可见"

    - name: width
      type: [string, number]
      default: 520
      description: "对话框宽度"

    - name: confirmLoading
      type: boolean
      default: false
      description: "确认按钮加载中"

    - name: footer
      type: [ReactNode, null]
      description: "自定义底部内容"

    - name: maskClosable
      type: boolean
      default: true
      description: "点击蒙层是否关闭"

    - name: centered
      type: boolean
      default: false
      description: "是否垂直居中"

  events:
    - name: onOk
      type: function
      description: "点击确定回调"

    - name: onCancel
      type: function
      description: "点击取消回调"

  methods:
    - name: Modal.confirm
      description: "确认对话框"
      params:
        - name: title
          type: string
        - name: content
          type: string
        - name: onOk
          type: function

  example: |
    ```jsx
    const [open, setOpen] = useState(false);
    
    <Modal
      title="提示"
      open={open}
      onOk={() => setOpen(false)}
      onCancel={() => setOpen(false)}
    >
      <p>对话框内容</p>
    </Modal>
    ```

- name: Form
  description: "表单组件"
  import: "import { Form, Input, Button } from 'antd';"

  props:
    - name: form
      type: object
      description: "经Form.useForm()创建的form实例"

    - name: layout
      type: enum
      options: ["horizontal", "vertical", "inline"]
      default: "horizontal"
      description: "表单布局"

    - name: labelCol
      type: object
      description: "标签布局"
      example: { span: 6 }

    - name: wrapperCol
      type: object
      description: "控件布局"
      example: { span: 14 }

    - name: initialValues
      type: object
      description: "初始值"

    - name: onFinish
      type: function
      params: ["values"]
      description: "提交成功回调"

    - name: onFinishFailed
      type: function
      params: ["errorInfo"]
      description: "提交失败回调"

  example: |
    ```jsx
    const [form] = Form.useForm();
    
    <Form
      form={form}
      onFinish={(values) => console.log(values)}
    >
      <Form.Item
        label="用户名"
        name="username"
        rules={[{ required: true }]}
      >
        <Input />
      </Form.Item>
      
      <Form.Item>
        <Button type="primary" htmlType="submit">
          提交
        </Button>
      </Form.Item>
    </Form>
    ```