import { FormSchema, useForm } from '/@/components/Form';
import { useTable, BasicColumn, ActionItem, EditRecordRow } from '/@/components/Table';
import { getTenantList } from '/@/views/firstPage/services';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { useReportStore } from '../store/report';
import { selectOrgApi } from '/@/views/modules/enterpriseFiles/service'
import type { UploadFile, UploadProps, UploadChangeParam } from 'ant-design-vue';
import dayjs, { Dayjs } from 'dayjs';
import {
  getBaseAuthor,
  getConsignee,
  getQueryAllReport,
  getSaveAccidentReport,
  getSaveDraft,
} from '../addEditReport/services';
import { CompanyData } from '../data/tableData';
import { computed, nextTick, ref, unref, watch } from 'vue';
import { useUserStore } from '/@/store/modules/user';
import { useGlobSetting } from '/@/hooks/setting';
import { getOrg } from '/@/views/modules/hiddenDanger/services';
import { ReportType, SelectType } from '../enums';
import { useMessage } from '/@/hooks/web/useMessage';
import { useModal } from '/@/components/Modal';
import { regexpPhoneCall } from '/@/utils';
import {
  queryReportById,
  reportBatch,
  FileItem,
  getUserByEmplid,
  queryDraftById,
  // getDeptLeader,
  selectOrgUserByOrgId,
  ReportBase,
  getCorp,
} from '../services';
import { getAppEnvConfig } from '/@/utils/env';
import { queryReportByIdes } from '/@/views/modules/accidentManage/noticeBoard/services/index';
const buList = ref<Recordable[]>([])
getOrg({ orgType: 1 }).then(res => {
  buList.value = res
})
export const useCreateReport = (reportType?: number, fn?: Function) => {
  const { VITE_GLOB_API_URL, VITE_GLOB_LOCATION } = getAppEnvConfig();
  const userStore = useUserStore();
  const store = useReportStore();
  const keyword = ref<string>('');
  const keyText = ref<string>('');
  const keyPeople = ref<string>('');
  const needToShow = ref<boolean>(false);
  const lossToShow = ref<boolean>(false);
  const analysisOther = ref<boolean>(false);
  const imgList = ref<Array<UploadFile>>([]); //图片列表
  const videoList = ref<Array<UploadFile>>([]); // 视频列表
  const fileList = ref<Array<UploadFile>>([]); //文件列表
  const header = ref<Record<string, any>>({
    authorization: userStore.getToken,
  });
  const createInfo = ref<string>(
    userStore.getUserInfo.realname +
    '-' +
    userStore.getUserInfo.empno +
    '-' +
    userStore.getUserInfo.userDepts[0].deptName,
  );
  const bodyInjured = computed(() => store.getInjured);
  //userStore.getUserInfo.tenantId
  const [registerModal, { openModal, closeModal }] = useModal();
  const { createMessage } = useMessage();
  const loading = ref<boolean>(false);
  const reportLoading = ref<boolean>(false);
  const facList = ref<Array<{ label: string; value: number }>>([]);
  const baseList = ref<Array<{ label: string; value: number }>>([]);
  const wshpList = ref<Array<{ label: string; value: number }>>([]);
  const videoName = ref<string>('');
  const video = ref<string>('');
  const accId = ref<string>('');
  const baseId = ref<string>('');
  const companyData = ref<string[]>(CompanyData.get(userStore.getUserInfo.tenantId)!);
  const analysisList = computed(() => store.getAnalysis);
  const initialize = computed(() => store.getInitialize);
  const unsafeActOther = ref<boolean>(false);
  const unsafeEnvOther = ref<boolean>(false);
  const managerFlawOther = ref<boolean>(false);
  const reportBaseData = ref<ReportBase>();
  const imgIds = ref<string[]>([]);
  const { uploadUrl, globalLocation } = useGlobSetting();
  const buttonMap = new Map([
    [1, '上报并发送通知'],
    [2, '确认提交'],
  ]);
  const hjwrList = computed(() => store.getLossEnv)
  const ccssList = computed(() => store.getLossMoney)
  const dateTimeTemp = ref();
  const timeTemp = ref();

  const disabledDate = (current: Dayjs) => {
    return current < dayjs().startOf('day');
  };
  const disabledOccurrenceDate = (current: Dayjs) => {
    let vailderInfo: boolean;
    if (dateTimeTemp.value) {
      vailderInfo = current && current > dayjs(dateTimeTemp.value).endOf('day');
    } else {
      vailderInfo = current && current > dayjs().endOf('day');
    }
    return vailderInfo;
  };
  const range = (start: number, end: number) => {
    const result: Array<number> = [];
    for (let i = start; i < end; i++) {
      result.push(i);
    }
    return result;
  };
  const disabledTime = () => {
    let valideInfo: object;
    if (timeTemp.value) {
      valideInfo = {
        disabledHours: () => range(timeTemp.value.split(':')[0], 24),
        disabledMinutes: () => range(timeTemp.value.split(':')[1], 60),
        disabledSeconds: () => range(timeTemp.value.split(':')[2], 60),
      };
    } else {
      valideInfo = {};
    }
    return valideInfo;
  };
  const getOriginFormSchema = (): FormSchema[] => {
    return [
      {
        field: 'name',
        component: reportType === 1 ? 'Input' : 'ApiSelect',
        rules: [{ required: true, trigger: 'blur', type: 'string' }],
        label: '事故/事件名称',
        componentProps: () => {
          let componentProps: Record<string, any> = {
            style: {
              width: '35rem',
            },
          };
          if (reportType! > 1) {
            componentProps = {
              ...componentProps,
              showSearch: true,
              allowClear: false,
              api: async () => {
                const res = await getQueryAllReport();
                const option = res?.map((item) => {
                  return {
                    label: item.name,
                    value: item.id,
                    no: item.no,
                    id: item.id,
                  };
                });
                return Promise.resolve(option);
              },
              onChange: async (_, data) => {
                const { no, id } = data;
                setFieldsValue({ no, id });
                loadReportSource(id, no);
              },
              immediate: true,
            };
          } else {
            componentProps = {
              ...componentProps,
              showCount: true,
              maxlength: 50,
            };
          }
          return componentProps;
        },
        colProps: {
          span: 12,
        },
      },
      {
        field: 'no',
        label: '事故/事件编号',
        show: reportType! > 1,
        component: 'Input',
        componentProps: {
          style: {
            width: '35rem',
          },
          disabled: true,
        },
        colProps: {
          span: 12,
        },
      },
      {
        field: 'id',
        label: ' ',
        show: false,
        component: 'Input',
      },
      {
        field: 'entry1',
        label: '',
        component: 'Input',
        slot: 'entry1',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'buId',
        label: '事业部',
        component: 'ApiSelect',
        // defaultValue: userStore.getUserInfo.tenantId,
        rules: [{ required: true, trigger: 'blur', type: 'number' }],
        colProps: {
          span: 12,
        },
        componentProps: () => {
          return {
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
            onChange: async (e) => {
              let res = await getOrg({ orgType: 2, orgId: e, parentId: 0 })
              let baseList = res.map(item => ({ label: item.orgName, value: item.id }))
              baseId.value = '';
              setFieldsValue({
                baseId: undefined,
                baseName: undefined,
                factId: undefined,
                wshpId: undefined,
                wshpName: undefined,
              });
              wshpList.value = [];
              updateSchema({
                field: 'baseId',
                componentProps: () => {
                  return {
                    options: baseList,
                    onChange: async (value, item) => {
                      baseId.value = item.value;
                      setFieldsValue({
                        factId: undefined,
                        wshpId: undefined,
                        wshpName: undefined,
                      });
                      wshpList.value = [];
                      updateSchema({
                        field: 'wshpId',
                        label: '车间',
                        component: 'Select',
                        colProps: {
                          span: 12,
                        },
                        componentProps: {
                          style: {
                            width: '35rem',
                          },
                          options: wshpList.value,
                        },
                      });
                      const res = await getOrg({ orgType: SelectType.FAC, orgId: value });
                      facList.value = res.map((i) => ({ label: i.orgName, value: i.id }));
                      setFieldsValue({
                        baseName: item.label,
                      });
                      updateSchema({
                        field: 'factId',
                        label: '厂区',
                        component: 'Select',
                        rules: [{ required: false, type: 'number', trigger: 'blur' }],
                        colProps: {
                          span: 12,
                        },
                        componentProps: {
                          style: {
                            width: '35rem',
                          },
                          options: facList.value,
                        },
                      });
                    },
                  }
                }
              })
            },
            // disabled: true,
            style: {
              width: '35rem',
            },
            resultField: 'data',
            immediate: true,
            allowClear: false,

          };
        },
      },
      {
        field: 'baseId',
        label: '制造基地',
        component: 'Select',
        rules: [{ required: true, type: 'number', trigger: 'blur' }],
        colProps: {
          span: 12,
        },
        componentProps: () => {
          return {
            options: unref(baseList),
            allowClear: false,
            showSearch: true,
            placeholder: '请选择',
            onChange: async (value, item) => {
              baseId.value = item.value;
              setFieldsValue({
                factId: undefined,
                wshpId: undefined,
                wshpName: undefined,
              });
              wshpList.value = [];
              updateSchema({
                field: 'wshpId',
                label: '车间',
                component: 'Select',
                colProps: {
                  span: 12,
                },
                componentProps: {
                  style: {
                    width: '35rem',
                  },
                  options: wshpList.value,
                },
              });
              const res = await getOrg({ orgType: SelectType.FAC, orgId: value });
              facList.value = res.map((i) => ({ label: i.orgName, value: i.id }));
              setFieldsValue({
                baseName: item.label,
              });
              updateSchema({
                field: 'factId',
                label: '厂区',
                component: 'Select',
                rules: [{ required: false, type: 'number', trigger: 'blur' }],
                colProps: {
                  span: 12,
                },
                componentProps: {
                  style: {
                    width: '35rem',
                  },
                  options: facList.value,
                },
              });
            },
            immediate: true,
            style: {
              width: '35rem',
            },
          };
        },
      },
      {
        field: 'corpName',
        label: '企业',
        component: 'ApiSelect',
        rules: [{ required: true, trigger: 'blur', type: 'string' }],
        colProps: {
          span: 12,
        },
        componentProps: {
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
          style: {
            width: '35rem',
          },
        },
      },
      {
        field: 'factId',
        label: '厂区',
        rules: [{ required: false, type: 'number', trigger: 'blur' }],
        component: 'Select',
        colProps: {
          span: 12,
        },
        componentProps: {
          options: unref(facList),
          style: {
            width: '35rem',
          },
          onChange: async (value, item) => {
            if (item == undefined) {
              setFieldsValue({
                wshpId: undefined,
                factName: undefined,
                wshpName: undefined,
              });
              wshpList.value = [];
            } else {
              setFieldsValue({
                wshpId: undefined,
                factName: item.label,
              });
              const res = await getOrg({ orgType: SelectType.WORKSHOPS, orgId: value });
              wshpList.value = res.map((i) => ({ label: i.orgName, value: i.id }));
              setFieldsValue({
                factName: item.label,
              });
            }
            updateSchema({
              field: 'wshpId',
              label: '车间',
              component: 'Select',
              colProps: {
                span: 12,
              },
              componentProps: {
                style: {
                  width: '35rem',
                },
                options: wshpList.value,
              },
            });
          },
        },
      },
      {
        field: 'wshpId',
        label: '车间',
        component: 'Select',
        colProps: {
          span: 12,
        },
        componentProps: {
          style: {
            width: '35rem',
          },
          options: unref(wshpList),
          onChange: async (e, item) => {
            if (e) {
              setFieldsValue({
                wshpName: item.label,
              });
            } else {
              setFieldsValue({
                wshpName: '',
              });
            }
            // const { baseId, factId, levelEnum } = getFieldsValue();
            // if (levelEnum) {
            //   await getReportConsignee(levelEnum, baseId, factId);
            // }
          },
        },
      },
      {
        field: 'occurAddress',
        label: '具体事发地点',
        required: true,
        component: 'Input',
        componentProps: {
          showCount: true,
          maxlength: 50,
          style: {
            width: '35rem',
          },
        },
        rules: [
          {
            max: 50,
            message: '最大字数为50',
          },
        ],
        colProps: {
          span: 12,
        },
      },
      {
        field: 'dateTime',
        label: '事故/事件发生日期',
        component: 'DatePicker',
        required: true,
        componentProps: {
          disabledDate: disabledOccurrenceDate,
          valueFormat: 'YYYY-MM-DD',
          style: {
            width: '35rem',
          },
        },
        colProps: {
          span: 12,
        },
      },
      {
        field: 'time',
        label: '事故/事件发生时间',
        component: 'TimePicker',
        required: true,
        componentProps: {
          // disabledTime: disabledTime,
          valueFormat: 'HH:mm:ss',
          style: {
            width: '35rem',
          },
        },
        colProps: {
          span: 12,
        },
      },
      {
        field: 'personManager',
        label: '',
        component: 'Input',
        slot: 'personManager',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'witnessInfo',
        label: '目击者',
        component: 'ApiSelect',
        required: false,
        componentProps: () => {
          return {
            mode: 'tags',
            maxTagCount: 1,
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
            style: {
              width: '35rem',
            },
            onChange: (e) => {
              setFieldsValue({ witnessInfo: e.length > 0 ? [e[e.length - 1]] : undefined });
            },
            params: {
              req: keyword.value,
            },
            onSearch: (value: string) => {
              keyword.value = value;
            },
          };
        },
        colProps: {
          span: 12,
        },
      },
      {
        field: 'witnessPhone',
        label: '目击者联系方式',
        component: 'Input',
        colProps: {
          span: 12,
        },
        componentProps: {
          style: {
            width: '35rem',
          },
        },
        rules: [
          {
            required: false,
            message: '请输入正确的联系方式',
            trigger: 'blur',
            pattern: /^1[3456789]\d{9}$/,
          },
        ],
      },
      {
        field: 'investInfo',
        label: '调查组组长',
        component: 'ApiSelect',
        show: reportType === 2,
        rules: [{ required: true, trigger: 'blur', type: 'array' }],
        componentProps: () => {
          return {
            mode: 'multiple',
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
            style: {
              width: '35rem',
            },
            params: {
              req: keyText.value,
            },
            onSearch: (value: string) => {
              keyText.value = value;
            },
            immediate: true,
          };
        },
        colProps: {
          span: 12,
        },
      },
      {
        field: 'investInfos',
        label: '调查组成员',
        component: 'ApiSelect',
        show: reportType === 2,
        rules: [{ required: true, trigger: 'blur', type: 'array' }],
        componentProps: () => {
          return {
            mode: 'multiple',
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
            style: {
              width: '35rem',
            },
            params: {
              req: keyPeople.value,
            },
            onSearch: (value: string) => {
              keyPeople.value = value;
            },
            onChange: (value) => {
              const array = value.map((item) => {
                const regex = /-(.*?)-/;
                const match = item.match(regex);
                const id = match[1];
                return id;
              });
              setFieldsValue({ investIds: array });
            },
            immediate: true,
          };
        },
        colProps: {
          span: 12,
        },
      },
      {
        field: 'entry2',
        label: '',
        component: 'Input',
        slot: 'entry2',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'levelEnum',
        label: '事故/事件分类',
        component: 'RadioGroup',
        rules: [{ required: true, type: 'number', trigger: 'blur' }],
        slot: 'aeclassic',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'influenceEnum',
        label: '后果影响分类',
        rules: [{ required: true, type: 'number', trigger: 'blur' }],
        component: 'RadioGroup',
        slot: 'influence',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'atypeEnums',
        label: '事故/事件类型',
        required: true,
        component: 'CheckboxGroup',
        slot: 'atypeEnums',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'lossEnums',
        label: '损失分类',
        required: true,
        component: 'CheckboxGroup',
        slot: 'lossEnums',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'lossMoneyEnums',
        label: '',
        show: false,
        component: 'InputTextArea',
        defaultValue: '',
        slot: 'lossMoneyEnums',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'economyLoss',
        label: '',
        show: false,
        component: 'InputTextArea',
        defaultValue: '',
        slot: 'economyLoss',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'lossEnvEnums',
        label: '',
        show: false,
        defaultValue: '',
        component: 'InputTextArea',
        slot: 'lossEnvEnums',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'impactDesc',
        label: '',
        show: false,
        defaultValue: '',
        component: 'InputTextArea',
        slot: 'impactDesc',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'eventDesc',
        label: '事故/事件描述',
        required: true,
        component: 'InputTextArea',
        componentProps: {
          placeholder: '请输入事故/事件描述',
          showCount: true,
          maxlength: 1000,
        },
        colProps: {
          span: 24,
        },
      },
      {
        field: 'imgIds',
        label: '事故/事件照片',
        component: 'Input',
        required: false,
        colProps: {
          span: 24,
        },
        slot: 'imgList',
      },
      {
        field: 'videoBlock',
        label: '事故/事件现场视频',
        required: false,
        component: 'Input',
        colProps: {
          span: 22,
        },
        slot: 'video',
      },
      {
        field: 'accidentCorrect',
        label: '现场处置和控制措施',
        required: true,
        component: 'InputTextArea',
        componentProps: {
          placeholder: '请输入现场处置和控制措施',
          showCount: true,
          maxlength: 1000,
        },
        colProps: {
          span: 24,
        },
      },
      {
        field: 'accidentCause',
        label: '事故/事件原因',
        rules: [
          {
            required: reportType === 1 ? false : true,
            trigger: 'blur',
            type: 'string',
            message: '请输入事故/事件原因',
          },
        ],
        show: reportType === 1,
        defaultValue: '',
        component: 'InputTextArea',
        componentProps: {
          placeholder: '请输入事故/事件原因',
          showCount: true,
          maxlength: 1000,
        },
        colProps: {
          span: 24,
        },
      },
      {
        field: 'entry3',
        label: '',
        component: 'Input',
        show: reportType === 2,
        slot: 'entry3',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'analysis',
        label: '事故/事件原因分析方法',
        component: 'RadioGroup',
        show: reportType === 2,
        required: false,
        colProps: {
          span: 24,
        },
        slot: 'analysis',
      },
      {
        field: 'analysisOther',
        label: '',
        show: false,
        component: 'InputTextArea',
        componentProps: {
          showCount: true,
          maxlength: 50,
          placeholder: '请输入',
          style: {
            width: '35rem',
          },
        },
        rules: [
          {
            max: 50,
            message: '最大字数为50',
          },
        ],
        colProps: {
          span: 24,
        },
      },
      {
        field: 'directCause',
        label: '直接原因描述',
        required: reportType === 2,
        component: 'InputTextArea',
        show: reportType === 2,
        defaultValue: '',
        componentProps: {
          placeholder: '请输入直接原因描述',
          showCount: true,
          maxlength: 1000,
        },
        rules: [
          {
            max: 1000,
            message: '最大字数为1000',
          },
        ],
        colProps: {
          span: 24,
        },
      },
      {
        field: 'indirectCause',
        label: '间接原因/根本原因描述',
        show: reportType === 2,
        required: reportType === 2,
        component: 'InputTextArea',
        componentProps: {
          placeholder: '请输入间接原因/根本原因描述',
          maxlength: 1000,
        },
        rules: [
          {
            max: 1000,
            message: '最大字数为1000',
          },
        ],
        colProps: {
          span: 24,
        },
      },
      {
        field: 'unsafeActEnums',
        component: 'CheckboxGroup',
        label: '不安全的行为',
        show: reportType === 2,
        colProps: {
          span: 24,
        },
        slot: 'unsafeActEnums',
      },
      {
        field: 'unsafeActDesc',
        label: '不安全的行为',
        component: 'InputTextArea',
        show: reportType === 2,
        componentProps: {
          placeholder: '不安全行为的具体分析和描述，如没有，则填写无',
          showCount: true,
          maxlength: 1000,
        },
        colProps: {
          span: 24,
        },
      },
      {
        field: 'unsafeEnvEnums',
        label: '不安全的状态/环境',
        show: reportType === 2,
        component: 'CheckboxGroup',
        colProps: {
          span: 24,
        },
        slot: 'unsafeEnvEnums',
      },
      {
        field: 'unsafeEnvDesc',
        label: '不安全的状态/环境',
        component: 'InputTextArea',
        show: reportType === 2,
        componentProps: {
          placeholder: '不安全的状态/环境的具体分析和描述，如没有，则填写无',
          showCount: true,
          maxlength: 1000,
        },
        colProps: {
          span: 24,
        },
      },
      {
        field: 'managerFlawEnums',
        label: '管理和系统缺陷',
        required: false,
        component: 'CheckboxGroup',
        show: reportType === 2,
        colProps: {
          span: 24,
        },
        slot: 'managerFlawEnums',
      },
      {
        field: 'managerFlawDesc',
        label: '管理和系统缺陷',
        component: 'InputTextArea',
        show: reportType === 2,
        componentProps: {
          placeholder: '管理和系统缺陷的具体分析和描述，如没有，则填写无',
          showCount: true,
          maxlength: 1000,
        },
        colProps: {
          span: 24,
        },
      },
      {
        field: 'causeOther',
        label: '其他类别',
        component: 'InputTextArea',
        show: reportType === 2,
        componentProps: {
          placeholder: '其他类别描述，如没有，则填写无',
          showCount: true,
          maxlength: 1000,
        },
        colProps: {
          span: 24,
        },
      },
      {
        field: 'entry4',
        label: '',
        component: 'Input',
        show: reportType === 2,
        slot: 'entry4',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'protectiveMeasure',
        label: '',
        component: 'Input',
        show: reportType === 2,
        slot: 'protectiveMeasure',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'entry5',
        label: '',
        component: 'Input',
        show: reportType === 2,
        slot: 'entry5',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'fileList',
        label: '',
        // required: true,
        component: 'Upload',
        colProps: {
          span: 24,
        },
        slot: 'fileList',
      },
      {
        field: 'fileTable',
        label: '',
        // required: true,
        component: 'Upload',
        colProps: {
          span: 24,
        },
        slot: 'fileTable',
      },
      {
        field: 'levelOther',
        label: '',
        show: false,
        component: 'Input',
      },
      {
        field: 'atypeOther',
        label: '',
        show: false,
        component: 'Input',
      },
      {
        field: 'lossOther',
        label: '',
        show: false,
        component: 'Input',
      },
      {
        field: 'baseName',
        label: '',
        show: false,
        component: 'Input',
      },
      {
        field: 'factName',
        label: '',
        show: false,
        component: 'Input',
      },
      {
        field: 'wshpName',
        label: '',
        show: false,
        component: 'Input',
      },
      {
        field: 'id',
        label: '',
        show: false,
        component: 'Input',
      },
      {
        field: 'deptName',
        label: '',
        show: false,
        defaultValue: userStore.getUserInfo.tenantName,
        component: 'Input',
      },
      {
        field: 'unsafeActOther',
        label: '',
        show: false,
        component: 'Input',
      },
      {
        field: 'unsafeEnvOther',
        label: '',
        show: false,
        component: 'Input',
      },
      {
        field: 'managerFlawOther',
        label: '',
        show: false,
        component: 'Input',
      },
      {
        field: 'reportInfo',
        label: '',
        show: false,
        component: 'Input',
      },
      {
        field: 'approveInfo',
        label: '',
        show: false,
        component: 'Input',
      },
    ];
  };
  // 快报/完整报告表单
  const [
    registerForm,
    { getFieldsValue, updateSchema, validate, setFieldsValue, clearValidate, resetFields },
  ] = useForm({
    labelWidth: 170,
    schemas: getOriginFormSchema(),
    showActionButtonGroup: false,
    actionColOptions: {
      span: 24,
    },
  });

  watch(
    initialize,
    async (newval) => {
      if (newval) {
        const res = await queryReportByIdes({ id: newval });
        await nextTick();
        const { buId, baseId, occurTime, id, ...obj } = res;
        const date = res.occurTime.split(' ');
        res.dateTime = date[0];
        dateTimeTemp.value = res.dateTime;
        res.time = date[1];
        timeTemp.value = res.time;
        // console.log(res,888);

        setFieldsValue({
          baseId: Number(res?.baseId),
          buId: Number(res?.buId),
          dateTime: dateTimeTemp.value,
          time: timeTemp.value,
          ...obj,
        });
        imgIds.value = res?.imgIds;
        imgList.value = (res?.imgIds || []).map((item) => {
          return {
            uid: '-1',
            name: 'image.png',
            status: 'done',
            url: VITE_GLOB_LOCATION + item,
            key: item,
          };
        });
        reportBaseData.value = {
          reportId: res?.id,
          createInfo: res?.createInfo,
          createTime: res?.createTime,
          corpName: res?.corpName,
        };
        let baseRes = await getOrg({ orgType: 2, orgId: buId, parentId: 0 })
        baseList.value = baseRes.map(item => ({ label: item.orgName, value: item.id }))
        const newData = await getOrg({ orgType: 3, orgId: res.baseId });
        facList.value = newData.map((i) => ({ label: i.orgName, value: i.id }));
        updateSchema({
          field: 'baseId',
          componentProps: () => {
            return {
              options: baseList.value,
              style: {
                width: '35rem',
              },
            }
          }
        })
        updateSchema({
          field: 'factId',
          label: '厂区',
          component: 'Select',
          rules: [{ required: false, type: 'number', trigger: 'blur' }],
          colProps: {
            span: 12,
          },
          componentProps: {
            style: {
              width: '35rem',
            },
            options: facList.value,
          },
        });
      }
      store.setInitialize(undefined);
    },
    {
      immediate: true,
      deep: true,
    },
  );
  const flowTaskId = ref<number>();
  // 加载数据
  async function loadReportSource(reportId: number, no?: string, editType?: string) {
    try {
      reportLoading.value = true;
      accId.value = reportId.toString();
      let res: Record<string, any> = {};
      if (editType == 'draft') {
        //草稿
        res = await queryDraftById({ id: reportId });
      } else {
        //事故简报
        res = await queryReportById({ no, id: reportId });
      }
      baseId.value = res.baseId;
      if (res?.reportBase) {
        delete res?.reportBase.stat;
        reportBaseData.value = res?.reportBase;
      }
      res.buId = Number(res.buId);
      res.baseId = Number(res.baseId);
      res.factId = res.factId ? Number(res.factId) : undefined;
      res.witnessInfo = res.witnessInfo ? [res.witnessInfo] : [];
      res.wshpId = res.wshpId == '' ? [] : Number(res.wshpId);
      res.investInfo = res.investInfo === '' ? undefined : res.investInfo;
      res.investInfos = res.investInfos === '' ? [] : res.investInfos;
      const date = res.occurTime.split(' ');
      res.dateTime = date[0];
      dateTimeTemp.value = res.dateTime;
      res.time = date[1];
      timeTemp.value = res.time;
      const baseList = await getOrg({ orgType: SelectType.BASE, orgId: res.buId });
      const factList = await getOrg({ orgType: SelectType.FAC, orgId: res.baseId });
      updateSchema({
        field: 'baseId',
        componentProps: () => {
          return {
            options: baseList.map((i) => ({ label: i.orgName, value: i.id })),
            style: {
              width: '35rem',
            },
          }
        }
      })
      updateSchema({
        field: 'factId',
        componentProps: {
          options: factList.map((i) => ({ label: i.orgName, value: i.id })),
        },
      });
      if (res.factId) {
        const wshpList = await getOrg({ orgType: SelectType.WORKSHOPS, orgId: res.factId });
        updateSchema({
          field: 'wshpId',
          componentProps: {
            options: (wshpList || []).map((i) => ({ label: i.orgName, value: i.id })),
          },
        });
      }
      setFieldsValue({ dateTime: res.occurTime });
      setFieldsValue({ time: res.time });

      const list = (res.party || []).map((item) => {
        // item.partyInfo = item.partyInfo ? [item.partyInfo] : '';
        item.partyInfo = item.partyInfo ? item.partyInfo : '';
        return {
          ...item,
          editable: true,
        };
      });
      if (
        res.analysis == unref(analysisList)[analysisList.value.length - 1].value &&
        res.analysis != ''
      ) {
        analysisOther.value = true;
        setFieldsValue({ analysisOther: res.analysisOther });
      } else {
        analysisOther.value = false;
      }
      const correct = (res.correct || []).map((item) => ({
        ...item,
        editable: true,
        createInfo: createInfo.value,
      }));
      updateSchema([
        {
          field: 'lossMoneyEnums',
          show: reportType === 2 && res.lossEnums.includes(1),
        },
        {
          field: 'economyLoss',
          show: reportType === 2 && res.lossEnums.includes(1),
        },
        {
          field: 'lossEnvEnums',
          show: reportType === 2 && res.lossEnums.includes(2),
        },
        {
          field: 'impactDesc',
          show: reportType === 2 && res.lossEnums.includes(2),
        },
      ]);
      if (res.directCause === '') {
        res.directCause = res.accidentCause;
      }
      changeLossClassification(res.lossEnums);
      setCorrectData(correct);
      setTableData(list);
      console.log(res, 99);
      setFieldsValue({ ...res, lossEnvEnums: 2, lossMoneyEnums: 2 });
      reportLoading.value = false;
      clearValidate();
      nextTick();
      setTableDataFun(res?.attachment || []);
      // fileList.value = res.attachment;
      fileListData.value = res.attachment;
      video.value = res?.video;
      videoList.value = res?.video
        ? [
          {
            url: VITE_GLOB_LOCATION + res?.video,
            uid: '',
            name: 'video',
            preview: VITE_GLOB_LOCATION + res?.video,
          },
        ]
        : [];
      imgIds.value = res?.imgIds;
      imgList.value = (res.imgIds || []).map((item) => {
        return {
          uid: '-1',
          name: 'image.png',
          status: 'done',
          url: VITE_GLOB_LOCATION + item,
          key: item,
        };
      });
      if (res?.flowTaskId) {
        flowTaskId.value = res?.flowTaskId;
        await store.setFlowTaskId(res?.flowTaskId);
      }
    } catch (e) {
      // createMessage.error(e.message);
      setTimeout(() => {
        fn!();
      }, 2000);
    }
  }
  //新增报告   自动带入用户bu
  async function loadBu() {
    let userInfo = userStore.getUserInfo
    // console.log(userInfo, 890);
    let buObj = userInfo.orgRole.find(item => item.orgType == 1)
    if (buObj) {
      setFieldsValue({ buId: buObj.orgId });

      const baseList = await getOrg({ orgType: SelectType.BASE, orgId: buObj.orgId });
      updateSchema({
        field: 'baseId',
        componentProps: () => {
          return {
            options: baseList.map((i) => ({ label: i.orgName, value: i.id })),
            onChange: async (value, item) => {
              baseId.value = item.value;
              setFieldsValue({
                factId: undefined,
                wshpId: undefined,
                wshpName: undefined,
              });
              wshpList.value = [];
              updateSchema({
                field: 'wshpId',
                label: '车间',
                component: 'Select',
                colProps: {
                  span: 12,
                },
                componentProps: {
                  style: {
                    width: '35rem',
                  },
                  options: wshpList.value,
                },
              });
              const res = await getOrg({ orgType: SelectType.FAC, orgId: value });
              facList.value = res.map((i) => ({ label: i.orgName, value: i.id }));
              setFieldsValue({
                baseName: item.label,
              });
              updateSchema({
                field: 'factId',
                label: '厂区',
                component: 'Select',
                rules: [{ required: false, type: 'number', trigger: 'blur' }],
                colProps: {
                  span: 12,
                },
                componentProps: {
                  style: {
                    width: '35rem',
                  },
                  options: facList.value,
                },
              });
            },
            style: {
              width: '35rem',
            },
          }
        }
      })

    }
  }
  async function changeAccLevel(e) {
    setFieldsValue({ levelEnum: e.target.value });
    if (e.target.value !== store.getLevel[store.getLevel.length - 1].value) {
      setFieldsValue({ levelOther: '' });
    }
    // const { baseId, factId } = getFieldsValue();
    // if (baseId && factId) {
    //   await getReportConsignee(e.target.value, baseId, factId);
    // }
  }

  async function getReportConsignee() {
    const { reportInfo, baseId, factId, levelEnum } = getFieldsValue();
    if (reportInfo && reportInfo !== '') {
      store.setReportInfo(reportInfo);
    } else {
      const params = {
        buId: userStore.getUserInfo.tenantId.toString(),
        baseId: baseId.toString(),
        factId: (factId || '').toString(),
        levelEnum,
      };
      if(params.levelEnum == 10){
        params.levelEnum = 4
      }
      const res = await getConsignee(params);
      store.setReportInfo(res);
    }
  }
  async function getReportDeptLeader() {
    const { approveInfo } = getFieldsValue();
    const newMap = new Map([
      [1, 1],
      [2, 1001],
      [3, 1083],
    ]);
    if (approveInfo && approveInfo !== '') {
      store.setDeptLeader(approveInfo);
    } else {
      const res = await selectOrgUserByOrgId({
        nodeId: newMap.get(userStore.getUserInfo.tenantId),
        orgType: 1,
      });
      const newRes = await selectOrgUserByOrgId({
        nodeId: baseId.value,
        orgType: 2,
      });
      res.map((item) => {
        if (item.type == 23) {
          store.setDeptLeader(item.personNameList.join(','));
        }
      });
      newRes.map((item) => {
        if (item.type == 2) {
          store.setBaseLeader(item.personNameList.join(','));
        }
      });
    }
  }

  async function changeInfluence(e) {
    setFieldsValue({ influenceEnum: e.target.value });
  }

  function changeAccType(e) {
    setFieldsValue({ atypeEnums: e });
    const types = getFieldsValue().atypeEnums;
    if (types.includes(store.getAccType[store.getAccType.length - 1].value)) {
      needToShow.value = true;
    } else {
      needToShow.value = false;
      setFieldsValue({ atypeOther: '' });
    }
  }
  //事故/事件原因分析 选中按钮给输入框赋值(暂时不需要)
  function changeUnsafe(e, data, name: string, keys: string) {
    setFieldsValue({ [name]: e });
    const types = getFieldsValue()[name];
    if (types && types.length > 0 && types.includes(data[data.length - 1].value)) {
      fliterShowOther(keys, true);
    } else {
      fliterShowOther(keys, false);
      setFieldsValue({ [keys]: '' });
    }
    switch (name) {
      case 'unsafeActEnums':
        fliterText(e, data, 'unsafeActDesc');
        break;
      case 'unsafeEnvEnums':
        fliterText(e, data, 'unsafeEnvDesc');
        break;
      case 'managerFlawEnums':
        fliterText(e, data, 'managerFlawDesc');
        break;
    }
  }
  function fliterShowOther(e: string, type: boolean) {
    switch (e) {
      case 'unsafeActOther':
        unsafeActOther.value = type;
        break;
      case 'unsafeEnvOther':
        unsafeEnvOther.value = type;
        break;
      case 'managerFlawOther':
        managerFlawOther.value = type;
        break;
    }
  }
  async function fliterText(val, data, name) {
    if (val) {
      const str: string[] = [];
      let text = (await getFieldsValue()[name]) || '';
      data.map((item) => {
        if (text.indexOf(item.label) > -1) {
          text = text.replace(item.label, '');
        }
        if (val.indexOf(item.value) !== -1 && text.indexOf(item.label) === -1) {
          str.push(item.label);
        }
      });
      setFieldsValue({ [name]: str.join(' ') + text });
    }
  }
  function changeLossClassification(checkedValue: Array<number>) {
    setFieldsValue({ lossEnums: checkedValue });
    if (reportType !== 1) {
      updateSchema([
        {
          field: 'lossMoneyEnums',
          show: checkedValue.includes(1),
        },
        {
          field: 'economyLoss',
          show: checkedValue.includes(1),
        },
        {
          field: 'lossEnvEnums',
          show: checkedValue.includes(2),
        },
        {
          field: 'impactDesc',
          show: checkedValue.includes(2),
        },
      ]);
    }
    if (!checkedValue.includes(1)) {
      setFieldsValue({ lossMoneyEnums: '' });
      setFieldsValue({ economyLoss: '' });
    }
    if (!checkedValue.includes(2)) {
      setFieldsValue({ lossEnvEnums: '' });
      setFieldsValue({ impactDesc: '' });
    }
    if (checkedValue.includes(3)) {
      lossToShow.value = true;
    } else {
      lossToShow.value = false;
      setFieldsValue({ lossOther: '' });
    }
  }

  const submitType = ref<boolean | undefined>(undefined);

  async function handleSubmitReport(type: boolean) {
    submitType.value = type!;
    try {
      await validate();
      const newData = getDataSource();
      if (newData.length > 0) {
        let nameNo = false;
        newData.map((item) => {
          if (!item.partyInfo || item.partyInfo.length === 0) {
            createMessage.error('请填写当事人姓名');
            nameNo = true;
            return;
          }
        });
        if (nameNo) {
          return;
        }
      }
      const { lossEnums, levelEnum } = getFieldsValue();
      // console.log(levelEnum,lossEnums,909);
      // return
      //选择人身伤害、损工事故时   当事人必填
      if (levelEnum == 4 || lossEnums.includes(0)) {
        if (getDataSource().length === 0) {
          createMessage.error('请添加当事人');
          return;
        }
      }

      if (getMeasureDataSource().length === 0 && reportType == 2) {
        createMessage.error('请新增纠正预防措施');
        return;
      }
      let partyInfoBlankCount = 0;
      getDataSource().map((item) => {
        // if (
        //   (!item.isInjured &&
        //     (item.partyInfo === '' ||
        //       item.partyPhone === '' ||
        //       !regexpPhoneCall(item.partyPhone))) ||
        //   (item.isInjured &&
        //     (item.partyInfo === '' ||
        //       item.partyPhone === '' ||
        //       !regexpPhoneCall(item.partyPhone) ||
        //       item.sex === undefined ||
        //       item.injuredEnums.length === 0))
        // ) {
        if (
          (item.isInjured && item.injuredEnums.length === 0) ||
          (item.partyPhone && !regexpPhoneCall(item.partyPhone))
        ) {
          partyInfoBlankCount++;
        }
      });
      let measureBlankCount = 0;
      getMeasureDataSource().map((item) => {
        if (item.correctTitle === '' || item.oprInfos === '' || item.planTime === '') {
          measureBlankCount++;
        }
      });
      if (partyInfoBlankCount > 0) {
        createMessage.error('当事人信息不完整,存在格式错误或者数据为空，请补全');
        return;
      }
      if (measureBlankCount > 0) {
        createMessage.error('纠正预防措施信息不完整，请补全');
        return;
      }
      if (
        reportType === 2 &&
        getFieldsValue().lossEnums.includes(1) &&
        getFieldsValue().economyLoss === ''
      ) {
        createMessage.error('请补充直接经济损失！');
        return;
      }
      if (
        reportType === 2 &&
        getFieldsValue().lossEnums.includes(1) &&
        !getFieldsValue().lossMoneyEnums
      ) {
        createMessage.error('请勾选财产损失分级！');
        return;
      }
      if (
        reportType === 2 &&
        getFieldsValue().lossEnums.includes(2) &&
        getFieldsValue().impactDesc === ''
      ) {
        createMessage.error('请补充环境污染情况及造成的影响描述！');
        return;
      }
      if (
        reportType === 2 &&
        getFieldsValue().lossEnums.includes(2) &&
        !getFieldsValue().lossEnvEnums
      ) {
        createMessage.error('请勾选环境污染分级！');
        return;
      }
       if( reportType === 2 &&
        !getFieldsValue().lossEnums.includes(1)){
          setFieldsValue({lossMoneyEnums:0})
        }
      if( reportType === 2 &&
        !getFieldsValue().lossEnums.includes(2)){
          setFieldsValue({lossEnvEnums:0})
        }

      // return
      if (type) {
        if (reportType === ReportType.INCOMPLETE) {
          await getReportDeptLeader();
        } else {
          await getReportConsignee();
        }
        const params = getFieldsValue();
        baseId.value = params?.baseId;
        openModal(true, {
          name: getFieldsValue().name,
          type: store.getLevel.filter((item) => item.value === getFieldsValue().levelEnum)[0].label,
          desc: getFieldsValue().eventDesc,
          status: reportType,
        });
      } else {
        submit();
      }
    } catch (e) {
      createMessage.error('存在不规范填写字段，请检查后重新提交！');
      console.log(e);
    }
  }
  //表格数据过滤null值的属性
  // async function delValiteData(item) {
  //   if ('cancelCbs' in item) {
  //     delete item?.cancelCbs;
  //   }
  //   if ('submitCbs' in item) {
  //     delete item?.submitCbs;
  //   }
  //   if ('validCbs' in item) {
  //     delete item?.validCbs;
  //   }
  //   return item;
  // }
  // 数据提交
  async function submit(modalRequestParams?: Record<string, any>) {
    try {
      const params = getFieldsValue();
      // console.log(params,'params');
      params.stat = reportType;
      params.party = getDataSource().map((item) => {
        if ('cancelCbs' in item) {
          delete item?.cancelCbs;
        }
        if ('submitCbs' in item) {
          delete item?.submitCbs;
        }
        if ('validCbs' in item) {
          delete item?.validCbs;
        }
        return {
          // ...delValiteData(item),
          ...item,
          isInjured: item.isInjured ? 1 : 0,
        };
      });
      params.log = {
        // oprId: userStore.getUserInfo.empno,
        oprInfo: `${userStore.getUserInfo.realname}-${userStore.getUserInfo.empno}-${userStore.getUserInfo.userDepts[0].deptName}`,
        oprType: store.getAddtype == 3 ? store.getAddtype : reportType,
        nextOprInfo: reportType == 2 ? modalRequestParams?.approveInfos[0] : ''
      };
      // 反显需要数组格式才能反显 上面change事件中处理成了string 如果反显之后不出发change事件直接提交 就会提交成数组格式这里需要处理一下
      params.witnessInfo =
        params.witnessInfo && params.witnessInfo.length > 0 ? params.witnessInfo[0] : '';
      params.occurTime = `${params.dateTime} ${params.time}`;
      params.imgIds = imgList.value.map((item) => {
        if (item?.response) {
          return item?.response.data;
        }
        if (item.url) {
          return item?.url.replace(VITE_GLOB_LOCATION!, '');
        }
      });
      if (video.value) {
        params.video = video.value;
      }
      params.attachment = getDataSourceFun().map((item) => {
        if (item?.key) {
          delete item.key;
        }
        return item;
      });
      if (reportType == 2) {
        params.correct = getMeasureDataSource().map((item) => {
          // return delValiteData(item);
          if ('cancelCbs' in item) {
            delete item?.cancelCbs;
          }
          if ('submitCbs' in item) {
            delete item?.submitCbs;
          }
          if ('validCbs' in item) {
            delete item?.validCbs;
          }
          return item;
        });
      }
      if (reportType == 1) {
        const jsonShot = JSON.stringify(params);
        params.quickShot = jsonShot;
      }
      if (reportBaseData.value) {
        params.reportBase = reportBaseData.value;
      }
      if ('approveInfo' in params) {
        delete params.approveInfo;
      }
      if (flowTaskId.value) {
        params.flowTaskId = flowTaskId.value;
      }
      console.log(params, 909);
      let deptRes = buList.value.find(item => item.id == params.buId)
      if (deptRes) {
        params.deptName = deptRes.orgName
      }
      if (submitType.value) {
        await getSaveAccidentReport({ ...params, ...modalRequestParams });
      } else {
        await getSaveDraft({ ...params });
      }
      createMessage.success('操作成功');
      closeModal();
      fn!();
      resetFields();
      clearValidate();
    } catch (e) {
      console.log('提交失败:', e);
    }
  }

  // 当事人原始表格
  const columns: BasicColumn[] = [
    {
      title: '当事人类别',
      dataIndex: 'type',
      editRow: true,
      editComponent: 'Select',
      editComponentProps({ record }) {
        return {
          options: [
            {
              label: '天合员工',
              value: 1,
            },
            {
              label: '劳务外包',
              value: 2,
            },
            {
              label: '供应商',
              value: 3,
            },
            {
              label: '其他',
              value: 4,
            },
          ],
          onChange: (_value) => {
            record.partyInfo = [];
          },
        };
      },
    },
    {
      title: '当事人姓名',
      dataIndex: 'partyInfo',
      editRow: true,
      editComponent: 'ApiSelect',
      editComponentProps: ({ record }) => {
        return {
          showSearch: true,
          mode: 'multiple',
          maxTagCount: 1,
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
          onChange: async (value, _) => {
            const partyInfo = value[value.length - 1];
            if (partyInfo && partyInfo.length > 0 && partyInfo.indexOf('-') > -1) {
              const partyId = partyInfo.split('-')[1];
              record.partyId = partyId;
              const res = await getUserByEmplid({ emplid: partyId });
              if (record.isInjured) {
                record.employer = res.comDescr;
              }
              record.employer = res.comDescr;
              record.employerName = res.comDescr;
              // const { levelEnum, baseId, factId } = getFieldsValue();
              // if (levelEnum && baseId && factId) {
              //   await getReportConsignee(levelEnum, baseId, factId);
              // }
            }
            record.partyInfo = partyInfo.length > 0 ? partyInfo : undefined;
          },
          onSearch: (value: string) => {
            keyword.value = value;
          },
          immediate: true,
        };
      },
      editDynamicDisabled: ({ record }) => {
        return !record.type;
      },
    },
    {
      title: '联系方式',
      dataIndex: 'partyPhone',
      editRow: true,
      editComponent: 'InputNumber',
      editRule: async (text) => {
        if (text && !regexpPhoneCall(text)) {
          return '请输入正确的手机号';
        }
        return '';
      },
      editComponentProps: {
        style: {
          width: '25rem',
        },
        controls: false,
      },
    },
    {
      title: '性别',
      dataIndex: 'sex',
      editRow: true,
      editComponent: 'Select',
      editComponentProps: {
        options: [
          {
            label: '未知',
            value: 0,
          },
          {
            label: '男',
            value: 1,
          },
          {
            label: '女',
            value: 2,
          },
        ],
      },
    },
    {
      title: '雇佣方',
      dataIndex: 'employer',
      editRow: true,
      editComponent: 'Input',
      editComponentProps: {
        showCount: true,
        maxlength: 50,
      },
    },
    {
      title: '是否人身伤害',
      dataIndex: 'isInjured',
      editRow: true,
      editComponent: 'Checkbox',
      editComponentProps({ record }) {
        return {
          onChange(e) {
            if (!e.target.checked) {
              record.injuredEnums = [];
              record.injureDesc = '';
            }
            //  else {
            //   if (record.employerName !== '') {
            //     record.employer = record.employerName;
            //   }
            // }
            const columns: BasicColumn[] = [];
            getColumns().map((item: Record<string, any>) => {
              if (e.target.checked && item.dataIndex === 'injuredEnums') {
                item.editComponentProps = {
                  mode: 'multiple',
                  options: bodyInjured.value,
                };
              }
              columns.push(item);
            });
            setColumns(columns as BasicColumn[]);
          },
        };
      },
    },
    {
      title: '受伤人体部位',
      dataIndex: 'injuredEnums',
      editRow: true,
      editComponent: 'Select',
      editComponentProps: {
        mode: 'multiple',
        options: bodyInjured.value,
      },
      editDynamicDisabled: ({ record }) => {
        return !record.isInjured;
      },
    },
    {
      title: '人员伤情描述',
      dataIndex: 'injureDesc',
      editRow: true,
      editComponent: 'Input',
      editDynamicDisabled: ({ record }) => {
        return !record.isInjured;
      },
      editComponentProps: {
        showCount: true,
        maxlength: 100,
      },
    },
    {
      title: '',
      dataIndex: 'partyId',
      ifShow: false,
      editComponent: 'Input',
    },
    {
      title: '',
      dataIndex: 'createInfo',
      ifShow: false,
      editComponent: 'Input',
    },
  ];
  const [
    registerTable,
    {
      getDataSource,
      getColumns,
      setColumns,
      setTableData,
      deleteTableDataRecord: deleteTableDataRecordData,
    },
  ] = useTable({
    columns: columns,
    showIndexColumn: true,
    dataSource: [],
    maxHeight: 160,
    actionColumn: {
      width: 160,
      title: '操作',
      dataIndex: 'action',
      // slots: { customRender: 'action' },
    },
    pagination: false,
  });

  // 纠纷措施表格
  const measureColumn: BasicColumn[] = [
    {
      title: '措施名称',
      editRow: true,
      dataIndex: 'correctTitle',
      editComponent: 'Input',
      editComponentProps: {
        maxLength: 100,
      },
    },
    {
      title: '责任人',
      dataIndex: 'oprInfos',
      editRow: true,
      editComponent: 'ApiSelect',
      editComponentProps: () => {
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
          // onChange(value, _) {
          //   updateTableData(index, 'oprId', value.split('-')[1]);
          // },
          params: {
            req: keyword.value,
          },
          onSearch: (value: string) => {
            keyword.value = value;
          },
          immediate: true,
        };
      },
    },
    {
      title: '计划完成时间',
      dataIndex: 'planTime',
      editRow: true,
      editComponent: 'DatePicker',
      editComponentProps: () => ({
        disabledDate: disabledDate,
        valueFormat: 'YYYY-MM-DD',
        style: {
          width: '15rem',
        },
      }),
    },
    // {
    //   title: '',
    //   dataIndex: 'oprId',
    //   ifShow: false,
    //   editComponent: 'Input',
    // },
    {
      title: '',
      dataIndex: 'createInfo',
      ifShow: false,
      editComponent: 'Input',
    },
    {
      title: '',
      dataIndex: 'accName',
      ifShow: false,
      editComponent: 'Input',
    },
    {
      title: '',
      dataIndex: 'employerName',
      ifShow: false,
      editComponent: 'Input',
    },
  ];

  const [
    registerMeasureTable,
    {
      getDataSource: getMeasureDataSource,
      // updateTableData,
      setTableData: setCorrectData,
      deleteTableDataRecord: deleteTableDataRecordTable,
    },
  ] = useTable({
    columns: measureColumn,
    showIndexColumn: true,
    dataSource: [],
    maxHeight: 150,
    actionColumn: {
      width: 160,
      title: '操作',
      dataIndex: 'action',
      // slots: { customRender: 'action' },
    },
    pagination: false,
  });

  //附件表格
  const fileColumns: BasicColumn[] = [
    {
      title: '附件名称',
      dataIndex: 'title',
      editComponent: 'Input',
      width: '70%',
    },
    {
      title: 'url',
      dataIndex: 'url',
      ifShow: false,
      editComponent: 'Input',
    },
    {
      title: 'createInfo',
      dataIndex: 'createInfo',
      ifShow: false,
      editComponent: 'Input',
    },
  ];

  const [registerFileTable, { setTableData: setTableDataFun, getDataSource: getDataSourceFun }] =
    useTable({
      columns: fileColumns,
      showIndexColumn: true,
      dataSource: [],
      maxHeight: 150,
      actionColumn: {
        width: 160,
        title: '操作',
        dataIndex: 'action',
        // slots: { customRender: 'action' },
      },
      pagination: false,
    });

  // 当事人表格增加行舒适数据
  function handleAdd() {
    const data = getDataSource();
    const addRow: EditRecordRow = {
      partyInfo: [],
      partyPhone: '',
      partyId: null,
      isInjured: false,
      sex: undefined,
      employer: '',
      injuredEnums: [],
      injureDesc: '',
      editable: true,
      key: `${Date.now()}`,
    };
    data.push(addRow);
  }

  function createActions(record: EditRecordRow, type: number): ActionItem[] {
    return [
      {
        label: '删除',
        popConfirm: {
          title: '是否确认删除',
          confirm: tableDelete.bind(null, record, type),
        },
      },
    ];
  }

  function createFileActions(record: EditRecordRow): ActionItem[] {
    return [
      {
        label: '下载',
        popConfirm: {
          title: '是否确认下载',
          confirm: handleEdit.bind(null, record),
        },
      },
      {
        label: '删除',
        popConfirm: {
          title: '是否确认删除',
          confirm: handleDelete.bind(null, record),
        },
      },
    ];
  }

  const beforeUploadImage = (file: UploadProps['fileList'][number]) => {
    const isLt3M = file.size / 1024 / 1024 < 3;
    if (!isLt3M) {
      createMessage.error('图片大小不超过3M!');
    }
    return isLt3M;
  };

  function handleAddMeasure() {
    const measure = getMeasureDataSource();
    measure.push({
      key: measure.length ?? 0,
      index: measure.length ?? 0,
      correctTitle: '',
      stat: 0,
      // oprId: null,
      oprInfos: '',
      accName: getFieldsValue().name,
      editable: true,
      createInfo: createInfo.value,
      planTime: '',
    });
  }

  const previewVisible = ref(false);
  const previewImage = ref('');
  const previewTitle = ref('');
  const handleCancel = () => {
    previewVisible.value = false;
    previewTitle.value = '';
  };
  const handlePreview = async (file: UploadProps['fileList'][number]) => {
    if (!file.url && !file.preview) {
      file.preview = (await getBase64(file.originFileObj)) as string;
    }
    previewVisible.value = true;
    const urlImg: string = import.meta.env.VITE_GLOB_LOCATION!;
    previewImage.value = file.url || urlImg + file.response.data;
    previewTitle.value = file.name || file.url.substring(file.url.lastIndexOf('/') + 1);
  };
  function getBase64(file: File) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }

  //图片上传
  function handleChangeImage(info: UploadChangeParam) {
    if (!info.file.status) {
      imgList.value = imgList.value
        .filter((f: UploadFile) => f.uid !== info.file.uid)
        .map((f: UploadFile) => f);
      return;
    }
    if (info.file.status === 'uploading') {
      return;
    }
    if (info.file.status === 'done') {
      loading.value = false;
      imgIds.value.push(info.file.response.data);
      setFieldsValue({ imgIds: imgIds.value });
      clearValidate();
      return;
    }
    if (info.file.status === 'removed') {
      // 要删除的值
      let valueToDelete: string = '';
      if (info.file?.response) {
        valueToDelete = info.file.response.data;
      } else {
        valueToDelete = info.file?.key;
      }
      // 过滤出不包含指定值的键
      const k = imgIds.value.indexOf(valueToDelete);
      // 删除包含指定值的键
      imgIds.value.splice(k, 1);
      setFieldsValue({ imgIds: imgIds.value });
      imgList.value = (imgIds.value || []).map((item) => {
        return {
          uid: '-1',
          name: 'image.png',
          status: 'done',
          url: VITE_GLOB_LOCATION + item,
          key: item,
        };
      });
      return;
    }
    if (info.file.status === 'error') {
      loading.value = false;
      createMessage.error('upload error');
    }
  }
  const beforeUploadVideo = (file) => {
    videoName.value = file.name;
  };

  //视频上传
  async function handleChangeVideo(option) {
    const { file } = option;
    videoName.value = file.name;
    const videoRegex: string = 'video/mp4';
    const size = file.size / 1024 / 1024 < 100;
    if (videoRegex !== file.type) {
      createMessage.error('请上传正确格式的视频!');
      videoList.value = [];
      video.value = '';
      return;
    }
    if (!size) {
      createMessage.error('上传视频大小不能超过100MB!');
      videoList.value = [];
      video.value = '';
      return;
    }
    if (file.status === 'done') {
      if (videoList.value[0]?.response.code == 200) {
        video.value = videoList.value[0]?.response.data;
      }
    }
    if (file.status === 'removed') {
      video.value = '';
      videoList.value = [];
    }
  }

  // 文件上传前校验
  const beforeUploadFile: UploadProps['beforeUpload'] = (file_: any) => {
    const file = file_;
    const fileType = file?.name.split('.');
    const fileDate = fileType.slice(-1);
    const docsArr = ['.jpg', '.png', '.doc', '.docx', '.pdf', '.xlsx', '.mp4', '.MP4'];
    if (!docsArr?.includes(`.${fileDate[0]}`)) {
      createMessage.error(`仅支持文件格式：${docsArr}格式附件!`);
      return false;
    }
    if (file.size / 1024 / 1024 > 100) {
      createMessage.error('文件大小不能超过100MB');
      return false;
    }
    return false;
  };
  const fileListData = ref<any>([]);
  //附件上传
  async function handleChangeFile() {
    if (!fileList.value?.length) {
      createMessage.error('请上传文件');
      return;
    }
    const formData = new FormData();
    fileList.value?.forEach((file: any, k: number) => {
      if (k == fileList.value.length - 1) {
        formData.append('file', file.originFileObj);
      }
    });
    if (reportType == 2) {
      formData.append('accId', accId.value);
    }
    reportBatch(formData, accId.value).then((res) => {
      fileListData.value.push({
        title: fileList.value[fileList.value.length - 1].name,
        url: res,
        createInfo: createInfo.value,
      });
      setTableDataFun(fileListData.value!);
      if (typeof res == 'boolean') {
        createMessage.error('文件上传失败！');
        return;
      }
      createMessage.success('上传成功');
    });
  }
  //选中行附件信息
  const fileItemKey = ref<FileItem>({});

  //附件下载
  function handleEdit(item, _) {
    const url = import.meta.env.VITE_GLOB_LOCATION!;
    window.open(url + item.url!);
  }

  //附件删除
  async function handleDelete(val, _) {
    await nextTick();
    const data = await getDataSourceFun();
    const newData = await data.filter((item) => item.url !== val.url);
    fileListData.value = newData;
    await setTableDataFun(newData);
  }

  function handleRowClick(e) {
    fileItemKey.value = e;
  }

  //table删除
  function tableDelete(item, type) {
    if (type == 1) {
      deleteTableDataRecordData(item.key!);
    } else if (type == 2) {
      deleteTableDataRecordTable(item.key!);
    }
  }
  const clearAnalys = ref<boolean>(false);
  function changeAnalysis(e) {
    clearAnalys.value = false;
    if (e == unref(analysisList)[analysisList.value.length - 1].value) {
      analysisOther.value = true;
    } else {
      analysisOther.value = false;
      setFieldsValue({ analysisOther: '' });
    }
  }
  function handleAnalysis(e) {
    const values = getFieldsValue().analysis;
    if (values == e.target._value) {
      analysisOther.value = false;
      setFieldsValue({ analysis: '', analysisOther: '' });
    }
  }
  return {
    registerForm,
    registerTable,
    getDataSource,
    handleAdd,
    createActions,
    setFieldsValue,
    getFieldsValue,
    buttonMap,
    changeAccLevel,
    changeAccType,
    changeUnsafe,
    needToShow,
    lossToShow,
    header,
    uploadUrl,
    globalLocation,
    fileList,
    imgList,
    videoList,
    video,
    registerMeasureTable,
    registerFileTable,
    handleAddMeasure,
    createFileActions,
    changeLossClassification,
    handleSubmitReport,
    changeInfluence,
    beforeUploadImage,
    loading,
    registerModal,
    submit,
    handleChangeImage,
    beforeUploadVideo,
    handleChangeVideo,
    beforeUploadFile,
    handleChangeFile,
    handleRowClick,
    videoName,
    loadReportSource,
    loadBu,
    reportLoading,
    VITE_GLOB_API_URL,
    VITE_GLOB_LOCATION,
    accId,
    unsafeActOther,
    unsafeEnvOther,
    managerFlawOther,
    resetFields,
    clearValidate,
    handleCancel,
    handlePreview,
    previewVisible,
    previewTitle,
    previewImage,
    analysisOther,
    changeAnalysis,
    handleAnalysis,
    getCorp,
    hjwrList,
    ccssList
  };
};
