import { getBasicColumns } from '../data/tableData';
import { useTable } from '/@/components/Table';
import { queryPreReportList, getOrg, exportPreReport } from '../services';
import { useI18n } from '/@/hooks/web/useI18n';
import { FormProps } from '/@/components/Table';
import { useModal } from '/@/components/Modal';
import { statOptionsPre } from '../../type';
import { downloadByData } from '/@/utils/file/download';
import { router } from '/@/router';
import { Modal } from 'ant-design-vue';
import { createVNode, ref } from 'vue';
import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
import { useMessage } from '/@/hooks/web/useMessage';
import { getCorp } from '/@/views/modules/accidentManage/accidentReport/services/index';
import { useUserStore } from '/@/store/modules/user';
// 日期中文配置
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
dayjs.locale('zh-cn');

export function usePreReportList() {
  const useStore = useUserStore();
  // 初始化弹出框
  const [registerModalPre, { openModal, closeModal }] = useModal();
  const { t } = useI18n();
  const { createMessage } = useMessage();
  function getFormConfig(): Partial<FormProps> {
    return {
      labelWidth: 120,
      showAdvancedButton: true,
      autoAdvancedLine: 1,
      alwaysShowLines: 1,
      actionColOptions: {
        xxl: { span: 8, offset: 16 },
      },
      // 日期选择框格式
      fieldMapToTime: [
        ['createTime', ['startTime', 'endTime'], ['YYYY-MM-DD 00:00:00', 'YYYY-MM-DD 23:59:59']],
      ],
      schemas: [
        {
          field: `name`,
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
          field: `buId`,
          label: '事业部/产品线',
          component: 'ApiSelect',
          componentProps: ({formActionType}) => {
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
                  onChange: async(buId)=>{
                    let baseList = await getOrg({
                      orgType: 2,
                      orgId:buId
                    })
                    formActionType.setFieldsValue({baseName:''})
                    formActionType.updateSchema({
                      field:'baseName',
                      componentProps: ()=>{
                        return {
                          options:baseList.map(item=>({
                            label:item.orgName,
                            value:item.id
                          }))
                        }
                      }
                    })
                  },
                  resultField: 'data',
                  immediate: true,
                };
              },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: `corpName`,
          label: '企业名称',
          component: 'ApiSelect',
          componentProps: {
            style: {
              width: '100%',
            },
            showSearch: true,
            api: async () => {
              const res = await getCorp();
              const tenantId = useStore.getUserInfo.tenantId;
              const keys = tenantId == 1 ? 'CMBU' : tenantId == 2 ? 'ESBU' : 'MMBU';
              const option = res[keys].map((item) => {
                return {
                  label: item,
                  value: item,
                };
              });
              return Promise.resolve(option);
            },
            immediate: true,
            resultField: 'data',
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: 'baseName',
          label: t('制造基地'),
          component: 'Select',
          componentProps: () => {
            return {
              options:[]
            };
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: `createTime`,
          label: '事故/事件发生日期',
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
          field: 'stat',
          label: t('状态'),
          component: 'Select',
          componentProps: {
            options: statOptionsPre,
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
  const [registerTable, { reload, getForm }] = useTable({
    title: '',
    columns: getBasicColumns(),
    api: queryPreReportList,
    bordered: true,
    useSearchForm: true,
    formConfig: getFormConfig(),
    showIndexColumn: false,
    showTableSetting: false,
    clickToRowSelect: false,
    beforeFetch: async () => {},
    afterFetch: () => {},
    fetchSetting: {
      listField: 'records',
    },
    rowKey: 'id',
    actionColumn: {
      width: 250,
      title: t('equipment.action.btn1'),
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  //点击 上报事故 弹出框
  const openReportModal = () => {
    const params = { title: '上报事故/事件初报', type: 'add' };
    openModal(true, {
      ...params,
      componentName: 'PreReport',
    });
  };

  // 点击关闭事故/事件初报 弹出框
  const closeReportModal = (params) => {
    if (params.stat === 0) {
      Modal.confirm({
        title: () => '草稿中存在已保存的事故/事件快报',
        icon: () => createVNode(ExclamationCircleOutlined),
        content: () =>
          createVNode(
            'div',
            { style: 'color:red;' },
            '如果关闭事故/事件，同步删除已保存的事故/事件快报，是否确定关闭？',
          ),
        onOk() {
          closeModalInfo(params);
        },
        onCancel() {
          console.log('Cancel');
        },
        class: 'test',
      });
      return false;
    } else {
      closeModalInfo(params);
    }
  };

  const closeModalInfo = (params) => {
    params.title = '关闭事故/事件初报';
    params.type = 'close';
    openModal(true, {
      ...params,
      componentName: 'CloseAccident',
    });
  };

  //跳转到详情页
  const jumpAccidentDetails = (params) => {
    router.push({
      path: '/accidentDetails',
      query: {
        id: params.accId,
        stat: params.accStat,
        reportId: params.id,
        type: '0', //0初报 1快报 2完整报告 wdy自己定义 方便到详情展示对应的内容
      },
    });
  };

  // 事故/事件初报告列表导出
  const isLoading = ref(false);
  const handleExport = async () => {
    isLoading.value = true;
    const { getFieldsValue } = getForm();
    const params = { ...getFieldsValue() };
    const blob = await exportPreReport(params);
    downloadByData(
      blob,
      '事故事件初报列表' + '_' + dayjs().format('YYYY-MM-DD HH-mm-ss') + '.xlsx',
    );
    createMessage.success(`导出成功！`);
    isLoading.value = false;
  };

  const editPreReport = (params) => {
    params.title = '编辑事故/事件初报';
    params.type = 'edit';
    openModal(true, {
      ...params,
      componentName: 'PreReport',
    });
  };

  return {
    registerTable,
    openReportModal,
    closeReportModal,
    jumpAccidentDetails,
    registerModalPre,
    reload,
    isLoading,
    closeModal,
    handleExport,
    editPreReport,
  };
}
