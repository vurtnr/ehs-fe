import { ref, watch } from 'vue';
import { getBasicColumns } from '../tableData';
import { useTable } from '/@/components/Table';
import { useMessage } from '/@/hooks/web/useMessage';
import { listWithCondition, getOrg, exportWithCondition, queryByType } from '../services';
// import { useDangerStore } from '../store';
import { useModal } from '/@/components/Modal';
import { useDrawer } from '/@/components/Drawer';
// import { useRoute } from 'vue-router';
import { useI18n } from '/@/hooks/web/useI18n';
import { isNumber, isString } from '/@/utils/is';
import { FormProps } from '/@/components/Table';
import { selectOrgApi, selectPageListApi } from '/@/views/modules/enterpriseFiles/service'
import { info } from '../services';
// 日期中文配置
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import { downloadByData } from '/@/utils/file/download';
dayjs.locale('zh-cn');

export function useListData() {
  const currentTab = ref('全部')
  // const store = useDangerStore();
  // 初始化消息提醒
  const { createMessage } = useMessage();
  // 初始化模态窗口
  const [registerModal, { openModal }] = useModal();
  // 初始化抽屉
  const [registerDrawer, { openDrawer }] = useDrawer();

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
      fieldMapToTime: [
        ['createTime', ['startTime', 'endTime'], ['YYYY-MM-DD 00:00:00', 'YYYY-MM-DD 23:59:59']],
      ],
      schemas: [
        {
          field: 'bu',
          component: 'ApiSelect',
          label: '事业部/产品线',
          colProps: {
            xl: 12,
            xxl: 6,
          },
          componentProps: ({ }) => {
            return {
              api: selectOrgApi,
              params: {
                orgType: 1,
                parentId: 0
              },
              showSearch: true,
              resultField: 'records',
              labelField: 'orgName',
              valueField: 'id',
              optionFilterProp: 'label',
              placeholder: '请选择',
            };
          },
        },
        {
          field: 'enterpriseIds',
          component: 'ApiSelect',
          label: '所属公司',
          colProps: {
            xl: 12,
            xxl: 6,
          },
          componentProps: ({ }) => {
            return {
              api: selectPageListApi,
              params: {
                status: 0
              },
              showSearch: true,
              resultField: 'records',
              labelField: 'name',
              valueField: 'id',
              optionFilterProp: 'label',
              placeholder: '请选择',
              mode:'multiple'
            };
          },
        },
        {
          field: `hiddenDangerNo`,
          label: '隐患编号',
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
          field: `createTime`,
          label: '上报日期',
          component: 'RangePicker',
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
          field: 'base',
          label: '隐患基地',
          colProps: {
            xl: 12,
            xxl: 6,
          },
          component: 'ApiSelect',
          componentProps: () => {
            const { updateSchema, setFieldsValue } = getForm();

            return {
              api: async () => {
                const res = await getOrg({
                  orgType: 2,
                });
                return Promise.resolve(res);
              },
              // 当切换时 实现三级联动
              onChange: async (value) => {
                const data = await getOrg({ orgType: 3, orgId: value });
                const newOption = data.map((i) => {
                  return {
                    label: i.orgName,
                    value: i.id,
                  };
                });
                setFieldsValue({ factoryArea: undefined, workshop: undefined });
                // updateSchema 更新form配置项
                updateSchema({
                  field: 'factoryArea',
                  componentProps: () => {
                    return {
                      options: newOption,
                      onChange: async (factoryAreaVal) => {
                        const workshopData = await getOrg({ orgType: 4, orgId: factoryAreaVal });
                        const workshopOption = workshopData.map((i) => {
                          return {
                            label: i.orgName,
                            value: i.id,
                          };
                        });
                        setFieldsValue({ workshop: undefined });
                        updateSchema({
                          field: 'workshop',
                          componentProps: () => {
                            return {
                              options: workshopOption,
                            };
                          },
                        });
                      },
                    };
                  },
                });
              },
              resultField: 'data',
              labelField: 'orgName',
              valueField: 'id',
              immediate: false,
            };
          },
        },
        {
          field: 'factoryArea',
          label: '隐患厂区',
          colProps: {
            xl: 12,
            xxl: 6,
          },
          component: 'Select',
        },
        {
          field: 'workshop',
          label: '隐患车间',
          colProps: {
            xl: 12,
            xxl: 6,
          },
          component: 'Select',
        },
        {
          field: 'state',
          label: '处理状态',
          colProps: {
            xl: 12,
            xxl: 6,
          },
          component: 'Select',
          componentProps: {
            options: [
              {
                label: '已提交',
                value: 1,
              },
              {
                label: '已指派',
                value: 2,
              },
              {
                label: '已完成',
                value: 3,
              },
              {
                label: '已验证',
                value: 4,
              },
              {
                label: '已驳回',
                value: 5,
              },
              {
                label: '已退回',
                value: 7,
              },
              {
                label: '已关闭',
                value: 8,
              },
              {
                label: '验证不通过',
                value: 6,
              },
              // {
              //   label: '已逾期',
              //   value: 9,
              // },
              // {
              //   label: '已关闭',
              //   value: 10,
              // },
            ],
          },
        },
        {
          field: `location`,
          label: t('详细地点'),
          component: 'Input',
          colProps: {
            xl: 12,
            xxl: 6,
          },
        },
        {
          field: `description`,
          label: t('隐患描述'),
          component: 'Input',
          colProps: {
            xl: 12,
            xxl: 6,
          },
        },
        {
          field: `isNeedToDispose`,
          label: t('待我处理'),
          component: 'Input',
          show: false,
          colProps: {
            xl: 12,
            xxl: 6,
          },
        },
        {
          field: `expire`,
          label: t('逾期隐患'),
          component: 'Input',
          show: false,
          colProps: {
            xl: 12,
            xxl: 6,
          },
        },
        {
          field: 'troubleType',
          label: t('隐患类型'),
          component: 'ApiSelect',
          componentProps: ({formModel}) => {
            return {
              api: async () => {
                const option = await queryByType({ type: 2,buOrgId: formModel.bu});
                return Promise.resolve(option);
              },
            };
          },
          colProps: {
            xl: 12,
            xxl: 6,
          },
        },
        {
          field: 'type',
          label: t('风险等级'),
          component: 'ApiSelect',
          componentProps: ({formModel}) => {
            return {
              api: async () => {
                const option = await queryByType({ type: 1,buOrgId:formModel.bu });
                return Promise.resolve(option);
              },
            };
          },
          colProps: {
            xl: 12,
            xxl: 6,
          },
        },
      ],
    };
  }
  // 表格选择数据使用
  const checkedKeys = ref<Array<string | number>>([]);
  // 初始化表格
  const [registerTable, { getSelectRowKeys, reload, getForm, getColumns }] = useTable({
    title: '隐患列表',
    columns: getBasicColumns(),
    api: listWithCondition,
    bordered: true,
    useSearchForm: true,
    formConfig: getFormConfig(),
    showIndexColumn: false,
    showTableSetting: false,
    // tableSetting: {
    //   // 是否显示刷新按钮
    //   redo: false,
    //   // 是否显示尺寸调整按钮
    //   size: false,
    //   // 是否显示字段调整按钮
    //   setting: true,
    //   // 是否显示全屏按钮
    //   fullScreen: false
    // },
    // showTableSetting: false,
    clickToRowSelect: false,
    beforeFetch: async (params) => {
      try {
        let appendParams = {};
        let data:Recordable = {}
        if (params.endTime && params.startTime && params.startTime === params.endTime) {
          const day = dayjs(params.startTime).format('YYYY-MM-DD');
          const startTime = dayjs(day).startOf('day').format('YYYY-MM-DD HH:mm:ss');
          const endTime = dayjs(day).endOf('day').format('YYYY-MM-DD HH:mm:ss');
          appendParams = { startTime, endTime };
        }
        
      if(currentTab.value == '与我有关'){
        data.isMyDanger = 1
      }else if(currentTab.value == '部门隐患'){
        data.deptDanger = 1
      }
        return { ...params, ...appendParams,...data };
      } catch (e) { }
    },
    afterFetch: (value) => {
      value.map((item) => {
        item.realName = item.realName + '-' + item.informantDept;
      });
    },
    fetchSetting: {
      listField: 'records',
    },
    rowKey: 'id',
    actionColumn: {
      width: 350,
      title: t('equipment.action.btn1'),
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  //切换页签
  watch(currentTab, () => {
    if (currentTab.value) {
      reload()
    }
  })
  // 表格checkbox选择数据事件
  function onSelectChange(selectedRowKeys: (string | number)[]) {
    checkedKeys.value = selectedRowKeys;
  }
  // 显示驳回、指派、完成和验证组件
  async function handleClick(
    ids: number | string = '',
    action = 'reject',
    state?: number,
    time?: string,
    hiddenDangerNo?: string,
    buId?:number
  ) {
    let params = {};
    // 判断是单个处理还是批量处理
    if (isNumber(ids)) {
      if (action == 'reject') {
        params = { id: ids, modalTitle: state === 2 ? t('退回隐患') : t('驳回隐患'), state, time };
      } else if (action == 'assign') {
        params = { id: ids, modalTitle: t('指派隐患'), state, time,buId };
      } else if (action == 'complete') {
        params = { id: ids, modalTitle: t('完成隐患'), state, time };
      } else if (action == 'test') {
        params = { id: ids, modalTitle: t('验证隐患'), state, time };
      } else if (action == 'look') {
        openDrawer(true, ids);
        return;
      } else if (action == 'close') {
        params = { id: ids, modalTitle: t('关闭隐患') };
      } else if (action == 'upload') {
        params = { id: ids, modalTitle: t('编辑隐患'), state, time, hiddenDangerNo };
        const res = await info({ hiddenDangerNo: hiddenDangerNo! });
        params = { ...params, res };
        openModal(true, {
          ...params,
          action,
          componentName: 'DangerForm',
        });
      }
    } else if (isString(ids)) {
      openDrawer(true, ids);
      return;
    } else {
      if (getSelectRowKeys().length === 0) {
        createMessage.warn(t('请选择要处理的隐患'));
        return false;
      }
      const ids = getSelectRowKeys().join(',');
      const delParams = { id: ids };
      console.log(delParams);
      return;
    }
    openModal(true, {
      ...params,
      action,
      componentName: 'DangerForm',
    });
  }
  // 上传隐患
  async function uploadModal(action: string) {
    openModal(true, {
      modalTitle: action == 'upload' ? '上报隐患' : '批量上报隐患',
      action,
      componentName: 'DangerForm',
    });
  }
  // 隐患列表导出
  const handleExport = async () => {
    const { getFieldsValue } = getForm();
    const params = { ...getFieldsValue() };
    const keys = ref<string[]>([]);
    getColumns().map((item: any) => {
      if (!item.defaultHidden) {
        keys.value.push(String(item.dataIndex));
      }
    });
    // console.log(params);
    const blob = await exportWithCondition(params);
    downloadByData(
      blob,
      '隐患列表_' + dayjs().format('YYYY-MM-DD HH-mm-ss') + '_' + dayjs() + '.xlsx',
    );
  };
  // 获取状态tag颜色
  const getColor = (state: number) => {
    if (state == 1) {
      return 'orange';
    } else if (state == 2) {
      return 'cyan';
    } else if (state == 3) {
      return 'blue';
    } else if (state == 4) {
      return 'green';
    } else if (state == 5) {
      return 'error';
    } else if (state == 6) {
      return 'red';
    } else if (state == 7) {
      return '#f50';
    } else if (state == 9) {
      return '#D9001B';
    } else if (state == 10) {
      return '#9A9292';
    } else {
      return '#BBB';
    }
  };
  // 待我处理
  function myJob() {
    const { submit, setFieldsValue } = getForm();
    setFieldsValue({ isNeedToDispose: 1, expire: null });
    submit();
  }
  // 逾期隐患按钮
  const overdue = () => {
    const { submit, setFieldsValue } = getForm();
    setFieldsValue({ expire: 1, isNeedToDispose: null });
    submit();
  };
  return {
    currentTab,
    registerTable,
    onSelectChange,
    handleClick,
    registerModal,
    getSelectRowKeys,
    checkedKeys,
    reload,
    openModal,
    uploadModal,
    registerDrawer,
    openDrawer,
    myJob,
    handleExport,
    getColor,
    overdue,
  };
}
