import { ref } from 'vue';
import { getOrg } from '../../hiddenDanger/services';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { useI18n } from '/@/hooks/web/useI18n';
export const { t } = useI18n();
const keyword = ref<string>('');

// 搜索表单查询
export const searchFormSchema: FormSchema[] = [
  {
    field: 'conversionDate',
    label: t('giftManage.search.creationDate'),
    component: 'RangePicker',
    componentProps: {
      style: {
        width: '80%'
      },
    },
    colProps: {
      span: 8,
    },
  },
  {
    field: 'name',
    label: t('giftManage.search.giftName'),
    component: 'Input',
    componentProps: {
      style: {
        width: '80%'
      },
      placeholder: t('giftManage.search.giftNamePla'),
    },
    colProps: {
      span: 8,
    },
  },
  {
    field: 'state',
    label: t('giftManage.search.giftState'),
    component: 'Select',
    componentProps: {
      style: {
        width: '80%'
      },
      placeholder: t('giftManage.search.giftStatePla'),
      options: [
        { label: '上架', value: 0 },
        { label: '下架', value: 1 },
      ],
      allowClear: true,
    },
    colProps: {
      span: 8,
    },
  },
  {
    field: 'createBy',
    label: t('giftManage.search.maker'),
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
      };
    },
    colProps: {
      span: 8,
    },
  },
  {
    field: 'buIds',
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
    label: '所属基地',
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
    title: t('giftManage.table.giftPic'),
    dataIndex: 'imgIds',
    width: 140,
  },
  {
    title: t('giftManage.table.giftName'),
    dataIndex: 'name',
    width: 120,
  },
  {
    title: t('giftManage.table.giftState'),
    dataIndex: 'stateName',
    width: 140,
  },
  {
    title: t('giftManage.table.buName'),
    dataIndex: 'buName',
    width: 120
  },
  {
    title: t('giftManage.table.base'),
    dataIndex: 'base',
    width: 120
  },
  {
    title: t('giftManage.table.maker'),
    dataIndex: 'createBy',
    width: 120
  },
  {
    title: t('giftManage.table.createTime'),
    dataIndex: 'createTime',
    width: 140,
  },
  {
    title: t('giftManage.table.giftInfo'),
    dataIndex: 'introduction',
    width: 140,
  },
];
// 礼品弹框表单
export const schemasModal: FormSchema[] = [
  {
    field: 'buId',
    label: '事业部/产品线',
    component: 'ApiSelect',
    rules: [{ required: true, trigger: 'blur', type: 'number' }],
    colProps: {
      span: 24,
    },
    componentProps: () => {
      return {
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
        resultField: 'data',
        immediate: true,
      };
    },
  },
  {
    field: 'baseId',
    label: '所属基地',
    component: 'ApiSelect',
    rules: [{ required: true, trigger: 'blur', type: 'number' }],
    colProps: {
      span: 24,
    },
    componentProps: () => {
      return {
        api: async () => {
          const res = await getOrg({
            orgType: 2,
          });
          const option = res?.map((item) => {
            return {
              label: item.orgName,
              value: item.id,
            };
          });
          return Promise.resolve(option);
        },
        resultField: 'data',
        immediate: true,
      };
    },
  },
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    required: true,
    componentProps: {
      placeholder: '请输入礼品名称',
    },
    // dynamicDisabled: ({ values }) => {
    //   return !!values.field7;
    // },
  },
  {
    field: 'scorePrice',
    label: '积分数额',
    component: 'InputNumber',
    required: true,
    componentProps: {
      style: {
        width: '100%',
      },
      placeholder: '请输入兑换所需积分数额',
      min: 0,
      max: 99999999,
      precision: 0,
    },
    defaultValue: 0,
  },
  {
    field: 'introduction',
    label: '简介',
    component: 'Input',
    required: true,
    componentProps: {
      placeholder: '请输入礼品简介',
    },
  },
  {
    field: 'description',
    label: '描述',
    required: true,
    component: 'InputTextArea',
    componentProps: {
      placeholder: '请输入礼品描述',
    },
  },
  {
    field: 'coverImgId',
    label: '',
    component: 'InputTextArea',
    slot: 'image',
    show: false,
  },
  {
    field: 'imgIds',
    label: '添加图片',
    component: 'InputTextArea',
    slot: 'image',
    componentProps: {
      placeholder: '请上传图片',
    },
  },
];
