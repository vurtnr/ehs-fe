import { defHttp } from '/@/utils/http/axios';

enum Api {
  queryCorrectList = '/system/correct/queryCorrectList', //添加查询整改措施列表
  queryByType = '/system/accDict/all', //获取所有字典
  queryCorrectById = '/system/correct/queryCorrectById', //获取所有字典
  queryCorrectOpr = '/system/correctOpr/queryCorrectOpr', //获取责任人
  oprComplete = '/system/base/oprComplete', //完成
  oprVerify = '/system/base/oprVerify', //完成
  saveImg = '/system/common/saveImg', //上传图片
  uploadPic = '/system/common/uploadPic', //上传视频
  uploadAttachment = '/system/common/uploadAttachment', //上传附件
  exportWithCondition = '/hidden/danger/exportWithCondition', //事故/事件初报导出
  getOrg = '/hidden/danger/getOrg', // 获取所有基地
  savePreReport = '/system/report/saveReport', // 上报初报
  queryPreReportList = '/system/report/queryReportList', // 初报列表
  queryPreReportById = '/system/report/queryReportById', // 初报详情
  exportPreReport = '/system/report/exportReport', // 导出报告列表
  closeReport = '/system/report/closeReport', // 关闭初报
}

export function queryCorrectList(params) {
  return defHttp.get({ url: Api.queryCorrectList, params });
}

export function queryPreReportById(params) {
  return defHttp.get({ url: Api.queryPreReportById, params });
}

export function queryPreReportList(params) {
  return defHttp.get({ url: Api.queryPreReportList, params });
}

export function queryByType(params: { type: number }) {
  return defHttp.post({ url: Api.queryByType, params }, { joinParamsToUrl: true });
}

export function queryCorrectById(params) {
  return defHttp.get({ url: Api.queryCorrectById, params });
}

export function queryCorrectOpr(params) {
  return defHttp.get({ url: Api.queryCorrectOpr, params });
}

export function oprComplete(params) {
  return defHttp.post({ url: Api.oprComplete, params });
}

export function oprVerify(params) {
  return defHttp.post({ url: Api.oprVerify, params });
}

export function uploadImage(params) {
  return defHttp.post({ url: Api.saveImg, params });
}

export function uploadPic(params, _name) {
  return defHttp.post({ url: Api.uploadPic + '?name=' + _name, params });
}

export function uploadAttachment(params) {
  return defHttp.post({
    url: Api.uploadAttachment,
    params,
  });
}

export function exportWithCondition(params) {
  return defHttp.request({
    url: Api.exportWithCondition,
    method: 'post',
    responseType: 'blob',
    params,
  });
}

export function getOrg(params) {
  return defHttp.post({ url: Api.getOrg, params });
}

export function savePreReport(params) {
  return defHttp.post({
    url: Api.savePreReport,
    params,
  });
}

export function exportPreReport(params) {
  return defHttp.request({
    url: Api.exportPreReport,
    method: 'post',
    responseType: 'blob',
    params,
  });
}

export function closeReport(params) {
  return defHttp.post({
    url: Api.closeReport,
    params,
  });
}
