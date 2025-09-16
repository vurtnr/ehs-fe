import { defHttp } from '/@/utils/http/axios';
import { useGlobSetting } from '/@/hooks/setting';
const globSetting = useGlobSetting();

import { UploadFileParams } from '/#/axios';

enum Api {
  selectDictModelWithList = '/system/sysDict/selectDictModelWithList',
  getConfigValue = '/system/sysConfig/getConfigValue',
}

export function selectDictModelWithList(params?: object) {
  return defHttp.get({ url: Api.selectDictModelWithList, params: params });
}

export function getConfigValue(params?: object) {
  return defHttp.get({ url: Api.getConfigValue, params: params });
}

export function uploadApi(
  params: UploadFileParams,
  onUploadProgress: (progressEvent: ProgressEvent) => void,
) {
  return defHttp.uploadFile(
    {
      url: globSetting.apiUrl + '/system/common/upload',
      onUploadProgress,
    },
    params,
  );
}
