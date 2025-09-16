import { defHttp } from '/@/utils/http/axios';

enum Api {
  selectBaseName = '/device/deviceOrg/selectBaseName', // 查询场站
  selectDeviceOrgWithPage = '/device/deviceOrg/selectDeviceOrgWithPage', // 分页场站
  getRoleInfo = '/system/role/selectRoles', // 角色下拉
  templateDownload = '/system/user/templateDownload', // 批量新增下载模板
  addSysUserBatch = '/system/user/batchAddUser', // 批量新增用户
}

// 查询场站
export function selectBaseName() {
  return defHttp.get({ url: `${Api.selectBaseName}` });
}

// 查询分页场站
export function selectDeviceOrgWithPage(
  params: { size: number; current: number } = { size: 50, current: 1 },
) {
  return defHttp.get({ url: `${Api.selectDeviceOrgWithPage}`, params });
}

// 查询角色
export function getRoleInfo() {
  return defHttp.post({ url: `${Api.getRoleInfo}` });
}

// 批量新增下载模板
export function templateDownload() {
  return defHttp.request(
    { url: Api.templateDownload, method: 'post', responseType: 'blob' },
    { isReturnNativeResponse: true },
  );
}

// 批量新增用户
export function addSysUserBatch(params?: FormData) {
  return defHttp.request({
    url: Api.addSysUserBatch,
    method: 'post',
    params,
  });
}
