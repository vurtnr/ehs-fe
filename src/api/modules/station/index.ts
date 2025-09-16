import { defHttp } from '/@/utils/http/axios';

enum Api {
  selectDeviceOrg = '/device/deviceOrg/selectDeviceOrg',
}

export function selectDeviceOrg(orgId?: number) {
  return defHttp.get({ url: `${Api.selectDeviceOrg}/${orgId}` });
}
