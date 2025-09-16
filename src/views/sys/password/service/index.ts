import { defHttp } from '/@/utils/http/axios';

enum Api {
  updateCorpPasswdPolicy = '/system/corpPasswdPolicy/updateCorpPasswdPolicy', // 修改密码策略
  queryCorpPasswdPolicy = '/system/corpPasswdPolicy/queryCorpPasswdPolicy', // 查询密码策略
}

export interface PasswordPolicy {
  id: number;
  passwdMin: number;
  passwdPolicy: Array<string> | string;
}

// 修改密码策略
export function updateCorpPasswdPolicy(params: PasswordPolicy) {
  return defHttp.post({ url: `${Api.updateCorpPasswdPolicy}`, params });
}

// 查询密码策略
export function queryCorpPasswdPolicy(id: number) {
  return defHttp.get<{ id: number; passwdMin: number; passwdPolicy: string }>({
    url: `${Api.queryCorpPasswdPolicy}/${id}`,
  });
}
