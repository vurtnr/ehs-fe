import { defHttp } from '/@/utils/http/axios';

enum Api {
  changePasswd = '/system/sysUser/changePasswd', // 修改密码
  queryCorpPasswdPolicy = '/system/corpPasswdPolicy/queryCorpPasswdPolicy/', // 查询密码策略
}

interface IchangePaw {
  id?: string | number;
  oldPassword: string;
  newPassword: string;
  newPasswordRepeat: string;
}

// 修改密码
export function changePasswd(params: IchangePaw) {
  return defHttp.post({ url: `${Api.changePasswd}`, params });
}

export function queryCorpPasswdPolicy(params: { id: number }) {
  return defHttp.get({ url: `${Api.queryCorpPasswdPolicy}${params.id}` });
}
