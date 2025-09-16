import { defHttp } from '/@/utils/http/axios';

enum Api {
  // 查询角色分页列表
  fetchList = '/system/role/selectSysRoleWithPage',
  // 添加
  addObj = '/system/role/addRole',
  // 编辑
  editObj = '/system/role/updateSysRole',
  // 删除
  removeObj = '/system/role/removeRole',
  // 禁用
  forbidObj = '/system/role/disableRole',
  // 查看角色
  viewObj = '/system/role/getSysRole',
  // 导出
  exportList = '/system/role/exportSysRole',
  // 分配菜单
  assignMenu = '/system/role/assignMenu',
  // 获取下一个角色编码
  getNextRoleCode = '/system/role/getNextRoleCode',
  // 根据角色ID查询关联的菜单下拉树列表
  selectSysMenuByRoleIdWithOptionTree = '/system/role/selectSysMenuByRoleIdWithOptionTree',
  // 根据角色ID查询关联的部门下拉列表
  selectSysDeptByRoleIdWithOption = '/system/role/selectSysDeptByRoleIdWithOption',
  // 查询角色下拉列表
  selectSysRoleWithOption = '/system/role/selectSysRoleWithOption',
  // 批量修改用户角色
  updateBatchUserRole = '/system/user/updateBatchUserRole',
  // 查看详情（当前角色下的所有用户）
  getDetail = '/system/role/getDetail',
  // 根据角色ID查询关联的菜单下拉树列表（过滤掉隐藏的菜单）
  selectSysMenuWithTreeVisible ='/system/sysMenu/selectSysMenuWithTreeVisible',
  selectSysMenuWithTree ='/system/sysMenu/selectSysMenuWithTree',
  manageUser = '/system/role/manageUser',   //管理账号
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

export function removeObj(params?: object) {
  return defHttp.post({ url: Api.removeObj, params: params }, { joinParamsToUrl: true });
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
  return defHttp.get({ url: Api.selectSysMenuWithTreeVisible, params: params });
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
export function manageUserApi(params?: object){
  return defHttp.post({ url: Api.manageUser, params: params });
}