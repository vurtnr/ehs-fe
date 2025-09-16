import { ref } from 'vue';
import { getBasicColumns } from '../tableData';
import { useTable } from '/@/components/Table';
import { useMessage } from '/@/hooks/web/useMessage';
import { getBaseNames, getScoreList } from '../services';
// import { useDangerStore } from '../store';
import { useModal } from '/@/components/Modal';
// import { useRoute } from 'vue-router';
import { useI18n } from '/@/hooks/web/useI18n';
import { isNumber } from '/@/utils/is';
import { FormProps } from '/@/components/Table';
import { getOrg } from '/@/views/modules/hiddenDanger/services';
// 日期中文配置
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import { downloadByData } from '/@/utils/file/download';
dayjs.locale('zh-cn');

export function useListData() {
  // const store = useDangerStore();
  // 初始化消息提醒
  const { createMessage } = useMessage();
  // 初始化模态窗口
  const [registerModal, { openModal }] = useModal();
  
  const { t } = useI18n();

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
      fieldMapToTime: [['createTime', ['startTime', 'endTime'], 'YYYY-MM-DD 00:00:00']],
      schemas: [
        {
          field: `realname`,
          label: '员工姓名',
          component: 'Input',
          componentProps: {
            style: {
              width: '100%',
            },
          },
          colProps: {
            xl: 12,
            xxl: 6,
          },
        },
        {
          field: 'userId',
          label: '工号',
          colProps: {
            xl: 12,
            xxl: 6,
          },
          component: 'Input',
        },
        {
          field: 'deptName',
          label: '所属部门',
          colProps: {
            xl: 12,
            xxl: 6,
          },
          component: 'Input',
        },
        {
          field: 'buIds',
          label: '积分来源',
          colProps: {
            xl: 12,
            xxl: 6,
          },
          component: 'ApiSelect',
          componentProps: () => {
            return {
              mode:'multiple',
              api: async () => {
              let res = await getOrg({ orgType: 1 })
              const option = res?.map((item) => {
                return {
                  label: item.orgName,
                  value: item.id,
                };
              });
              return Promise.resolve(option);
            },
            resultField: 'data',
            };
          },
        },
        {
          field: 'baseName',
          label: '所属基地',
          colProps: {
            xl: 12,
            xxl: 6,
          },
          ifShow: false,
          component: 'ApiSelect',
          componentProps: () => {
            return {
              api: async () => {
                const res = await getBaseNames();
                const option = res?.map((item) => {
                  return {
                    label: item,
                    value: item,
                  };
                });
                return Promise.resolve(option);
              },
              // resultField: 'data',
              // labelField: 'data',
              // valueField: 'data',
              immediate: false,
            };
          },
        },
      ],
    };
  }
  // 表格选择数据使用
  const checkedKeys = ref<Array<string | number>>([]);
  // 初始化表格
  const [registerTable, { getSelectRowKeys, getSelectRows, reload, getForm }] = useTable({
    title: '积分列表',
    columns: getBasicColumns(),
    api: getScoreList,
    bordered: true,
    useSearchForm: true,
    formConfig: getFormConfig(),
    showIndexColumn: false,
    showTableSetting: false,
    clickToRowSelect: false,
    fetchSetting: {
      listField: 'records',
    },
    rowKey: 'id',
    actionColumn: {
      width: 260,
      title: t('equipment.action.btn1'),
      dataIndex: 'action',
      fixed: 'right',
    },
  });
  // 表格checkbox选择数据事件
  function onSelectChange(selectedRowKeys: (string | number)[]) {
    checkedKeys.value = selectedRowKeys;
  }
  // 显示积分日志、发放积分组件
  async function handleClick(ids: number | string = '',orgId:number | string, action = 'reject') {
    let params = {};
    // 判断是单个处理还是批量处理
    if (isNumber(ids)) {
      if (action == 'log') {
        params = { id: ids,orgId, modalTitle: t('积分日志'),componentName: 'IntegralTable', };
      } else if (action == 'change') {
        params = { id: ids,orgId, modalTitle: t('发放积分') };
      } 
    } else {
      // if (getSelectRowKeys().length === 0) {
      //   createMessage.warn(t('请选择处理的隐患'));
      //   return false;
      // }
      // let tip = false;
      // // 判断多选的状态是否一致
      // getSelectRows().forEach((item, index) => {
      //   if (index + 1 < getSelectRows().length && getSelectRows().length > 1) {
      //     tip = item.state !== getSelectRows()[index + 1].state;
      //   }
      // });
      // if (tip) {
      //   createMessage.warn(t('请选择状态一致的隐患'));
      //   return false;
      // }
      // const ids = getSelectRowKeys().join(',');
      if (action == 'log') {
        params = { id: ids,orgId, modalTitle: t('积分日志'),componentName: 'IntegralTable', };
      } else if (action == 'change') {
        params = { id: ids,orgId, modalTitle: t('发放积分') };
      } 
    }
    openModal(true, {
      componentName: 'IntegralForm',
      ...params,
      action,
    });
  }
  // 指定员工发放积分
  async function uploadModal(action: string) {
    let title = ''
    let componentName = 'IntegralForm'
    if(action == 'upload'){
      title = '指定员工发放积分'
    }else if(action == 'batchUpload'){
      title = '批量发放积分'
    }else if(action == 'summary'){
      title = '积分汇总'
      componentName = 'Summer'
    }
    openModal(true, {
      action,
      modalTitle:title,
      componentName: componentName,
    });
  }
  // 列表导出
  // const handleExport = async () => {
  //   const { getFieldsValue } = getForm()
  //   const params = { ...getFieldsValue() }
  //   console.log(params)
  //   const blob = await exportWithCondition(params);
  //   downloadByData(blob, '积分列表_' + dayjs().format('YYYY-MM-DD HH-mm-ss') + '_' + dayjs() + '.xlsx');
  // }
  return {
    registerTable,
    onSelectChange,
    handleClick,
    registerModal,
    getSelectRowKeys,
    checkedKeys,
    reload,
    openModal,
    uploadModal,
    // handleExport
  };
}
