import { defHttp } from '/@/utils/http/axios';

enum Api {
  saveQuestionInfo = '/system/supportService/saveQuestionInfo', // 保存问题反馈
}

export interface QuestionInfo {
  account?: string;
  contacts?: string;
  phone?: string;
  type?: string;
  description?: string;
  question?: Array<String>;
  phoneLocationCode?: string;
}

// 保存问题反馈
export function saveQuestionInfo(params: QuestionInfo) {
  return defHttp.post({ url: `${Api.saveQuestionInfo}`, params });
}
