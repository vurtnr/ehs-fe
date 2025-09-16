import { defHttp } from '/@/utils/http/axios';

enum Api {
  fetchList = '/system/sysDictItem/selectSysDictItemWithPage',
  addObj = '/system/sysDictItem/addSysDictItem',
  editObj = '/system/sysDictItem/updateSysDictItem',
  removeObj = '/system/sysDictItem/removeSysDictItem',
  viewObj = '/system/sysDictItem/getSysDictItem',
  exportList = '/system/sysDictItem/exportSysDictItem',
}

export function fetchList(params?: object) {
  return defHttp.get({ url: Api.fetchList, params: params });
}

export function addObj(params?: object) {
  return defHttp.post({ url: Api.addObj, params: params });
}

export function editObj(params?: object) {
  return defHttp.post({ url: Api.editObj, params: params });
}

export function removeObj(params?: object) {
  return defHttp.post({ url: Api.removeObj, params: params }, { joinParamsToUrl: true });
}

export function viewObj(params?: object) {
  return defHttp.get({ url: Api.viewObj, params: params });
}

export function exportList(params?: object) {
  return defHttp.request(
    { url: Api.exportList, params: params, method: 'get', responseType: 'blob' },
    { isReturnNativeResponse: true },
  );
}
