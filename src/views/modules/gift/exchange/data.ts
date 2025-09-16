import { getOrg } from '../../hiddenDanger/services';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { useI18n } from '/@/hooks/web/useI18n';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { ref } from 'vue';
export const { t } = useI18n();
const keyword = ref<string>('');

// 搜索表单查询
export const searchFormSchema: FormSchema[] = [
  {
    field: 'conversionDate',
    label: t('giftExchange.search.conversionDate'),
    componentProps: {
      style: {
        width: '80%'
      },
    },
    component: 'RangePicker',
  },
  {
    field: 'giftName',
    label: t('giftExchange.search.giftName'),
    component: 'Input',
    componentProps: {
      style: {
        width: '80%'
      },
      placeholder: t('giftExchange.search.giftNamePla'),
    },
  },
  {
    field: 'applicant',
    label: t('giftExchange.search.applicant'),
    component: 'ApiSelect',
    componentProps: () => {
      return {
        showSearch: true,
        api: async (params: Recordable<any>) => {
          const res = await getEhsEmpData(params);
          const option = res?.map((item) => {
            return {
              label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
              value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
            };
          });
          return Promise.resolve(option);
        },
        params: {
          req: keyword.value,
        },
        onSearch: (value: string) => {
          keyword.value = value;
        },

        style: {
          width: '80%',
        },
        immediate: true,
        placeholder: t('giftExchange.search.applicantPla'),
      };
    },
  },
  {
    field: 'state',
    label: t('giftExchange.search.state'),
    component: 'Select',
    componentProps: {
      style: {
        width: '80%'
      },
      options: [
        { label: '未核销', value: 1 },
        { label: '已核销', value: 2 },
      ],
      allowClear: true,
    },
    colProps: {
      span: 8,
    },
  },
  {
    field: 'buId',
    label: '事业部/产品线',
    component: 'ApiSelect',
    colProps: {
      span: 8,
    },
    labelWidth:'100px',
    componentProps: ({formActionType}) => {
      return {
        // mode:'multiple',
        api: async () => {
          const res = await getOrg({
            orgType: 1,
          });
          const option = res?.map((item) => {
            return {
              label: item.orgName,
              value: item.id,
            };
          });
          return Promise.resolve(option);
        },
        onChange: async(buId)=>{
          let baseList = await getOrg({
            orgType: 2,
            orgId:buId
          })
          formActionType.setFieldsValue({baseId:''})
          formActionType.updateSchema({
            field:'baseId',
            componentProps: ()=>{
              return {
                options:baseList.map(item=>({
                  label:item.orgName,
                  value:item.id
                })),
                style: {
          width: '80%'
        },
              }
            }
          })
        },
        style: {
          width: '80%'
        },
        resultField: 'data',
        // labelField: 'orgName',
        // valueField: 'id',
        immediate: false,
      };
    },
  },
  {
    field: 'baseId',
    label: t('giftExchange.search.base'),
    component: 'Select',
    colProps: {
      span: 8,
    },
    componentProps: () => {
      return {
        options:[],
        style: {
          width: '80%'
        },
        resultField: 'data',
        // labelField: 'orgName',
        // valueField: 'id',
        immediate: false,
      };
    },
  },
];

export const columns: BasicColumn[] = [
  {
    title: t('giftExchange.table.applicant'),
    dataIndex: 'applicant',
    width: 140,
  },
  {
    title: t('giftExchange.table.department'),
    dataIndex: 'deptName',
    width: 140,
  },
  {
    title: t('giftExchange.table.giftName'),
    dataIndex: 'giftName',
    width: 120,
  },
  {
    title: t('giftManage.table.buName'),
    dataIndex: 'buName',
    width: 120
  },
  {
    title: t('giftExchange.table.base'),
    dataIndex: 'base',
    width: 120,
  },
  {
    title: t('giftExchange.table.maker'),
    dataIndex: 'createBy',
    width: 120,
  },
  {
    title: t('giftExchange.table.redeemCode'),
    dataIndex: 'redeemCode',
    width: 140,
  },
  {
    title: t('giftExchange.table.exchangeTime'),
    dataIndex: 'convertibleTime',
    width: 140,
  },
  {
    title: t('giftExchange.table.writeoffTime'),
    dataIndex: 'verificationTime',
    width: 140,
  },
  {
    title: t('giftExchange.table.exchangeState'),
    dataIndex: 'stateName',
    width: 140,
  },
];
