import { defHttp } from '/@/utils/http/axios';
import { UploadFileParams } from '/#/axios';
import { getAppEnvConfig } from '/@/utils/env';
const { VITE_GLOB_API_URL } = getAppEnvConfig();
import { useUserStore } from '/@/store/modules/user';
enum Api {
  accidentReportList = '/system/base/queryReport', // 条件查询事故/事件上报列表
  getOrg = '/hidden/danger/getOrg', // 获取组织 基地 厂区 车间
  exportAcc = '/system/base/exportAcc', //事故/事件列表导出
  exportAccBase = '/system/base/exportAccBase', //事故/事件详情
  queryByType = '/system/accDict/all', //获取所有字典
  queryReportById = '/system/base/queryReportById', //根据id查询事故/事件报告
  queryLog = '/system/log/queryLog', //根据id查询事故/事件日志
  oprApproved = '/system/base/oprApproved', //审批
  countDraft = '/system/draft/countDraft', //审批
  getConsignee = '/system/base/getConsignee', // 被通知人
  uploadVideo = '/system/common/uploadVideo', //上传视频
  uploadAttachment = '/system/common/uploadAttachment', //上传附件
  getUserByEmplid = '/system/user/getUserByEmplid', // 查询雇佣方
  saveDraft = '/system/draft/saveDraft', //保存草稿
  getDeptLeader = '/system/user/getDeptLeader', // 上级审核人
  queryDraftById = '/system/draft/queryDraftById',
  saveAttachment = '/system/attachment/saveAttachment', //事故/事件附件上传
  queryPreReportByCode = '/system/report/queryReportById', //事故/事件附件上传
  exportAccBaseShot = '/system/base/exportAccBaseShot', //生成事故简报
  counterSign = '/system/base/counterSign', //加签
  nextVal = '/system/flowTask/nextVal', //查询下一节点审批人
  selectOrgUserByOrgId = '/system/org/selectOrgUserByOrgId',
  lostTimeAdd = '/system/lostTime/add', //新增损工工时
  lostTimeUpdate = '/system/lostTime/update', //编辑损工工时
  lostTimeDelete = '/system/lostTime/delete', //编辑损工工时
  lostTimeQuery = '/system/lostTime/query', //查询损工工时
  getCorp = '/system/home/getCorp', //企业信息
  updateApprover2 = '/system/flowTask/updateApprover2', //修改下一节点审批人
}

export interface ReportBase {
  reportId: string;
  createInfo?: string;
  createTime?: string;
  stat?: number;
  corpName?: string;
}

export interface ConsigneeParams {
  buId: string;
  baseId: string;
  factId: string;
  levelEnum: number;
  partyId: string;
}

export interface ReportBatchObj {
  fail?: Number;
  importResults?: Array<object>;
  success?: Number;
}

export interface FileItem {
  title?: string;
  url?: string;
  createInfo?: string;
  key?: string;
}

export function lostTimeQuery(params: { accBaseId: number }) {
  return defHttp.get({ url: Api.lostTimeQuery, params });
}

export function lostTimeAdd(params) {
  return defHttp.post({ url: Api.lostTimeAdd, params });
}

export function lostTimeDelete(params) {
  return defHttp.get({ url: Api.lostTimeDelete, params });
}

export function lostTimeUpdate(params) {
  return defHttp.post({ url: Api.lostTimeUpdate, params });
}

export function getAccidentReportList(params) {
  return defHttp.post({ url: Api.accidentReportList, params });
}

export function updateApprover2Api(params){
  return defHttp.post({ url: Api.updateApprover2, params });
}

export function getOrg(params) {
  return defHttp.post({ url: Api.getOrg, params });
}

export function exportAcc(params) {
  return defHttp.request({
    url: Api.exportAcc,
    method: 'post',
    responseType: 'blob',
    params,
  });
}

export function exportAccBase(params) {
  return defHttp.request({
    url: Api.exportAccBase,
    method: 'post',
    responseType: 'blob',
    params,
  });
}

export function exportAccBaseShot(params) {
  return defHttp.request({
    url: Api.exportAccBaseShot,
    method: 'post',
    responseType: 'blob',
    params,
  });
}

export function queryByType(params) {
  return defHttp.post({ url: Api.queryByType, params });
}

export function queryReportById(params: { id: number; no?: string }) {
  return defHttp.get({ url: Api.queryReportById, params });
}

export function queryPreReportByCode(params: { id: number; no?: string }) {
  return defHttp.get({ url: Api.queryPreReportByCode, params });
}

export function queryLog(params) {
  return defHttp.get({ url: Api.queryLog, params });
}

export function oprApproved(params) {
  return defHttp.post({ url: Api.oprApproved, params });
}

export function counterSign(params) {
  return defHttp.post({ url: Api.counterSign, params });
}

export function countDraft(params) {
  const useStore = useUserStore();
  params.createBy = useStore.getUserInfo.empno.toString();
  return defHttp.get({ url: Api.countDraft, params });
}

export function uploadAttachment(params) {
  return defHttp.post({
    url: Api.uploadAttachment,
    params,
  });
}

export function getConsignee(params: ConsigneeParams) {
  return defHttp.post<Array<string>>({ url: Api.getConsignee, params });
}

// 上传附件
export function reportBatch(params, accId?: string) {
  return defHttp.post({ url: Api.uploadAttachment + '?accId=' + accId, params });
}

//上传视频
export function uploadApi(
  params: UploadFileParams,
  onUploadProgress: (progressEvent: ProgressEvent) => void,
) {
  return defHttp.uploadFile(
    {
      url: VITE_GLOB_API_URL + Api.uploadVideo,
      onUploadProgress,
    },
    params,
  );
}
export function getUserByEmplid(params: { emplid: string }) {
  return defHttp.get({ url: Api.getUserByEmplid, params });
}

export function getSaveDraft(params) {
  return defHttp.post({ url: Api.saveDraft, params: params });
}

export function getDeptLeader(params: { emplid: string }) {
  return defHttp.get({ url: Api.getDeptLeader, params });
}

// 获取EHS分配人和基地负责人
export function selectOrgUserByOrgId(params) {
  return defHttp.get({ url: `${Api.selectOrgUserByOrgId}`, params });
}

export function queryDraftById(params: { id: number }) {
  return defHttp.get({ url: Api.queryDraftById, params });
}

export function saveAttachment(params) {
  return defHttp.post({ url: Api.saveAttachment, params: params });
}

export function nextVal(params: { flowTaskId: number }) {
  return defHttp.get({ url: Api.nextVal, params });
}

export function getCorp() {
  return defHttp.get({ url: Api.getCorp });
}
