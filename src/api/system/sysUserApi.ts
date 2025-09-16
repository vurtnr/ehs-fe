// import { defHttp } from '@/utils/http/axios';

// enum Api {
//   // 分页用户
//   fetchList = '/system/sysUser/selectSysUserWithPage',
//   // 添加用户
//   addObj = '/system/sysUser/addUser',
//   // 编辑用户
//   editObj = '/system/sysUser/updateUser',
//   // 删除用户
//   removeObj = '/system/sysUser/removeUser',
//   // 获取用户详情
//   viewObj = '/system/sysUser/getUserById',
//   // 导出用户
//   exportList = '/system/sysUser/exportUser',
//   //重置密码
//   resetPwd = '/system/sysUser/restPassword',
//   // 禁用用户
//   forbidObj = '/system/sysUser/forbidUser',
// }

// // 分页查询用户
// interface GetUserList {
//   account?: string;
//   name?: string;
//   size: string;
//   total: string;
// }

// // 新增用户
// export interface AddUser {
//   phoneLocationCode?: string;
//   phone?: string;
//   account?: string;
//   realname?: string;
//   sex?: string;
//   staffNumber?: string;
//   email?: string;
//   roleIds?: string;
//   deviceOrgIds?: number[] | undefined;
// }

// // 编辑用户
// export interface EditUser {
//   id: number;
//   phoneLocationCode?: string;
//   phone?: string;
//   account?: string;
//   realname?: string;
//   sex?: string;
//   staffNumber?: string;
//   email?: string;
//   roleIds?: number[];
//   deviceOrgIds?: number[] | undefined;
// }

// export function fetchList(params: GetUserList) {
//   return defHttp.get({ url: Api.fetchList, params: params });
// }

// export function addObj(params: AddUser) {
//   return defHttp.post({ url: Api.addObj, params: params });
// }

// export function editObj(params: EditUser) {
//   return defHttp.post({ url: Api.editObj, params: params });
// }

// export function removeObj(params: { id: number }) {
//   return defHttp.post({ url: Api.removeObj, params: params });
// }

// export function viewObj(id: string) {
//   return defHttp.get({ url: `${Api.viewObj}/${id}` });
// }

// export function exportList(params: { account?: string; realname?: string }) {
//   return defHttp.request(
//     { url: Api.exportList, params: params, method: 'post', responseType: 'blob' },
//     { isReturnNativeResponse: true },
//   );
// }

// export function resetPwd(params: { id: string }) {
//   return defHttp.post({ url: Api.resetPwd, params: params });
// }

// export function forbidObj(params: { id: number; status: string }) {
//   return defHttp.post({ url: Api.forbidObj, params: params });
// }
