import { defHttp } from '/@/utils/http/axios';
import { Menu } from './model';

enum Api {
  fetchList = '/system/sysMenu/selectSysMenuWithPage',
  addObj = '/system/sysMenu/addSysMenu',
  editObj = '/system/sysMenu/updateSysMenu',
  removeObj = '/system/sysMenu/removeSysMenu',
  viewObj = '/system/sysMenu/getSysMenu',
  selectSysMenuWithTree = '/system/sysMenu/selectSysMenuWithTree',
  selectSysMenuAndExcludeNodeWithOptionTree = '/system/sysMenu/selectSysMenuAndExcludeNodeWithOptionTree',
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

export function selectSysMenuWithTree(params?: object) {
  return defHttp.get<Menu[]>({ url: Api.selectSysMenuWithTree, params: params });
}

export function selectSysMenuAndExcludeNodeWithOptionTree(params?: object) {
  return defHttp.get({ url: Api.selectSysMenuAndExcludeNodeWithOptionTree, params: params });
}
