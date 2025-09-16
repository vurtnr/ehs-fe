import { defHttp } from '/@/utils/http/axios';

enum Api {
  fetchList = '/system/sysLog/selectSysLogWithPage',
  viewObj = '/system/sysLog/getSysLog',
  exportSysLogList = '/system/sysLog/exportSysLogList',
  selectSysLogByName = '/system/sysLog/selectSysLogByName',
}

export function fetchList(params?: object) {
  return defHttp.get({ url: Api.fetchList, params: params });
}

export function viewObj(params?: object) {
  return defHttp.get({ url: Api.viewObj, params: params });
}

export function exportSysLogList(params?: {
  req?: string | undefined;
  startTime?: string;
  endTime?: string;
}) {
  return defHttp.post(
    { url: Api.exportSysLogList, params: params, responseType: 'blob' },
    { isReturnNativeResponse: true, joinParamsToUrl: true },
  );
}

export function selectSysLogByName(params: {
  req?: string | undefined;
  startTime: string;
  endTime: string;
}) {
  return defHttp.get({ url: Api.selectSysLogByName, params: params });
}
