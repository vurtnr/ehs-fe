import { defHttp } from '/@/utils/http/axios';

export interface InfoPagingData {
  startTime?: string;
  endTime?: string;
  publishBy?: string;
  infoState?: number;
  infoTitle?: string;
  infoContent?: string;
  current?: number;
  size?: number;
  id?: number;
}
export interface AddInfoData {
  infoId?: string;
  infoTitle?: string;
  infoContent?: string;
  infoState?: 0;
  id?: number;
  publishTime?: string;
  stateName?: string;
}
export interface AllPublishData {
  id: number;
  infoState: number;
}

export interface GetHomeInfosData {
  id: number;
  coverImgId: string;
  infoTitle: string;
  infoContent: string;
  publishTime: string;
}

export interface SelectInfoOneData extends GetHomeInfosData {
  infoId: string;
  imgUrls: Array<string>;
  infoState: number;
  publishBy: string;
}

enum Api {
  infoPaging = '/system/info/infoPaging', //资讯-分页列表
  batchRepealInfo = '/system/info/batchRepealInfo', //资讯-批量取消发布
  batchPublishInfo = '/system/info/batchPublishInfo', //资讯-批量发布
  selectInfoOne = '/system/info/selectInfoOne/', //资讯-资讯详情

  addInfo = '/system/info/addInfo', //资讯-添加资讯
  updateInfo = '/system/info/updateInfo', //资讯-编辑资讯
  publishInfo = '/system/info/publishInfo', //资讯-发布资讯
  repealInfo = '/system/info/repealInfo', //资讯-取消发布
  displayUserRealName = '/system/user/displayUserRealName', //发布人员
  getHomeInfos = '/system/info/getHomeInfos', //首页资讯
  uploadSingleFile = '/system/common/saveImg', //图片上传
  removeByIds = '/system/info/removeByIds', // 咨询删除
}

export function infoPaging(params: InfoPagingData) {
  return defHttp.get<Array<AddInfoData>>({ url: `${Api.infoPaging}`, params });
}

export function batchRepealInfo(params: Array<AllPublishData>) {
  return defHttp.post({ url: `${Api.batchRepealInfo}`, params });
}

export function batchPublishInfo(params: Array<AllPublishData>) {
  return defHttp.post({ url: `${Api.batchPublishInfo}`, params });
}

export function selectInfoOne(deviceId: number) {
  return defHttp.get<SelectInfoOneData>({ url: `${Api.selectInfoOne}${deviceId}` });
}

export function displayUserRealName() {
  return defHttp.get({ url: `${Api.displayUserRealName}` });
}

export function addInfo(params: AddInfoData) {
  return defHttp.post({ url: `${Api.addInfo}`, params });
}

export function publishInfo(params: { id: number; infoState: number }) {
  return defHttp.post({ url: `${Api.publishInfo}`, params });
  // , { joinParamsToUrl: true }
}

export function repealInfo(params: { id: number }) {
  return defHttp.post({ url: `${Api.repealInfo}`, params });
}

export function updateInfo(params: AddInfoData) {
  return defHttp.post({ url: `${Api.updateInfo}`, params });
}

export function getHomeInfos() {
  return defHttp.post<Array<GetHomeInfosData>>({ url: `${Api.getHomeInfos}` });
}

export function uploadSingleFile(params) {
  return defHttp.post({ url: `${Api.uploadSingleFile}`, params });
}

// 咨询删除
export function removeByIds(params) {
  return defHttp.post({ url: Api.removeByIds, params:{ids:params} },{joinParamsToUrl:true});
}
