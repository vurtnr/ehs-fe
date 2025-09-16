import { defHttp } from '/@/utils/http/axios';
enum Api {
  getChart = '/system/base/getChart',
  queryReportById = '/system/report/queryReportById',
}
export interface Chartes {
  baseName?: string;
  corpName?: string;
  startTime?: string;
  endTime?: string;
}

export function getChart(params?: Chartes) {
  return defHttp.post({ url: Api.getChart, params });
}

export function queryReportByIdes(params: { id: number }) {
  return defHttp.get({ url: Api.queryReportById, params });
}
