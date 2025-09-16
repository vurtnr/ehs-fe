import { defHttp } from '/@/utils/http/axios';

export interface GiftWithPageData {
  applicant?: string;
  giftName?: string;
  startTime?: string;
  endTime?: string;
}

export interface GiftConvertibleOneData {
  id: number;
  applicant: string;
  deptName: string;
  redeemCode: string;
  giftName: string;
  state: number;
  coverImgId: string;
  convertibleTime?: string;
}

enum Api {
  selectGiftConvertibleWithPage = '/system/giftConvertible/selectGiftConvertibleWithPage', //礼品兑换-分页列表
  selectGiftConvertibleOne = '/system/giftConvertible/selectGiftConvertibleOne/', //礼品兑换-礼品兑换
  confirmGiftConvertible = '/system/giftConvertible/confirmGiftConvertible', //礼品兑换-确认兑换
  exportGiftConvertible = '/system/giftConvertible/exportGiftConvertible', //礼品兑换-导出礼品兑换
}

export function selectGiftConvertibleWithPage(params: GiftWithPageData) {
  return defHttp.get<Array<GiftConvertibleOneData>>({
    url: `${Api.selectGiftConvertibleWithPage}`,
    params,
  });
}

export function selectGiftConvertibleOne(redeemCode: string) {
  return defHttp.get<GiftConvertibleOneData>({
    url: `${Api.selectGiftConvertibleOne}${redeemCode}`,
  });
}

export function confirmGiftConvertible(params: { id: number }) {
  return defHttp.post({ url: `${Api.confirmGiftConvertible}`, params });
}

export function exportGiftConvertible(params: GiftWithPageData) {
  return defHttp.request(
    { url: Api.exportGiftConvertible, params: params, method: 'post', responseType: 'blob' },
    { isReturnNativeResponse: true },
  );
}
