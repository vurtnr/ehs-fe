import { BasicColumn, FormSchema } from '/@/components/Table';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { ref } from 'vue';
import dayjs, { Dayjs } from 'dayjs';
import { useI18n } from '/@/hooks/web/useI18n';

const keyword = ref<string>('');
const keywords = ref<string>('');
const oneYearAgo = (current: Dayjs) => {
  return current < dayjs().subtract(1, 'year').subtract(1, 'day');
}
const { t } = useI18n();
// 搜索表单查询
export const searchFormSchema: FormSchema[] = [
  {
    field: 'createBy',
    label: '创建人员',
    component: 'ApiSelect',
    componentProps: () => {
      return {
        showSearch: true,
        placeholder: '请选择创建人员！',
        api: async (params: Recordable<any>) => {
          const res = await getEhsEmpData(params);
          const option = res?.map((item) => {
            return {
              label: item.name + '-' + item.emplid + '-' + (item.dept ? '-' + item.dept : ''),
              // label: '222',
              value: item.name + '-' + item.emplid + '-' + (item.dept ? '-' + item.dept : ''),
            };
          });
          console.log(option)
          return Promise.resolve(option);
        },
        params: {
          req: keywords.value,
        },
        onSearch: (value: string) => {
          keywords.value = value;
        },
        style: {
          // width: '250px',
        },
        // immediate: true,
      };
    },
    colProps: {
      xl: 12,
      xxl: 6,
    },
  },
  {
    field: 'publishBy',
    label: '发布人员',
    component: 'ApiSelect',
    componentProps: () => {
      return {
        showSearch: true,
        placeholder: '请选择发布人员！',
        api: async (params: Recordable<any>) => {
          const res = await getEhsEmpData(params);
          const option = res?.map((item) => {
            return {
              label: item.name + '-' + item.emplid + '-' + (item.dept ? '-' + item.dept : ''),
              // label: '222',
              value: item.name + '-' + item.emplid + '-' + (item.dept ? '-' + item.dept : ''),
            };
          });
          console.log(option)
          return Promise.resolve(option);
        },
        params: {
          req: keyword.value,
        },
        onSearch: (value: string) => {
          keyword.value = value;
        },
        style: {
          // width: '250px',
        },
      };
    },
    colProps: {
      xl: 12,
      xxl: 6,
    },
  },
  {
    field: 'infoState',
    label: '资讯状态',
    component: 'Select',
    componentProps: {
      placeholder: '请选择资讯状态！',
      options: [
        { label: '新建', value: 0 },
        { label: '已发布', value: 1 },
        { label: '取消发布', value: 2 },
      ],
      allowClear: true,
      style: {
        // width: '250px',
      },
    },
    colProps: {
      xl: 12,
      xxl: 6,
    },
  },
  {
    field: 'infoTitle',
    label: '资讯标题',
    component: 'Input',
    componentProps: {
      placeholder: '请输入资讯标题！',
      style: {
        // width: '250px',
      },
    },
    colProps: {
      xl: 12,
      xxl: 6,
    },
  },
  {
    field: 'conversionDate',
    label: '发布日期',
    component: 'RangePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD',
      disabledDate: oneYearAgo
    },
    rules: [
      {
        // required: true,
        // @ts-ignore
        validator: async (rule, value) => {
          if (!value) {
            /* eslint-disable-next-line */
            return Promise.resolve();
          }
          const start = dayjs(new Date(value[0]));
          const end = dayjs(new Date(value[1]));
          const diff = end.diff(start, 'day');
          if (diff > 30) {
            /* eslint-disable-next-line */
            return Promise.reject(t('日期最大间隔为30天，请重新选择'));
          }
          return Promise.resolve();
        },
        trigger: 'change',
      },
    ],
    colProps: {
      xl: 12,
      xxl: 6,
    },
  },
  {
    field: 'createTime',
    label: '创建日期',
    component: 'RangePicker',
    componentProps: {
      valueFormat: 'YYYY-MM-DD',
      disabledDate: oneYearAgo
    },
    rules: [
      {
        // required: true,
        // @ts-ignore
        validator: async (rule, value) => {
          if (!value) {
            /* eslint-disable-next-line */
            return Promise.resolve();
          }
          const start = dayjs(new Date(value[0]));
          const end = dayjs(new Date(value[1]));
          const diff = end.diff(start, 'day');
          if (diff > 30) {
            /* eslint-disable-next-line */
            return Promise.reject(t('日期最大间隔为30天，请重新选择'));
          }
          return Promise.resolve();
        },
        trigger: 'change',
      },
    ],
    colProps: {
      xl: 12,
      xxl: 6,
    },
  },

];
// 表头
export const columns: BasicColumn[] = [
  {
    title: '封面',
    dataIndex: 'coverImgId',
  },
  {
    title: '资讯编号',
    dataIndex: 'infoId',
  },
  {
    title: '资讯标题',
    dataIndex: 'infoTitle',
    // width: 140,
  },
  {
    title: '发布人员',
    dataIndex: 'publishName',
    // width: 140,
  },
  {
    title: '发布日期',
    dataIndex: 'publishTime',
    // width: 140,
  },
  {
    title: '创建人',
    dataIndex: 'createByName',
    // width: 140,
  },
  {
    title: '创建时间',
    dataIndex: 'createTime',
    // width: 140,
  },
  {
    title: '资讯状态',
    dataIndex: 'stateName',
    // width: 140,
  },
];

// 咨讯弹框表单
export const schemasModal: FormSchema[] = [
  {
    field: 'infoTitle',
    label: '标题：',
    component: 'Input',
    rules: [
      {
        required: true,
        min: 1,
        max: 30,
        message: '请输入资讯标题且不超过30个字!',
      },
    ],
    componentProps: {
      placeholder: '请输入资讯标题!',
    },
  },
  {
    field: 'coverImgId',
    label: '封面图片：',
    component: 'Input',
    slot: 'coverImgId',
    rules: [
      {
        required: true,
        message: '请上传封面图片!',
      },
    ],
    componentProps: {
      placeholder: '请上传封面图片!',
    },
  },
  {
    field: 'infoContent',
    label: '内容：',
    rules: [
      {
        required: true,
        message: '请输入资讯内容!',
      },
    ],
    component: 'Input',
    componentProps: {
      placeholder: '请输入资讯内容',
    },
    slot: 'infoContent',
  },
  // {
  //   field: 'coverImgId',
  //   label: '',
  //   component: 'InputTextArea',
  //   slot: 'image',
  //   show: false,
  // },
  // {
  //   field: 'imgIds',
  //   label: '添加图片：',
  //   component: 'InputTextArea',
  //   slot: 'image',
  //   required: true,
  // },
];
