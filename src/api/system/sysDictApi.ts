import { defHttp } from '/@/utils/http/axios';
import { DictListModel } from './model';
import { useI18n } from '/@/hooks/web/useI18n';

enum Api {
  fetchList = '/system/sysDict/selectSysDictWithPage',
  addObj = '/system/sysDict/addSysDict',
  editObj = '/system/sysDict/updateSysDict',
  removeObj = '/system/sysDict/removeSysDict',
  viewObj = '/system/sysDict/getSysDict',
  exportList = '/system/sysDict/exportSysDict',
  refreshSysDictCache = '/system/sysDict/refreshSysDictCache',
  getAllAccDict = '/system/accDict/all', //获取所有字典
  selectDictModelWithList = '/system/sysDict/selectDictModelWithList',
}

export interface AccAllDict {
  acc_type: Record<string, string>;
  influence: Record<string, string>;
  injured: Record<string, string>;
  level: Record<string, string>;
  loss: Record<string, string>;
  manager_flaw: Record<string, string>;
  unsafe_act: Record<string, string>;
  unsafe_env: Record<string, string>;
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

export function refreshSysDictCache(params?: object) {
  return defHttp.post({ url: Api.refreshSysDictCache, params: params });
}

export function getAllAccDict() {
  return defHttp.post<AccAllDict>({ url: Api.getAllAccDict });
}

export async function selectDictModelWithList(params?: object) {
  const { t } = useI18n();
  const res = await defHttp.get<DictListModel[]>({
    url: Api.selectDictModelWithList,
    params: params,
  });
  return new Promise<DictListModel[]>((resolve) => {
    resolve(res.map((item) => ({ label: t(item.label), value: item.value })));
  });
}
