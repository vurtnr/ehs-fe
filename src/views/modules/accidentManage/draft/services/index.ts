import { defHttp } from '/@/utils/http/axios';
import { useUserStore } from '/@/store/modules/user';
enum Api {
  accidentReportList = '/system/draft/queryDraft', // 条件查询草稿列表
  getOrg = '/hidden/danger/getOrg', // 获取组织 基地 厂区 车间
  queryByType = '/system/accDict/all', //获取所有字典
  deleteDraft = '/system/draft/deleteDraftById', // 根据id删除草稿
}

export function getAccidentReportList(params) {
  const useStore = useUserStore();
  params.createBy = useStore.getUserInfo.empno;
  return defHttp.post({ url: Api.accidentReportList, params });
}

export function getOrg(params) {
  return defHttp.post({ url: Api.getOrg, params });
}

export function queryByType(params: { type: number }) {
  return defHttp.post({ url: Api.queryByType, params }, { joinParamsToUrl: true });
}

export function deleteDraft(params) {
  return defHttp.delete({ url: Api.deleteDraft + '/' + params.id, params });
}
