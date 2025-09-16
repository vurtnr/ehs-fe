import { defHttp } from '/@/utils/http/axios';

enum Api {
  fetchList = '/system/sysDept/selectSysDeptWithPage',
  addObj = '/system/sysDept/addSysDept',
  editObj = '/system/sysDept/updateSysDept',
  removeObj = '/system/sysDept/removeSysDept',
  viewObj = '/system/sysDept/getSysDept',
  selectSysDeptWithTree = '/system/sysDept/selectSysDeptWithTree',
  selectSysDeptAndExcludeNodeWithOptionTree = '/system/sysDept/selectSysDeptAndExcludeNodeWithOptionTree',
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

export function selectSysDeptWithTree(params?: object) {
  return defHttp.get({ url: Api.selectSysDeptWithTree, params: params });
}

export function selectSysDeptAndExcludeNodeWithOptionTree(params?: object) {
  return defHttp.get({ url: Api.selectSysDeptAndExcludeNodeWithOptionTree, params: params });
}
