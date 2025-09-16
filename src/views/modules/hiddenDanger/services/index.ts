import { defHttp } from '/@/utils/http/axios';

enum Api {
  selectDeviceParent = '/device/deviceSub/selectDeviceParent', // 查询父级设备
  queryDeviceSubDetail = '/device/deviceSub/queryDeviceSubDetails/', // 查询设备详情
  testConnect = '/device/deviceModbus/testConnect', // 测试链接
  addDevice = '/device/deviceSub/addDevice', // 新增设备
  removeDevice = '/device/deviceSub/removeDevice', // 删除设备
  editeDevice = '/device/deviceSub/updateSysDept', // 修改设备
  selectBaseName = '/device/deviceOrg/selectBaseName', // 查询场站
  getDeviceNo = '/device/deviceSub/getDeviceNo', //设备编号
  info = '/hidden/danger/info', // 查询隐患详情
  listWithCondition = '/hidden/danger/listWithCondition', // 分页查询隐患
  reject = '/hidden/danger/reject', // 隐患驳回
  close = '/hidden/danger/close', // 隐患关闭
  verify = '/hidden/danger/verify', // 隐患认证
  complete = '/hidden/danger/complete', // 隐患完成
  assign = '/hidden/danger/assign', // 隐患指派
  verifyBatch = '/hidden/danger/verifyBatch', // 隐患批量验证
  rejectBatch = '/hidden/danger/rejectBatch', // 隐患批量驳回
  completeBatch = '/hidden/danger/completeBatch', // 隐患批量完成
  assignBatch = '/hidden/danger/assignBatch', // 隐患批量指派
  getOrg = '/hidden/danger/getOrg', // 获取组织
  getBase = '/system/index/getBase', //首页下拉基地选项
  report = '/hidden/danger/mangerReport', // 单条隐患上报
  hiddenDangerTemplateDownload = '/hidden/danger/hiddenDangerTemplateDownload', // 隐患批量模板下载
  reportBatch = '/hidden/danger/reportBatch', // 隐患批量上传
  exportWithCondition = '/hidden/danger/exportWithCondition', //隐患列表导出
  queryByType = '/system/bannerMenu/queryByType', //隐患类型和风险等级获取
  queryAssignInfo = '/hidden/danger/queryAssignInfo', //二次指派信息查询
  operatorInformation = '/hidden/danger/operatorInformation', //获取隐患操作员信息
  getDeptLeader = '/system/user/getDeptLeader', // 获取被指派人上级主管 
  getWebEdit = '/hidden/danger/webEdit',//隐患编辑
  reportAgin = '/hidden/danger/reportAgin',//隐患驳回编辑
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
  baseName?: string;
  type?: string;
  itemNo?: string;
  subName?: string;
  parentName?: string;
}
interface WebEdit {
  id?: number,
  hiddenDangerNo?: string,
  base?: number,
  factoryArea?: number,
  workshop?: number,
  location?: string,
  description?: string,
  consequence?: string,
  imgIds?: string,
  informant?: string,
  department?: string,
  state?: string,
  checkType?: string
}

// 查询设备详情
export function queryDeviceSubDetail(id: string) {
  return defHttp.get({ url: `${Api.queryDeviceSubDetail}${id}` });
}
// 查询场站
export function selectBaseName() {
  return defHttp.get({ url: Api.selectBaseName });
}

// 查询父级设备
export function selectDeviceParent(params?: { parentName: string }) {
  return defHttp.get({ url: Api.selectDeviceParent, params });
}

// 测试连接
export function checkIpAddress(params: CheckParams) {
  return defHttp.get({ url: Api.testConnect, params });
}

// 新增设备
export function addDevice(params: DeviceParams) {
  return defHttp.post({ url: Api.addDevice, params });
}

// 更新设备
export function updateDevice(params: DeviceParams) {
  return defHttp.post({ url: Api.editeDevice, params });
}

// 删除设备
export function removeDevice(params: { ids: string }) {
  return defHttp.post({ url: Api.removeDevice, params }, { joinParamsToUrl: true });
}

// 分页查询隐患列表
export function listWithCondition(params: SearchParams) {
  return defHttp.get({ url: Api.listWithCondition, params });
}

// 设备编号
export function getDeviceNo() {
  return defHttp.get({ url: Api.getDeviceNo });
}

// 查询隐患详情
export function info(params: { hiddenDangerNo: string }) {
  return defHttp.post({ url: Api.info, params });
}

// 隐患驳回
export function reject(params) {
  return defHttp.post({ url: Api.reject, params });
}

// 隐患验证
export function verify(params) {
  return defHttp.post({ url: Api.verify, params });
}

// 隐患完成
export function complete(params) {
  return defHttp.post({ url: Api.complete, params });
}

// 隐患指派
export function assign(params) {
  return defHttp.post({ url: Api.assign, params });
}

// 隐患批量验证
export function verifyBatch(params) {
  return defHttp.post({ url: Api.verifyBatch, params });
}

// 隐患批量驳回
export function rejectBatch(params) {
  return defHttp.post({ url: Api.rejectBatch, params });
}

// 隐患批量完成
export function completeBatch(params) {
  return defHttp.post({ url: Api.completeBatch, params });
}

// 隐患批量指派
export function assignBatch(params) {
  return defHttp.post({ url: Api.assignBatch, params });
}

// 隐患组织查询
export function getOrg(params) {
  return defHttp.post({ url: Api.getOrg, params });
}
// 隐患组织查询
export function getBase(params) {
  return defHttp.get({ url: Api.getBase, params });
}
// 单条隐患上报
export function report(params) {
  return defHttp.post({ url: Api.report, params });
}

// 隐患批量模板下载
export function hiddenDangerTemplateDownload() {
  return defHttp.request(
    { url: Api.hiddenDangerTemplateDownload, method: 'get', responseType: 'blob' },
    { isReturnNativeResponse: true },
  );
}

// 隐患
export function reportBatch(params) {
  return defHttp.post({ url: Api.reportBatch, params });
}

//隐患列表导出
export function exportWithCondition(params: any) {
  return defHttp.request({ url: Api.exportWithCondition, method: 'post', responseType: 'blob', params });
}

//隐患类型字典项
export function queryByType(params: { type: number,buOrgId:number }) {
  return defHttp.get({ url: Api.queryByType, params }, { joinParamsToUrl: true });
}
// 二次指派隐患查询
export function queryAssignInfo(params: { id: number }) {
  return defHttp.get({ url: Api.queryAssignInfo, params });
}
// 获取隐患操作员信息
export function operatorInformation(params: { id: number }) {
  return defHttp.get({ url: Api.operatorInformation, params }, { joinParamsToUrl: true });
}

// 隐患驳回
export function close(params) {
  return defHttp.post({ url: Api.close, params });
}
// 获取被指派人上级主管
export function getDeptLeader(params: { emplid: string }) {
  return defHttp.get({ url: Api.getDeptLeader, params });
}
// 隐患编辑
export function getWebEdit(params: WebEdit) {
  return defHttp.post({ url: Api.getWebEdit, params });
}
// 隐患编辑
export function reportAgin(params: WebEdit) {
  return defHttp.post({ url: Api.reportAgin, params });
}