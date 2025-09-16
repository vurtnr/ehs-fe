import { defHttp } from '/@/utils/http/axios';

enum Api {
  fetchList = '/system/sysConfig/selectSysConfigWithPage',
  addObj = '/system/sysConfig/addSysConfig',
  editObj = '/system/sysConfig/updateSysConfig',
  removeObj = '/system/sysConfig/removeSysConfig',
  viewObj = '/system/sysConfig/getSysConfig',
  exportList = '/system/sysConfig/exportSysConfig',
  refreshSysConfigCache = '/system/sysConfig/refreshSysConfigCache',
  countExjob = '/tsDataExjob/countExjob',
  queryExpertList = '/tsDataExjob/queryExpertList',
  downLoadTsData = '/tsDataExjob/downLoadTsData',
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
export function countExjob() {
  return defHttp.get({ url: Api.countExjob });
}

export function queryExpertList() {
  return defHttp.get({ url: Api.queryExpertList });
}
export function downLoadTsData(params: { id: number }) {
  return defHttp.get({ url: Api.downLoadTsData, params });
}
export function exportList(params?: object) {
  return defHttp.request(
    { url: Api.exportList, params: params, method: 'get', responseType: 'blob' },
    { isReturnNativeResponse: true },
  );
}

export function refreshSysConfigCache(params?: object) {
  return defHttp.post({ url: Api.refreshSysConfigCache, params: params });
}
