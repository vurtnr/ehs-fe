import { defHttp } from '/@/utils/http/axios';

enum Api {
  querySystemSetting = '/system/sysConfig/querySystemSetting', // 查询系统设置
  changeSystemSetting = '/system/sysConfig/changeSystemSetting', // 修改系统设置
}

export interface SysSetting {
  deptId?: number;
  // sysPasswdMin?: number; //密码最短长度
  // sysPasswdPolicy?: string; //密码策略
  logo?: string; //企业logo
  deptFullname?: string; // 企业名称
  address?: string; // 企业地址
  // sysCorpContact?: string; // 联系人
  // sysCorpTel?: string; // 联系电话
  leader?: string;
  phoneLocationCode?: string;
  leaderPhone?: string;
}

// 查询系统设置
export function querySystemSetting(deptId) {
  console.log(`${Api.querySystemSetting}/${deptId}`);
  return defHttp.get({ url: `${Api.querySystemSetting}/${deptId}` });
}

// 修改系统设置
export function changeSystemSetting(params: SysSetting) {
  return defHttp.post<SysSetting>({ url: `${Api.changeSystemSetting}`, params });
}
