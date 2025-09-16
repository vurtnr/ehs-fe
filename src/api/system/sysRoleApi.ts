import { defHttp } from '/@/utils/http/axios';

enum Api {
  // 查询角色分页列表
  fetchList = '/system/sysRole/selectSysRoleWithPage',
  // 添加
  addObj = '/system/sysRole/addSysRole',
  // 编辑
  editObj = '/system/sysRole/updateSysRole',
  // 删除
  removeObj = '/system/sysRole/removeSysRole',
  // 禁用
  forbidObj = '/system/sysRole/disableSysRole',
  // 查看角色
  viewObj = '/system/sysRole/getSysRole',
  // 导出
  exportList = '/system/sysRole/exportSysRole',
  // 分配菜单
  assignMenu = '/system/sysRole/assignMenu',
  // 获取下一个角色编码
  getNextRoleCode = '/system/sysRole/getNextRoleCode',
  // 根据角色ID查询关联的菜单下拉树列表
  selectSysMenuByRoleIdWithOptionTree = '/system/sysRole/selectSysMenuByRoleIdWithOptionTree',
  // 根据角色ID查询关联的部门下拉列表
  selectSysDeptByRoleIdWithOption = '/system/sysRole/selectSysDeptByRoleIdWithOption',
  // 查询角色下拉列表
  selectSysRoleWithOption = '/system/sysRole/selectSysRoleWithOption',
  // 批量修改用户角色
  updateBatchUserRole = '/system/sysUser/updateBatchUserRole',
  // 查看详情（当前角色下的所有用户）
  getDetail = '/system/sysRole/getDetail',
  // 根据角色ID查询关联的菜单下拉树列表（过滤掉隐藏的菜单）
  selectSysMenuWithTreeVisible = '/system/sysMenu/selectSysMenuWithTreeVisible',
  selectSysMenuWithTree = '/system/sysMenu/selectSysMenuWithTree',
}

export function fetchList(params?: object) {
  return defHttp.get({ url: Api.fetchList, params: params });
}

export function addObj(params?: object) {
  return defHttp.post({ url: Api.addObj, params: params });
}

export function editObj(params?: object) {
  return defHttp.post({ url: Api.editObj, params: params });
}

export function removeObj(params?: { id: string | number }) {
  return defHttp.delete({ url: Api.removeObj + `/${params!.id}` });
}

export function forbidObj(params?: object) {
  return defHttp.post({ url: Api.forbidObj, params: params });
}

export function viewObj(params?: object) {
  return defHttp.get({ url: Api.viewObj, params: params });
}
export function getNextRoleCode(params?: object) {
  return defHttp.get({ url: Api.getNextRoleCode, params: params });
}

export function exportList(params?: object) {
  return defHttp.request(
    { url: Api.exportList, params: params, method: 'get', responseType: 'blob' },
    { isReturnNativeResponse: true },
  );
}

export function assignMenu(params?: object) {
  return defHttp.post({ url: Api.assignMenu, params: params });
}

export function selectSysMenuByRoleIdWithOptionTree(params?: object) {
  return defHttp.get({ url: Api.selectSysMenuByRoleIdWithOptionTree, params: params });
}

export function selectSysMenuWithTreeVisible(params?: object) {
  return defHttp.get({ url: Api.selectSysMenuWithTreeVisible, params });
}

export function selectSysMenuWithTree(params?: object) {
  return defHttp.get({ url: Api.selectSysMenuWithTree, params: params });
}

export function selectSysDeptByRoleIdWithOption(params?: object) {
  return defHttp.get({ url: Api.selectSysDeptByRoleIdWithOption, params: params });
}

export function selectSysRoleWithOption(params?: object) {
  return defHttp.get({ url: Api.selectSysRoleWithOption, params: params });
}

export function updateBatchUserRole(params?: object) {
  return defHttp.post({ url: Api.updateBatchUserRole, params: params });
}

export function getDetail(params?: object) {
  return defHttp.get({ url: Api.getDetail, params: params });
}
