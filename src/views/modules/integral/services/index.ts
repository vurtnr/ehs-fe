import { defHttp } from '/@/utils/http/axios';

enum Api {
  getScoreList='/system/scoreList/getScoreList', //查询积分列表
  getBaseNames = '/system/scoreList/getBaseNames', // 获取基地
  issuePointsInBulkTemplate = '/system/scoreList/issuePointsInBulkTemplate', // 批量模板下载
  issuePointsInBulk = '/system/scoreList/issuePointsInBulk', //批量发放积分
  getScoreLog = '/system/scoreList/getScoreLog', //积分日志查询
  issuePoints = '/system/scoreList/issuePoints', //列表上单个发放积分
  getPointsSummary = '/system/scoreList/getPointsSummary',//积分汇总
}

// 测试连接参数类型
interface CheckParams {
  host: string;
  port: string;
}

export interface DeviceParams {
  id?: number;
  orgId?: number;
  parentId?: number;
  subName?: string;
  itemNo?: string;
  brand?: string;
  model?: string;
  type?: number;
  protocol?: number;
  host?: string;
  port?: number;
  freq?: number;
  createTime?: string;
}

interface SearchParams {
  page: number;
  pageSize: number;
  realname?: string;
  userId?: string;
  deptName?: string;
  baseName?: string;
  // parentName?: string;
}

interface PointsSummary {
  startTime?: string;
  endTime?: string;
}

// 积分列表
export function getScoreList(params: SearchParams) {
  return defHttp.get({ url: Api.getScoreList, params });
}

// 基地查询
export function getBaseNames() {
  return defHttp.get({ url: Api.getBaseNames});
}

// 批量模板下载
export function issuePointsInBulkTemplate() {
  return defHttp.request(
    { url: Api.issuePointsInBulkTemplate, method: 'get', responseType: 'blob' },
    { isReturnNativeResponse: true },
  );
}

// 批量积分发放
export function issuePointsInBulk(params,type:number) {
  return defHttp.post({ url: `${Api.issuePointsInBulk}?type=${type}`, params });
}

// 积分日志
export function getScoreLog(params) {
  return defHttp.get({ url: Api.getScoreLog, params });
}

// 列表上积分发放
export function issuePoints(params) {
  return defHttp.post({ url: Api.issuePoints, params },{joinParamsToUrl:true});
}

// 积分汇总
export function getPointsSummary(params?: PointsSummary) {
  return defHttp.post({ url: Api.getPointsSummary, params });
}