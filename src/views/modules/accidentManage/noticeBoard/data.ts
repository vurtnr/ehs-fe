import { FormSchema } from '/@/components/Form';
import { getOrg } from '/@/views/modules/accidentManage/draft/services';
import { useUserStore } from '/@/store/modules/user';
import { CompanyData } from '/@/views/modules/accidentManage/accidentReport/data/tableData';
import { ref } from 'vue';
const userStore = useUserStore();
const companyData = ref<string[]>(CompanyData.get(userStore.getUserInfo.tenantId)!);
export const getFormSchema = (): FormSchema[] => [
  {
    field: 'baseName',
    label: '事业部/产品线',
    colProps: {
      span: 4,
    },
    component: 'ApiSelect',
    componentProps: () => {
      return {
        api: async () => {
          const res = await getOrg({
            orgType: 2,
          });
          return Promise.resolve(res);
        },
        resultField: 'data',
        labelField: 'orgName',
        valueField: 'orgName',
        immediate: false,
      };
    },
  },
  {
    field: 'baseName',
    label: '基地',
    colProps: {
      span: 4,
    },
    component: 'ApiSelect',
    componentProps: () => {
      return {
        api: async () => {
          const res = await getOrg({
            orgType: 2,
          });
          return Promise.resolve(res);
        },
        resultField: 'data',
        labelField: 'orgName',
        valueField: 'orgName',
        immediate: false,
      };
    },
  },
  {
    field: 'corpName',
    label: '企业',
    colProps: {
      span: 4,
    },
    component: 'Select',
    componentProps: {
      options: companyData.value.map((item) => {
        return {
          label: item,
          value: item,
        };
      }),
    },
  },
  {
    field: 'dateTime',
    label: '事故/事件发生日期',
    component: 'RangePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD',
      style: {
        width: '100%',
      },
    },
    slot: 'dateTime',
    colProps: {
      span: 4,
    },
  },
  {
    field: 'time',
    label: ' ',
    component: 'Input',
    slot: 'time',
    colProps: {
      span: 8,
    },
  },
];

export interface Items {
  name?: string;
  num?: number;
}
export interface SearchData {
  dataCountVOS: Array<Items>;
  trendCountVOS: Array<Items>;
  baseCountVOS: Array<Items>;
  levelCountVOS: Array<Items>;
  atypeCountVOS: Array<Items>;
  lossCountVOS: Array<Items>;
  partyCountVOS: Array<Items>;
  influenceCountVOS: Array<Items>;
  unSafeActStateVOS: Array<Items>;
  unSafeEnvCountVOS: Array<Items>;
  managerFlawCountVOS: Array<Items>;
  correctCountVOS: Array<Items>;
}
