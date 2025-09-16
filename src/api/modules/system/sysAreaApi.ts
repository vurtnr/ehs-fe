import { defHttp } from '/@/utils/http/axios';

enum Api {
  fetchList = '/system/sysArea/selectSysAreaWithPage',
  selectSysAreaWithTree = '/system/sysArea/selectSysAreaWithTree',
}

export function fetchList(params?: object) {
  return defHttp.get({ url: Api.fetchList, params: params });
}

export function selectSysAreaWithTree(params?: object) {
  return defHttp.get({ url: Api.selectSysAreaWithTree, params: params });
}
