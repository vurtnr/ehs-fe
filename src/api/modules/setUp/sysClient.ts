import { defHttp } from '/@/utils/http/axios';

enum Api {
  selectBanners = '/system/banner/selectBanners',
  addOrUpdateBanner = '/system/banner/addOrUpdateBanner',
  removeBanner = '/system/banner/removeBanner',
}

interface banner {
  id?: number;
  imgId: string;
  url: string;
}
interface id {
  id: number | undefined;
}
export function selectBanners() {
  return defHttp.get({ url: `${Api.selectBanners}` });
}
export function addOrUpdateBanner(params?: Array<banner> | undefined) {
  return defHttp.post({ url: `${Api.addOrUpdateBanner}`, params: params });
}
export function removeBannerApi(params?: id) {
  return defHttp.post({ url: `${Api.removeBanner}`, params: params });
}
