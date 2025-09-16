import { defHttp } from '/@/utils/http/axios';
import {
  // LoginParams, LoginResultModel,
  GetUserInfoModel,
  DeptInfoModel,
} from './model/userModel';

// import { ErrorMessageMode } from '/#/axios';

enum Api {
  TestRetry = '/testRetry',
  // Login = '/system/login',
  Login = '/system/testLogin',
  Logout = '/system/logout',
  GetUserInfo = '/system/sysUser/getUserInfo',
  GetPermCode = '/system/user/selectPermCodeWithList',
  // GetPermCode = '/system/sysUser/selectPermCodeWithList',
  getAccountInfo = '/system/sysUser/getAccountInfo',
  saveAccountInfo = '/system/sysUser/saveAccountInfo',
  captchImage = '/system/getCaptchaImage',
  checkPwd = '/system/checkPwd',
  changePasswd = '/system/sysUser/changePasswd',
  deptInfo = '/system/sysConfig/querySystemSetting/',
}

/**
 * @description: user login api
 */
export function loginApi() {
  return defHttp.get({
    url: Api.Login,
  });
}
// export function loginApi(params: LoginParams, mode: ErrorMessageMode = 'modal') {
//   return defHttp.post<LoginResultModel>(
//     {
//       url: Api.Login,
//       params,
//     },
//     {
//       errorMessageMode: mode,
//     },
//   );
// }

export function getCaptchImage() {
  return defHttp.post({ url: Api.captchImage });
}

/**
 * @description: getUserInfo
 */
export function getUserInfo() {
  return defHttp.get<GetUserInfoModel>({ url: Api.GetUserInfo }, { errorMessageMode: 'none' });
}

export function getPermCode() {
  return defHttp.get<string[]>({ url: Api.GetPermCode });
}

export function doLogout() {
  return defHttp.get({ url: Api.Logout });
}

export function getAccountInfo() {
  return defHttp.get({ url: Api.getAccountInfo });
}

export function saveAccountInfo(params?: object) {
  return defHttp.post({ url: Api.saveAccountInfo, params: params });
}

export function checkPwd(params?: { phone: string }) {
  return defHttp.get({ url: Api.checkPwd, params: params }, { errorMessageMode: 'none' });
}
export function testRetry() {
  return defHttp.get(
    { url: Api.TestRetry },
    {
      retryRequest: {
        isOpenRetry: true,
        count: 5,
        waitTime: 1000,
      },
    },
  );
}
export function getDeptInfo(deptId: number) {
  return defHttp.get<DeptInfoModel>({ url: `${Api.deptInfo}${deptId}` });
}

export function changePasswdInfo(params?: {
  account?: 'string';
  oldPassword?: 'string';
  newPassword?: 'string';
  newPasswordRepeat?: 'string';
}) {
  return defHttp.post({ url: Api.changePasswd, params: params });
}
