import { ref, onMounted,watch } from 'vue';
import { getBasicColumns } from '../data/tableData';
import { useTable } from '/@/components/Table';
import {
  fetchList
} from '/@/api/modules/system/sysUserApi';
import { getAccidentReportList, getOrg, exportAcc, queryByType, countDraft } from '../services';
import { useI18n } from '/@/hooks/web/useI18n';
import { FormProps } from '/@/components/Table';
import { useModal } from '/@/components/Modal';
import { useDrawer } from '/@/components/Drawer';
import { useUserStore } from '/@/store/modules/user';
import { useReportStore } from '../store/report';
import { useMessage } from '/@/hooks/web/useMessage';
// 日期中文配置
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
import { downloadByData } from '/@/utils/file/download';
import { router } from '/@/router';
dayjs.locale('zh-cn');
import { CompanyData } from '../../accidentReport/data/tableData';
import { getCorp } from '/@/views/modules/accidentManage/accidentReport/services/index';
export function useAccidentReportData() {
  // 初始化弹出框
  const [registerModal, { openModal, closeModal }] = useModal();
  // 初始化抽屉
  const [registerDrawer, { openDrawer, closeDrawer }] = useDrawer();
  const [reportDrawer, { openDrawer: openReportDrawer, closeDrawer: closeCustomerDrawer }] =
    useDrawer();
  const { t } = useI18n();
  const { createMessage } = useMessage();
  const keyword = ref('')
  const useStore = useUserStore();
  const reportTypeStore = useReportStore();
  // const companyData = ref<string[]>(CompanyData.get(useStore.getUserInfo.tenantId)!);

  function getFormConfig(): Partial<FormProps> {
    return {
      labelWidth: 140,
      showAdvancedButton: true,
      autoAdvancedLine: 1,
      alwaysShowLines: 1,
      actionColOptions: {
        xxl: { span: 8, offset: 16 },
      },
      // 日期选择框格式
      fieldMapToTime: [
        [
          'occurDate',
          ['occurStartTime', 'occurEndTime'],
          ['YYYY-MM-DD 00:00:00', 'YYYY-MM-DD 23:59:59'],
        ],
        [
          'reportTime',
          ['createStartTime', 'createEndTime'],
          ['YYYY-MM-DD 00:00:00', 'YYYY-MM-DD 23:59:59'],
        ],
      ],
      schemas: [
        {
          field: `accNo`,
          label: '事故事件编号',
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
          field: `statEnum`,
          label: '事故事件阶段',
          component: 'Select',
          componentProps: {
            style: {
              width: '100%',
            },
            options: [
              { label: '事故事件调查', value: 1 },
              { label: '报告审批', value: 2 },
              { label: '报告审批不通过', value: 3 },
              { label: '措施整改', value: 4 },
              { label: '验收整改', value: 5 },
              { label: '事故事件完结', value: 10 },
            ]
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
          {
          field: 'nowOptUser',
          label: '当前处理人',
          colProps: {
            xl: 8,
            xxl: 6,
          },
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
            };
          },
        },
         
        {
          field: 'baseId',
          label: '事业部/产品线',
          colProps: {
            xl: 8,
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
                setFieldsValue({ factId: undefined, wshpId: undefined });
                // updateSchema 更新form配置项
                updateSchema({
                  field: 'factId',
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
                        setFieldsValue({ wshpId: undefined });
                        updateSchema({
                          field: 'wshpId',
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
          field: 'baseId',
          label: '制造基地',
          colProps: {
            xl: 8,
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
                setFieldsValue({ factId: undefined, wshpId: undefined });
                // updateSchema 更新form配置项
                updateSchema({
                  field: 'factId',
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
                        setFieldsValue({ wshpId: undefined });
                        updateSchema({
                          field: 'wshpId',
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
          field: 'factId',
          label: '厂区',
          colProps: {
            xl: 8,
            xxl: 6,
          },
          component: 'Select',
        },
        {
          field: 'wshpId',
          label: '车间',
          colProps: {
            xl: 8,
            xxl: 6,
          },
          component: 'Select',
        },
        {
          field: `occurDate`,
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
          field: `reportTime`,
          label: '事故/事件上报时间',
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
          field: 'levelEnum',
          label: t('事故/事件分类'),
          component: 'ApiSelect',
          componentProps: () => {
            return {
              api: async () => {
                const option = reportTypeStore.level;
                return option;
              },
            };
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: 'atypeEnums',
          label: t('事故/事件类型'),
          component: 'ApiSelect',
          componentProps: () => {
            return {
              api: async () => {
                const option = reportTypeStore.acc_type;
                return option;
              },
              mode: 'multiple',
              showArrow: true,
            };
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: 'unsafeActEnums',
          label: t('不安全行为'),
          component: 'ApiSelect',
          componentProps: () => {
            return {
              api: async () => {
                const option = reportTypeStore.unsafe_act;
                return option;
              },
              mode: 'multiple',
              showArrow: true,
            };
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: 'lossEnums',
          label: t('损失分类'),
          component: 'ApiSelect',
          componentProps: () => {
            return {
              api: async () => {
                const option = reportTypeStore.loss;
                return option;
              },
              mode: 'multiple',
              showArrow: true,
            };
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: 'influenceEnum',
          label: t('后果影响分类'),
          component: 'ApiSelect',
          componentProps: () => {
            return {
              api: async () => {
                const option = reportTypeStore.influence;
                return option;
              },
            };
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: 'unsafeEnvEnums',
          label: t('不安全状态'),
          component: 'ApiSelect',
          componentProps: () => {
            return {
              api: async () => {
                const option = reportTypeStore.unsafe_env;
                return option;
              },
              mode: 'multiple',
              showArrow: true,
            };
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: 'managerFlawEnums',
          label: t('管理和系统缺陷'),
          component: 'ApiSelect',
          componentProps: () => {
            return {
              api: async () => {
                const option = reportTypeStore.manager_flaw;
                return option;
              },
              mode: 'multiple',
              showArrow: true,
            };
          },
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: `partyInfo`,
          label: t('当事人姓名'),
          component: 'Input',
          colProps: {
            xl: 8,
            xxl: 6,
          },
        },
        {
          field: 'corpName',
          label: '企业名称',
          component: 'ApiSelect',
          colProps: {
            span: 6,
          },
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
        },
      ],
    };
  }

  // 初始化表格
  const [registerTable, { getForm, reload }] = useTable({
    title: '',
    columns: getBasicColumns(),
    api: getAccidentReportList,
    bordered: true,
    useSearchForm: true,
    formConfig: getFormConfig(),
    showIndexColumn: false,
    showTableSetting: false,
    clickToRowSelect: false,
    beforeFetch: async () => { },
    afterFetch: async (value) => {
      const typeDate = await queryByType({ type: 0 });
      const { acc_type, level } = typeDate; //atypeEnums-acc_type(事故/事件类型) level-levelEnum(事故/事件分类)
      // 提交完整报告 编辑 审批 上传附件
      // stat===2 & 登录人为审批人 展示 审批按钮
      // stat===1 & 登录人为创建人 显示 提交完整报告按钮
      // stat===2||stat===3 & 登录人为创建人 显示 编辑按钮
      // stat===4||stat===6||stat===10 & 登录人为创建 显示 上传附件按钮
      value.map((_record) => {
        //列表字典翻译
        _record.levelEnum = level[_record.levelEnum];
        _record.atypeEnumsText = '';
        _record.atypeEnums.map((item, index) => {
          _record.atypeEnums[index] = acc_type[item];
        });
        _record.atypeEnumsText = _record.atypeEnums.join('，');
        //列表操作按钮权限判断是否展示
        const loginEmpno = useStore.getUserInfo.empno;
        let text = '';
        let text2 = '';
        if (
          _record.action &&
          _record.action.includes('countersign') &&
          loginEmpno === _record.approveInfo.split('-')[1]
        ) {
          text2 = '加签'; //审批人加签 可以和审批按钮同时存在
        } else if (
          (_record.stat === 4 || _record.stat === 5 || _record.stat === 6 || _record.stat === 10) &&
          useStore.getUserInfo.orgVos.length > 0 &&
          _record.levelEnum === '损工事故'
        ) {
          text2 = '填报损失工时'; //事故审批通过之后显示 一直显示 EHS基地负责人 有损工(损工事故类型12)
        }
        if (_record.stat === 2 && loginEmpno === _record.approveInfo.split('-')[1]) {
          text = '审批';
        } else if (_record.stat === 1 && loginEmpno === _record.createInfo.split('-')[1]) {
          text = '提交完整报告';
        } else if (_record.stat === 3 && loginEmpno === _record.createInfo.split('-')[1]) {
          text = '编辑';
        } else if (
          (_record.stat === 4 || _record.stat === 5 || _record.stat === 6 || _record.stat === 10) &&
          loginEmpno === _record.createInfo.split('-')[1]
        ) {
          text = '上传附件';
        }
        _record.btnText = text;
        _record.btnText2 = text2;
      });
    },
    fetchSetting: {
      listField: 'records',
    },
    rowKey: 'id',
    actionColumn: {
      width: 280,
      title: t('equipment.action.btn1'),
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  // 事故/事件报告列表导出
  const isLoading = ref(false);
  const handleExport = async () => {
    isLoading.value = true;
    const { getFieldsValue } = getForm();
    const params = { ...getFieldsValue() };
    const blob = await exportAcc(params);
    downloadByData(
      blob,
      '事故事件数据列表' + '_' + dayjs().format('YYYY-MM-DD HH-mm-ss') + '.xlsx',
    );
    createMessage.success(`导出成功！`);
    isLoading.value = false;
  };
  //点击审批 上传附件弹出框
  const openModalHandle2 = (params) => {
    if (params.btnText2 === '加签') {
      params.btnType = 'countersign';
      openModal(true, {
        ...params,
        componentName: 'Countersign',
      });
    } else if (params.btnText2 === '填报损失工时') {
      params.btnType = 'ReportLostWorkingHours';
      openModal(true, {
        ...params,
        componentName: 'ReportLostWorkingHours',
      });
    }
  };

  const openModalHandle = (params) => {
    reportTypeStore.setNo(params?.no);
    if (params.btnText === '编辑') {
      reportTypeStore.setAddtype(3);
      openReportDrawer(true, {
        title: '编辑完整报告',
        type: 2,
        reportId: params.id,
        addType: 3,
        editType: 'report',
        draftNo: true,
      });
    } else if (params.btnText === '提交完整报告') {
      reportTypeStore.setAddtype(2);
      openReportDrawer(true, {
        title: '提交完整报告',
        type: 2,
        reportId: params.id,
        addType: 2,
        editType: 'report',
      });
    } else if (params.btnText === '审批') {
      params.btnType = 'other';
      openModal(true, {
        ...params,
        componentName: 'ApproveForm',
      });
    } else if (params.btnText === '上传附件') {
      params.btnType = 'other';
      openModal(true, {
        ...params,
        componentName: 'UploadFile',
      });
    }
  };

  //查看日志抽屉
  const openDrawerHandle = (params) => {
    openDrawer(true, params);
  };

  //跳转到详情页
  const jumpDetails = (params) => {
    router.push({
      path: '/accidentDetails',
      query: {
        id: params.id,
        stat: params.stat,
        reportId: params.reportId,
        type: params.stat === 1 ? '1' : '2', //0初报 1快报 2完整报告 wdy自己定义 方便到详情展示对应的内容
      },
    });
  };

  //跳转到草稿页
  const jumpDraft = () => {
    router.push({
      path: '/accidentManage/draft',
    });
  };

  //跳转到事故/事件新增页面
  const jumpAddReport = (_r) => {
    router.push({
      path: _r === '1' ? '/addAccidentReport' : '/addCompleteReport',
      query: {
        stat: _r,
      },
    });
  };

  const count = ref();
  onMounted(async () => {
    count.value = await countDraft({});
  });

  return {
    registerTable,
    handleExport,
    openModalHandle,
    openModalHandle2,
    registerModal,
    reload,
    closeModal,
    openModal,
    registerDrawer,
    openDrawerHandle,
    jumpDetails,
    jumpAddReport,
    jumpDraft,
    closeDrawer,
    count,
    isLoading,
    reportDrawer,
    openReportDrawer,
    closeCustomerDrawer,
  };
}
