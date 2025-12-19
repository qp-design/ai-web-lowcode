import {combine} from '@brushes/component-core';
import Materials from '@brushes/lowcode-component-ui/components';
import {
  AddCartComponentSettings,
  AddressItemComponentSettings,
  DescriptionComponentSettings,
  InquiryComponentSettings,
  OrderItemComponentSettings, TableComponentSettings,
} from '@brushes/component-setting';
import {TypeComponent} from '../types';
import * as ServiceComponent from "@brushes/lowcode-component-ui/service";
import * as OperateComponent from '@brushes/lowcode-component-ui/operate';

const mine : Array<TypeComponent> = [
  {
    name: 'AI组件',
    icon: 'icon-caozuojilu',
    Component: OperateComponent['AIComponent'],
    setting: {
      props: {
        description: '暂无收货地址',
        callbackName: 'addressQueryRetry',
        storeKey: 'addressStore',
        openKey: 'addressOpen',
      },
      related: {
        settings: AddressItemComponentSettings,
      },
    }
  },
  {
    name: '左侧栏目导航',
    icon: 'icon-caozuojilu',
    Component: ServiceComponent['MenuComponent'],
    setting: {
      props: {
        description: '暂无收货地址',
        callbackName: 'addressQueryRetry',
        storeKey: 'addressStore',
        openKey: 'addressOpen',
      },
      related: {
        settings: AddressItemComponentSettings,
      },
    }
  },
  {
    name: '表格组件',
    icon: 'icon-caozuojilu',
    Component: ServiceComponent['TableComponent'],
    setting: {
      props: {
        dataPath: '',
        ROWKEYY: 'id',
        providerNum: '',
        consumeNum: '',
        columns: [],
        type: '',
        storeKey: '_skuInfo',
        height: 400,
        expandable: false
      },
      related: {
        settings: TableComponentSettings,
      },
    }
  },
  {
    name: '描述列表',
    icon: 'icon-caozuojilu',
    Component: ServiceComponent['DescriptionComponent'],
    setting: {
      props: {
        listConfig: [],
        title: '订单信息',
      },
      related: {
        settings: DescriptionComponentSettings,
      },
    }
  },
  {
    name: '订单详情商品卡片',
    icon: 'icon-caozuojilu',
    Component: ServiceComponent['OrderGoodItem'],
    setting: {
      props: {
        description: '暂无收货地址',
        callbackName: 'addressQueryRetry',
        storeKey: 'addressStore',
        openKey: 'addressOpen',
      },
      related: {
        settings: AddressItemComponentSettings,
      },
    }
  },
  {
    name: '加入购物车',
    icon: 'icon-caozuojilu',
    Component: Materials['AddCartComponent'],
    setting: {
      props: {
        type: 'default',
        text: '加入购物车',
        car: {}
      },
      related: {
        settings: AddCartComponentSettings,
      },
    }
  },
  {
    name: '物流轨迹',
    icon: 'icon-caozuojilu',
    Component: ServiceComponent['ExpressComponent'],
    setting: {
      props: {

      },
      related: {
        settings: OrderItemComponentSettings,
      },
    }
  },
  {
    name: '添加询价单',
    icon: 'icon-caozuojilu',
    Component: ServiceComponent['AddInquiryComponent'],
    setting: {
      props: {

      },
      related: {
        settings: InquiryComponentSettings,
      },
    }
  },
  {
    name: '添加询价单商品',
    icon: 'icon-caozuojilu',
    Component: ServiceComponent['AddInquiryDialogComponent'],
    setting: {
      props: {

      },
      related: {
        settings: InquiryComponentSettings,
      },
    }
  },
]

combine(mine)
export default mine;
