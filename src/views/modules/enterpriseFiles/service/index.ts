import { defHttp } from '/@/utils/http/axios';

enum Api {
  selectPageList = '/system/enterprise/page',  //查询企业档案
  addEnterprise = '/system/enterprise/add',     //新增
  updateEnterprise = '/system/enterprise/update',//修改
  updateStatusEnterprise = '/system/enterprise/updateStatus', //修改状态
  deleteEnterprise = '/system/enterprise/delete',  //删除
  selectDictModeWithList = '/system/sysDict/selectDictModelWithList',  //查询字典下拉列表
  selectOrg = '/system/org/orgTypeNode',     //根据类型查找组织数据
}

export function selectPageListApi(params: object) {
  return defHttp.get({ url: `${Api.selectPageList}`, params });
}
export function addEnterpriseApi(params: object) {
  return defHttp.post({ url: `${Api.addEnterprise}`, params });
}
export function deleteEnterpriseApi(params: object){
    return defHttp.post({ url: `${Api.deleteEnterprise}`, params });
}
export function updateEnterpriseApi(params: object) {
  return defHttp.post({ url: `${Api.updateEnterprise}`, params });
}
export function updateStatusEnterpriseApi(params: object) {
  return defHttp.post({ url: `${Api.updateStatusEnterprise}`, params });
}
export function selectDictModeWithListApi(params: object){
  return defHttp.get({ url: `${Api.selectDictModeWithList}`, params });
}
export function selectOrgApi(params: object){
    return defHttp.get({ url: `${Api.selectOrg}`, params });
}