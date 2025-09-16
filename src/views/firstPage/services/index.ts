import { defHttp } from '/@/utils/http/axios';

export interface EchartsList {
  lineData?: Array<number>;
  xData?: Array<string>;
  data?: Array<number>;
  type?: string;
}

export interface GetTypeCountData {
  normal: 0;
  emergency: 0;
  critical: 0;
}

export interface GetTroubleTypeData {
  other: 0;
  chemicals: 0;
  electric: 0;
  firefighting: 0;
  machine: 0;
  safe: 0;
  energy: 0;
  healthy: 0;
  sign: 0;
  humanMachine: 0;
  ppe: 0;
  highRisk: 0;
  special: 0;
  loto: 0;
}

export interface GetReportCountData {
  todayReport: number;
  monthReport: number;
  yearReport: number;
  completeReport: number;
  unfinishedReport: number;
  yearComplete: number;
}

export interface GetMounthCountData {
  additionalProp1?: Object;
  additionalProp2?: Object;
  additionalProp3?: Object;
}

export interface GetDepartmentCountData {
  additionalProp1?: number;
  additionalProp2?: number;
  additionalProp3?: number;
}

export interface GetCloseTimeCountData {
  notClosedPercentage?: number;
  closeOnSchedulePercentage?: number;
  deferredClosurePercentage?: number;
}

export interface GetAreaCountData {
  orgName?: string;
  num?: number;
}

export interface GetLatAndLngData {
  id?: 0;
  longitude?: string;
  latitude?: string;
  city?: string;
}

export interface List {
  value: number;
  name: string;
}

export interface orgItem {
  baseId: number;
  base: string;
}

interface Role {
  id: number;
  roleCode: string;
  roleName: string;
  dataScope: string;
}

export interface GetUserInfoAndLoginData {
  userDepts: [
    {
      deptName: string;
      deptId: string;
    },
  ];
  empno: string;
  userid: string;
  email: string;
  username: string;
  realname: string;
  permissions: Array<string>;
  routePath: Array<string>;
  saTokenInfo: {
    tokenName: string;
    tokenValue: string;
    isLogin: boolean;
    loginId: Object;
    loginType: string;
    tokenTimeout: number;
    sessionTimeout: number;
    tokenSessionTimeout: number;
    tokenActivityTimeout: number;
    loginDevice: string;
    tag: string;
  };
  roles: Array<string>;
  role: Array<Role>;
  orgRole:Recordable[];
  tokenValue: string;
  avatar: string;
  homePath: string;
  tenantId: number;
  tenantName: string;
  weChatAccessToken: string;
  authAccessToken: string;
  orgVos: Array<orgItem>;
  ehsFlag: boolean;
}

enum Api {
  getTypeCount = '/system/index/getTypeCount', // 隐患-类型分布统计饼图
  getReportCount = '/system/index/getReportCount', // 隐患-上报分布统计
  getMouthCount = '/system/index/getMouthCount', // 隐患-月份分布统计
  getDepartmentCount = '/system/index/getDepartmentCount', // 隐患-部门区域分布统计
  getCloseTimeCount = '/system/index/getCloseTimeCount', // 隐患-关闭时间饼图
  getAreaCount = '/system/index/getAreaCount', // 隐患-区域分布统计
  getLatitudeAndLongitude = '/system/index/getLatitudeAndLongitude', // 隐患-地图统计
  getIndexChart = '/system/index/getIndexChart',

  getUserInfoAndLogin = '/system/getUserInfoAndLogin', // 获取accessToken,并返回登录的用户信息
  refreshToken = '/system/refreshToken', // 刷新accessToken
  testLogin = '/system/testLogin', // 测试登录
  testLoginycl = '/system/testLoginycl', // 测试登录
  getUserInfoTemporary = '/system/getUserInfoTemporary', // 测试登录
  exportIndexChart = '/system/index/exportIndexChart', //首页图表导出
  getTenantList = '/system/getTenantList', //查看BU列表
  changeTenant = '/system/changeTenant', //切换BU
}

export function getTypeCount(params: {
  base?: number | string;
  startTime: string;
  endTime: string;
  baseName?: string;
}) {
  return defHttp.post<GetTypeCountData>({ url: `${Api.getTypeCount}`, params });
}

export function getReportCount(params: { id?: number | string }) {
  return defHttp.get<GetReportCountData>({ url: `${Api.getReportCount}`, params });
}

export function getMouthCount(params: {
  base?: number | string;
  startTime: string;
  endTime: string;
  baseName?: string;
}) {
  return defHttp.post<GetMounthCountData>({ url: `${Api.getMouthCount}`, params });
}

export function getDepartmentCount(params: {
  base?: number | string;
  startTime: string;
  endTime: string;
  baseName?: string;
}) {
  return defHttp.post<GetDepartmentCountData>({ url: `${Api.getDepartmentCount}`, params });
}

// 首页图表查询
export function getIndexChart(params: {
  base?: number | string;
  startTime: string;
  endTime: string;
  baseName?: string;
}) {
  return defHttp.post({ url: `${Api.getIndexChart}`, params });
}

export function getCloseTimeCount(params: {
  base?: number | string;
  startTime: string;
  endTime: string;
  baseName?: string;
}) {
  return defHttp.post<GetCloseTimeCountData>({ url: `${Api.getCloseTimeCount}`, params });
}

export function getAreaCount(params: {
  base?: number | string;
  startTime: string;
  endTime: string;
  baseName?: string;
}) {
  return defHttp.post<GetAreaCountData>({ url: `${Api.getAreaCount}`, params });
}

export function getLatitudeAndLongitude() {
  return defHttp.get<Array<GetLatAndLngData>>({ url: `${Api.getLatitudeAndLongitude}` });
}

export function getUserInfoAndLogin(params: { code: string }) {
  return defHttp.get<GetUserInfoAndLoginData>(
    { url: `${Api.getUserInfoAndLogin}`, params },
    { joinParamsToUrl: false },
  );
}

export function refreshToken() {
  return defHttp.post({ url: `${Api.refreshToken}` });
}

export function testLogin() {
  return defHttp.get({ url: `${Api.testLogin}` });
}
export function testLoginycl() {
  return defHttp.get({ url: `${Api.testLoginycl}` });
}
export function getUserInfoTemporary() {
  return defHttp.get({ url: `${Api.getUserInfoTemporary}` });
}
export function exportIndexChart(params: {
  export: number;
  startTime?: string;
  endTime?: string;
  base: number;
  baseName: string;
}) {
  return defHttp.request({
    url: Api.exportIndexChart,
    method: 'post',
    responseType: 'blob',
    params,
  });
}
export function getTenantList() {
  return defHttp.get({ url: `${Api.getTenantList}` });
}
export function changeTenant(params: { tenantId: number }) {
  return defHttp.get({ url: `${Api.changeTenant}`, params });
}
