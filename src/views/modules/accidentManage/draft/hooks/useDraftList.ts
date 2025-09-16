import { getBasicColumns } from '../data/tableData';
import { useTable } from '/@/components/Table';
import { getAccidentReportList, getOrg, queryByType, deleteDraft } from '../services';
import { useI18n } from '/@/hooks/web/useI18n';
import { FormProps } from '/@/components/Table';
import { useMessage } from '/@/hooks/web/useMessage';
import { nextTick } from 'vue';
import { useReportStore } from '../../accidentReport/store/report';
// import { router } from '/@/router';
import { CompanyData } from '../../accidentReport/data/tableData';
import { ref } from 'vue';
import { useUserStore } from '/@/store/modules/user';
import { getCorp } from '/@/views/modules/accidentManage/accidentReport/services/index';

// 日期中文配置
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
dayjs.locale('zh-cn');

export function useDraftList() {
  const { createMessage } = useMessage();
  const { t } = useI18n();
  const reportTypeStore = useReportStore();
  const userStore = useUserStore();
  const companyData = ref<string[]>(CompanyData.get(userStore.getUserInfo.tenantId)!);
  function getFormConfig(): Partial<FormProps> {
    return {
      labelWidth: 130,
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
          field: `name`,
          label: '报告名称',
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
            xl: 8,
            xxl: 6,
          },
          componentProps: {
            style: {
              width: '100%',
            },
            showSearch: true,
            api: async () => {
              const res = await getCorp();
              const tenantId = userStore.getUserInfo.tenantId;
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
    beforeFetch: async () => {},
    afterFetch: async (value) => {
      const typeDate = await queryByType({ type: 0 });
      const { acc_type, level } = typeDate; //atypeEnums-acc_type(事故/事件类型) level-levelEnum(事故/事件分类)
      value.map((_record) => {
        //列表字典翻译
        _record.levelEnum = level[_record.levelEnum];
        _record.atypeEnumsText = '';
        _record.atypeEnums.map((item, index) => {
          _record.atypeEnums[index] = acc_type[item];
        });
        _record.atypeEnumsText = _record.atypeEnums.join('，');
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

  const handleDelete = async (params) => {
    console.log(typeof params.id);
    await deleteDraft({ id: params.id });
    createMessage.success('操作成功');
    reloads();
  };

  const reloads = async () => {
    await nextTick(() => {
      setTimeout(() => {
        reload();
      }, 200);
    });
  };

  return {
    registerTable,
    handleDelete,
    reloads,
  };
}
