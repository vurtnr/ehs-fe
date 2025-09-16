import { defHttp } from '/@/utils/http/axios';

enum Api {
  displayOrgTree = '/system/org/displayOrgTree',
  addOrgNode = '/system/org/addOrgNode',
  updateOrgNode = '/system/org/updateOrgNode',
  removeOrgNode = '/system/org/removeOrgNode',
  selectOrgUserByOrgId = '/system/org/selectOrgUserByOrgId',
  updateOrAddOrgUser = '/system/org/updateOrAddOrgUser',
  getEhsEmpData = '/system/user/getEhsEmpData',
  exportOrgUser = '/system/org/exportOrgUser',
  downLoadModel = '/system/org/exportExcelTemplate',
  importOrgUser = '/system/org/importOrgUser',
  changeOrgNodeStatus = '/system/org/changeOrgNodeStatus'
}
interface ehsEmp {
  emailAddr?: string;
  emplid?: string;
  name?: string;
  pageNum?: number;
  pageSize?: number;
}
// 查询组织结构
export function displayOrgTree() {
  return defHttp.get({ url: `${Api.displayOrgTree}` });
}
// 组织结构添加
export function addOrgNode(params) {
  return defHttp.post({ url: `${Api.addOrgNode}`, params });
}
// 组织结构修改
export function updateOrgNode(params) {
  return defHttp.post({ url: `${Api.updateOrgNode}`, params });
}
//修改状态
export function changeOrgNodeStatusApi(params){
  return defHttp.post({ url: `${Api.changeOrgNodeStatus}`, params });
}
// 组织结构删除
export function removeOrgNode(params: { id: number }) {
  return defHttp.request(
    { url: `${Api.removeOrgNode}`, params, method: 'post' },
    { isTransformResponse: false, isReturnNativeResponse: true },
  );
}
// 获取EHS分配人和基地负责人
export function selectOrgUserByOrgId(params) {
  return defHttp.get({ url: `${Api.selectOrgUserByOrgId}`, params });
}

// 添加修改系统组织用户关系
export function updateOrAddOrgUser(params) {
  return defHttp.post({ url: `${Api.updateOrAddOrgUser}`, params });
}


// EHS员工数据查询接口
export function getEhsEmpData(params: Recordable<any>) {
  return defHttp.get({ url: `${Api.getEhsEmpData}`, params });
}

// 导出组织结构文档
export function exportOrgUser() {
  return defHttp.request(
    { url: Api.exportOrgUser, method: 'post', responseType: 'blob' },
    { isReturnNativeResponse: true },
  );
}

// 下载导入组织结构文档模板
export function downLoadModel() {
  return defHttp.request(
    { url: Api.downLoadModel, method: 'post', responseType: 'blob' },
    { isReturnNativeResponse: true },
  );
}

// 导入组织结构模板

export function importOrgUser(params?: FormData) {
  return defHttp.request({
    url: Api.importOrgUser,
    method: 'post',
    params,
  });
}
