import { defHttp } from '/@/utils/http/axios';

enum Api {
  selectDeviceDiceItem = '/device/deviceSub/selectDeviceDictItem', //设备管理字典项
}

// 字典参数
interface DictParams {
  dictCode: string;
  dictName: string;
}

export interface DictResponseData {
  dictItemCode: string;
  dictItemName: string;
}

// 查询字典项
export function selectDeviceDiceItem(params: DictParams) {
  return defHttp.get<Array<{ dictItemCode: string; dictItemName: string }>>({
    url: Api.selectDeviceDiceItem,
    params,
  });
}
