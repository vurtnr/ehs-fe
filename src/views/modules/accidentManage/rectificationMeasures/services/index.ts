import { defHttp } from '/@/utils/http/axios';

enum Api {
  queryCorrectList = '/system/correct/queryCorrectList', //添加查询整改措施列表
  queryByType = '/system/accDict/all', //获取所有字典
  queryCorrectById = '/system/correct/queryCorrectById', //获取所有字典
  queryCorrectOpr = '/system/correctOpr/queryCorrectOpr', //获取责任人
  oprComplete = '/system/base/oprComplete', //完成
  oprVerify = '/system/base/oprVerify', //完成
  saveImg = '/system/common/saveImg', //上传图片
  uploadVideo = '/system/common/uploadVideo', //上传视频
  uploadAttachment = '/system/common/uploadAttachment', //上传附件
}

export function queryCorrectList(params) {
  return defHttp.get({ url: Api.queryCorrectList, params });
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

export function uploadVideo(params, _name) {
  return defHttp.post({ url: Api.uploadVideo + '?name=' + _name, params });
}

export function uploadAttachment(params) {
  return defHttp.post({
    url: Api.uploadAttachment,
    params,
  });
}
