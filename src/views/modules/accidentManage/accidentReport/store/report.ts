import { defineStore } from 'pinia';
import { getAllAccDict } from '/@/api/modules/system/sysDictApi';
import { nextVal } from '../services';
interface ReportState {
  acc_type: Array<Record<string, any>>; //事故/事件类型
  influence: Array<Record<string, any>>; //后果影响分类
  injured: Array<Record<string, any>>;
  level: Array<Record<string, any>>;
  loss: Array<Record<string, any>>;
  manager_flaw: Array<Record<string, any>>;
  unsafe_act: Array<Record<string, any>>;
  unsafe_env: Array<Record<string, any>>;
  reportInfo: Array<string>;
  analysis: Array<Record<string, any>>;
  deptLeader: string;
  initialize: number | undefined;
  flowTaskId: string;
  baseLeader: string;
  no: string | undefined;
  addType: number | undefined;
  loss_env: Array<Record<string, number>>;
  loss_money: Array<Record<string, number>>;
}

export const useReportStore = defineStore({
  id: 'app-report',
  state: (): ReportState => ({
    acc_type: [], //事故/事件类型
    influence: [], // 后果影响分类
    injured: [], //受伤人体部位
    level: [], // 事故/事件分类
    loss: [], // 损失分类
    loss_env:[], //环境污染分级
    loss_money:[], //财产损失分级
    manager_flaw: [], // 管理和系统缺陷
    unsafe_act: [], // 不安全的行为
    unsafe_env: [], // 不按群的状态和环进入
    reportInfo: [], // 事故/事件快报上报通知人员
    analysis: [],
    deptLeader: '', //部门负责人
    initialize: undefined, //初报id
    flowTaskId: '', //下一节点审批人id
    baseLeader: '',
    no: undefined,
    addType: undefined,
  }),
  getters: {
    getAccType(): Array<Record<string, any>> {
      return this.acc_type;
    },
    getInfluence(): Array<Record<string, any>> {
      return this.influence;
    },
    getInjured(): Array<Record<string, any>> {
      return this.injured;
    },
    getLevel(): Array<Record<string, any>> {
      return this.level;
    },
    getLoss(): Array<Record<string, any>> {
      return this.loss;
    },
    getLossEnv(): Array<Record<string, any>> {
      return this.loss_env;
    },
    getLossMoney(): Array<Record<string, any>> {
      return this.loss_money;
    },
    getManagerFlaw(): Array<Record<string, any>> {
      return this.manager_flaw;
    },
    getUnsafeAct(): Array<Record<string, any>> {
      return this.unsafe_act;
    },
    getUnsafeEnv(): Array<Record<string, any>> {
      return this.unsafe_env;
    },
    getReportInfo(): Array<string> {
      return this.reportInfo;
    },
    getAnalysis(): Array<Record<string, any>> {
      return this.analysis;
    },
    getDeptLeader(): string {
      return this.deptLeader;
    },
    getInitialize(): number | undefined {
      return this.initialize!;
    },
    getFlowTaskId(): string {
      return this.flowTaskId!;
    },
    getBaseLeader(): string {
      return this.baseLeader;
    },
    getNo(): string {
      return this.no!;
    },
    getAddtype(): number {
      return this.addType!;
    },
  },
  actions: {
    async setAllDict() {
      const res = await getAllAccDict();
      Object.keys(res).forEach((key: string) => {
        this[key] = Object.keys(res[key]).map((itemKey: string) => ({
          value: Number(itemKey),
          label: res[key][itemKey],
        }));
      });
      //吧非工作相关事故事件字段  放在其他前面
      let arr = [...this.level]
      let filterObj = arr.find(item=>item.label == '其他')
      let index = arr.findIndex(item=>item.label == '其他')
      if(filterObj && index){
        
      arr.splice(index,1)
      arr.push(filterObj)
      }
      this.level = arr
    },
    setReportInfo(reportInfo: Array<string>) {
      this.reportInfo = reportInfo;
    },
    async setDeptLeader(deptLeader: string) {
      this.deptLeader = deptLeader;
    },
    async setInitialize(data: number | undefined) {
      this.initialize = data;
    },
    async setFlowTaskId(data: number) {
      this.flowTaskId = await nextVal({ flowTaskId: data });
    },
    async setBaseLeader(data: string) {
      this.baseLeader = data;
    },
    async setNo(data: string) {
      this.no = data;
    },
    async setAddtype(data: number) {
      this.addType = data;
    },
  },
});
