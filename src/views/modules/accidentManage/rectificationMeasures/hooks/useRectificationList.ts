import { getBasicColumns } from '../data/tableData';
import { useTable } from '/@/components/Table';
import { queryCorrectList, queryCorrectOpr } from '../services';
import { useI18n } from '/@/hooks/web/useI18n';
import { FormProps } from '/@/components/Table';
import { useModal } from '/@/components/Modal';
import { useDrawer } from '/@/components/Drawer';
import { statOptions } from '../../type';
import { useUserStore } from '/@/store/modules/user';
import {ref} from 'vue'
import {
  fetchList
} from '/@/api/modules/system/sysUserApi';
// 日期中文配置
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
dayjs.locale('zh-cn');

export function useRectificationList() {
  // 初始化弹出框
  const [registerModal, { openModal, closeModal }] = useModal();
  // 初始化抽屉
  const [registerDrawer, { openDrawer, closeDrawer }] = useDrawer();
  const { t } = useI18n();
  const useStore = useUserStore();
  const keyword = ref('')
  function getFormConfig(): Partial<FormProps> {
    return {
      labelWidth: 100,
      showAdvancedButton: true,
      autoAdvancedLine: 1,
      alwaysShowLines: 1,
      actionColOptions: {
        xxl: { span: 8, offset: 16 },
      },
      // 日期选择框格式
      fieldMapToTime: [
        [
          'createTime',
          ['planStartTime', 'planEndTime'],
          ['YYYY-MM-DD 00:00:00', 'YYYY-MM-DD 23:59:59'],
        ],
      ],
      schemas: [
        {
          field: `no`,
          label: '事故/事件编号',
          component: 'Input',
          componentProps: {
            style: {
              width: '100%',
            },
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: `accName`,
          label: '事故/事件名称',
          component: 'Input',
          componentProps: {
            style: {
              width: '100%',
            },
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: `correctTitle`,
          label: '整改措施',
          component: 'Input',
          componentProps: {
            style: {
              width: '100%',
            },
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: 'stat',
          label: t('状态'),
          component: 'Select',
          componentProps: {
            options: statOptions,
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: `createTime`,
          label: '计划完成时间',
          component: 'RangePicker',
          componentProps: {
            style: {
              width: '100%',
            },
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: 'oprInfos',
          label: t('责任人'),
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
                            optionFilterProp:'label',
                            api: async (params: { query: string }) => {
                              const res = await fetchList(params);
                              const option = res?.records.map((item) => {
                                return {
                                  label: item.realname + '-' + item.staffNumber + (item.dept ? '-' + item.dept : ''),
                                  value: item.staffNumber
                                };
                              });
                              return Promise.resolve(option);
                            },
                            style: {
                              width: '100%',
                            },
                            params: {
                              query: keyword.value,
                            },
                            onSearch: (value: string) => {
                              keyword.value = value;
                            },
            }
            // return {
            //   showSearch:true,
            //   api: async () => {
            //     const option = await queryCorrectOpr({});
            //     const arr = option.map((item) => ({
            //       label: item.oprInfos,
            //       value: item.oprInfos,
            //     }));
            //     return Promise.resolve(arr);
            //   },
            // };
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
      ],
    };
  }
  // 初始化表格
  const [registerTable, { reload }] = useTable({
    title: '',
    columns: getBasicColumns(),
    api: queryCorrectList,
    bordered: true,
    useSearchForm: true,
    formConfig: getFormConfig(),
    showIndexColumn: false,
    showTableSetting: false,
    clickToRowSelect: false,
    beforeFetch: async () => {},
    afterFetch: (value) => {
      value.map((_record) => {
        const loginEmpno = useStore.getUserInfo.empno;
        let text = '';
        if (
          (_record.stat === 1 || _record.stat === 3) &&
          loginEmpno === _record.oprInfos.split('-')[1]
        ) {
          text = '完成';
        } else if (_record.stat === 2 && loginEmpno === _record.createInfo.split('-')[1]) {
          text = '验收';
        }
        _record.btnText = text;
      });
    },
    fetchSetting: {
      listField: 'records',
    },
    rowKey: 'id',
    actionColumn: {
      width: 200,
      title: t('equipment.action.btn1'),
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  //点击 完成和验收 弹出框
  const openModalHandle = (params) => {
    const compontent = params.btnText === '完成' ? 'CompleteForm' : 'CheckForm';
    openModal(true, {
      ...params,
      componentName: compontent,
    });
  };

  //查看日志抽屉
  const openDrawerHandle = (params) => {
    openDrawer(true, params);
  };

  return {
    registerTable,
    openModalHandle,
    registerModal,
    reload,
    closeModal,
    closeDrawer,
    registerDrawer,
    openDrawerHandle,
    openDrawer,
  };
}
