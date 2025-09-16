import { defineStore } from 'pinia';
import { getAccDict } from '../services';
import { getQueryReportById } from '../services';
import { DICTIONARY } from '/@/enums/cacheEnum';
import { createLocalStorage } from '/@/utils/cache';
const ls = createLocalStorage();
// interface AccDict {
//   acc_type?: string[];
//   influence?: string[];
//   injured?: string[];
//   level?: string[];
//   loss?: string[];
//   manager_flaw?: string[];
//   unsafe_act?: string[];
//   unsafe_env?: string[];
// }
export interface PeopleData {
  emplid: string;
  partyId?: string;
  isInjured?: number;
  partyInfo: string;
  partyPhone?: string;
  injuredEnums?: string[];
  injureDesc?: string;
  employer?: string;
  id?: number;
  sex?: string;
}
export interface CorrectData {
  correctTitle?: string;
  stat?: number;
  accName?: string;
  oprId?: string;
  oprInfos?: string;
  planTime?: string;
  id?: number;
  createInfo?: string;
}
interface AccidentState {
  addType: number;
  accDict: Record<string, Record<number, string>>;
  peoples: PeopleData[];
  peopleData: PeopleData[];
  peopleList: PeopleData[];
  draftData: Object;
  correct: CorrectData[];
  formData: Record<string, any>;
  id: number;
  filesList: string[];
}

export const useAccidentStore = defineStore({
  id: 'app-accdent',
  state: (): AccidentState => ({
    addType: 0,
    accDict: {
      acc_type: [],
      influence: [],
      injured: [],
      level: [],
      loss: [],
      manager_flaw: [],
      unsafe_act: [],
      unsafe_env: [],
    },
    peoples: [
      {
        partyInfo: '',
        partyPhone: '',
        emplid: '',
      },
    ],
    peopleList: [],
    draftData: {},
    peopleData: [],
    correct: [],
    formData: {},
    id: 0,
    filesList: [],
  }),
  getters: {
    getAddType(): number {
      return this.addType;
    },
    getAccDict(): Record<string, Record<number, string>> {
      return this.accDict;
    },
    getPeoples(): PeopleData[] {
      return this.peoples;
    },
    getPeopleList(): PeopleData[] {
      return this.peopleList;
    },
    getDraftData(): Object {
      return this.draftData;
    },
    getCorrect(): CorrectData[] {
      return this.correct;
    },
    getFormData(): Record<string, any> {
      return this.formData;
    },
    getId(): number {
      return this.id;
    },
    getFilesList(): string[] {
      return this.filesList;
    },
  },
  actions: {
    setAddType(data: number) {
      this.addType = data;
    },
    async setAccDict() {
      if (!ls.get(DICTIONARY)) {
        const res = await getAccDict();
        ls.set(DICTIONARY, res);
        this.accDict = res;
      } else {
        this.accDict = ls.get(DICTIONARY);
      }
    },
    setPeoples(data: PeopleData[]) {
      this.peoples = data;
    },
    setPeopleList(data: PeopleData[]) {
      this.peopleList = data;
    },
    async setDraftData(data: Recordable<any>) {
      this.id = data.id;
      //完整报告 || 草稿（需要添加的功能判断，草稿编辑时候调用await getQueryDraftById接口给draftData赋值）
      //route.query.stat === 2 || route.query.draft  
      if (Object.values(data).length > 0) {
        const res = await getQueryReportById(data);
        this.draftData = res;
      }
    },
    setCorrect(data: CorrectData[]) {
      this.correct = data;
    },
    setFilesList(data: string[]) {
      this.filesList = data;
    },
    setFormData(data: Record<string, any>) {
      this.formData = data;
    },
    // async setCheckData(value: Object) {
    //   let list = Object.values(value);
    //   let data = list.map((item, index) => {
    //     return {
    //       label: item,
    //       value: index,
    //     };
    //   });
    //   console.log(list, 'list');
    //   return data;
    // },
  },
});
