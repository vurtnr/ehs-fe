import { defHttp } from '/@/utils/http/axios';
// import { PageParms, TimeParams } from '/#/axios';

export interface CommentData {
  name?: string;
  introduction?: string;
  description?: string;
  coverImgId?: string;
  imgIds?: string;
}

export interface GetRecordsData extends CommentData {
  createTime?: string;
  id?: number;
  stateName?: string;
  state?: number;
}

export interface SelectGiftWithPageData {
  applicant?: string;
  giftName?: string;
  startTime?: string;
  endTime?: string;
}

export interface AddGiftData extends CommentData {
  scorePrice?: number;
}

export interface ConfirmGiftConvertibleData extends CommentData {
  id?: number;
  imgUrls?: string;
  scorePrice?: number;
}

enum Api {
  selectGiftWithPage = '/system/gift/selectGiftWithPage', //礼品兑换-分页列表
  updateGift = '/system/gift/updateGift', //礼品管理-礼品编辑
  deleteGift = '/system/gift/deleteGift', //礼品管理-礼品删除
  soldOutGift = '/system/gift/soldOutGift', //礼品管理-确认下架
  addGift = '/system/gift/addGift', //礼品管理-上架
  selectGiftOne = '/system/gift/selectGiftOne/', //礼品管理-查看
}

export function selectGiftWithPage(params: SelectGiftWithPageData) {
  return defHttp.get<Array<GetRecordsData>>({ url: `${Api.selectGiftWithPage}`, params });
}

export function updateGift(params: ConfirmGiftConvertibleData) {
  return defHttp.post({ url: `${Api.updateGift}`, params });
}

export function deleteGift(params: { id: number }) {
  return defHttp.post({ url: `${Api.deleteGift}`, params });
}

export function soldOutGift(params: { id: number; infoState: number }) {
  return defHttp.post({ url: `${Api.soldOutGift}`, params });
}

export function addGift(params: AddGiftData) {
  return defHttp.post({ url: `${Api.addGift}`, params });
}

export function selectGiftOne(deviceId: number) {
  return defHttp.get({ url: `${Api.selectGiftOne}${deviceId}` });
}
