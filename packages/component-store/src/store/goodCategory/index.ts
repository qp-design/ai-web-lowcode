//@ts-nocheck
import { useEffect } from "react";
import { post } from "@brushes/request";
import { useModuleContext } from "@brushes/component-core";
import {get} from "lodash";

export const useGoodCategory = (
  label: string,
  api: string = "/web/rs/rsGoodsClass/queryGoodsClassTreeForBusStr.json",
  goodsClassName: string,
  goodsClassCode: string,
  path,
  lastCode
) => {
  const setModuleStore = useModuleContext((s) => s.setModuleStore);
  const cateList = useModuleContext((s) => s.moduleStore.cateList) || [];
  const breadList = useModuleContext((s) => s.moduleStore.breadList) || [];
  useEffect(() => {
    if (api) {
      classTreeCodeImpl();
    }
  }, [api, label, goodsClassName, goodsClassCode]);

  const implCate = (item: any) => {
    if (item.childList && item.childList.length > 0) {
      // 处理面包屑;
      setModuleStore({
        breadList: breadList.concat({
          label: item[goodsClassName],
          params: {
            goodsClassParentcode: item[goodsClassCode] || -1,
          },
          cateList: item.childList,
        }),
        params: {
          goodsClassParentcode: item[goodsClassCode],
          classtreeCode: "",
        },
        cateList: item.childList,
      });
    } else {
      //最多三级分类
      if (breadList.length > 3) {
        return;
      }
      setModuleStore({
        breadList: breadList.concat({
          label: item[goodsClassName],
          params: {
            classtreeCode: item[lastCode],
          },
          cateList: item.childList,
        }),
        params: { classtreeCode: item[lastCode] },
        cateList: [item],
      });
    }
  };

  const classTreeCodeImpl = async () => {
    try {
      let initArr = await post(api);

      if(path) {
        initArr = get(initArr, path);
      }

      setModuleStore({
        breadList: [
          {
            label,
            cateList: initArr,
          },
        ],
        // params: {},
        cateList: initArr,
      });
    } catch (err) {}
  };

  return {
    cateList,
    implCate,
  };
};
