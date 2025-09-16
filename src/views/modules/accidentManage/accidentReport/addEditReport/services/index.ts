import { defHttp } from '/@/utils/http/axios';
enum Api {
  accDict = '/system/accDict/all',
  queryAllReport = '/system/base/queryAllReport',
  saveAccidentReport = '/system/base/saveAccidentReport', //提交
  saveDraft = '/system/draft/saveDraft', //保存草稿
  queryDraft = '/system/draft/queryDraft', //查询草稿
  queryReportById = '/system/base/queryReportById', //根据id和no查询草稿
  uploadVideo = '/system/common/uploadVideo', //上传视频
  uploadAttachment = '/system/common/uploadAttachment', //上传附件
  getConsignee = '/system/base/getConsignee',
  queryDraftById = '/system/draft/queryDraftById', //根据id查询草稿
  getBaseAuthor = '/system/base/getBaseAuthor', //事故当前角色基地
}
export function getAccDict() {
  return defHttp.post({ url: Api.accDict });
}

export function getQueryAllReport() {
  return defHttp.get({ url: Api.queryAllReport });
}

export function getSaveAccidentReport(params) {
  return defHttp.post({ url: Api.saveAccidentReport, params: params });
}

export function getSaveDraft(params) {
  return defHttp.post({ url: Api.saveDraft, params: params });
}

export function getQueryDraft(params) {
  return defHttp.post({ url: Api.queryDraft, params: params });
}

export function getQueryReportById(params) {
  return defHttp.get({ url: Api.queryReportById, params: params });
}

// 上传附件
export function reportBatch(params) {
  return defHttp.post({ url: Api.uploadAttachment, params });
}

export function getConsignee(params) {
  return defHttp.post({ url: Api.getConsignee, params: params });
}

export function getQueryDraftById(params) {
  return defHttp.get({ url: Api.queryDraftById, params: params });
}

export function getBaseAuthor() {
  return defHttp.post({ url: Api.getBaseAuthor });
}
