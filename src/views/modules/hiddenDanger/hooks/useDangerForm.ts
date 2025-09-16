import { nextTick, onMounted, ref } from 'vue';
import { FormSchema, useForm } from '/@/components/Form';
import { useMessage } from '/@/hooks/web/useMessage';
import type { UploadFile, UploadProps, UploadChangeParam } from 'ant-design-vue';
import { selectOrgApi, selectPageListApi } from '/@/views/modules/enterpriseFiles/service'
// import { Upload } from 'ant-design-vue';

// import { useDangerStore } from '../store';
import {
  reject,
  verify,
  complete,
  assign,
  verifyBatch,
  rejectBatch,
  completeBatch,
  assignBatch,
  getOrg,
  report,
  hiddenDangerTemplateDownload,
  reportBatch,
  queryByType,
  queryAssignInfo,
  operatorInformation,
  close,
  getDeptLeader,
  getWebEdit,
  reportAgin,
} from '../services';
import { useI18n } from '/@/hooks/web/useI18n';
import { useUserStore } from '/@/store/modules/user';
import { useGlobSetting } from '/@/hooks/setting';
import { isString } from '/@/utils/is';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { downloadByData } from '/@/utils/file/download';

import dayjs, { Dayjs } from 'dayjs';
import { jsonToSheetXlsx } from '/@/components/Excel';
import { getTenantList } from '/@/views/firstPage/services';
import { getAppEnvConfig } from '/@/utils/env';

export function useDangerForm(
  action: string,
  id: number | string,
  emit,
  state: number,
  time?: string,
  resData?: Record<string, any>,
  buId?: number
) {
  console.log(resData,999000);
  
  // const buId = resData.
  const loading = ref<boolean>(false);
  const { t } = useI18n();
  // const store = useDangerStore();
  const { createMessage } = useMessage();
  const isMst = ref<boolean>(false);
  // 要求完成时间限制（今天及今天之后
  const disableDate = (current: Dayjs) => {
    return current && current < dayjs().startOf('day');
  };
  // 早于今天但是晚于上一节点时间
  const Time = (current: Dayjs) => {
    // Can not select days after today and today
    return current < dayjs(time).startOf('day') || current > dayjs().endOf('day');
  };
  const { VITE_GLOB_LOCATION } = getAppEnvConfig();
  const keyword = ref<string>('');
  const assignNum = ref<string>('');
  const show = ref<boolean>(true);
  const edit = ref<boolean>(false);
  const staffNo = ref<string>('');
  // const isClosed = ref<number>(0)
  const getLeader = async (value: string) => {
    console.log(value.split('-')[0]);
    //  此处接入查询leader的接口即可
    const res = await getDeptLeader({ emplid: value.split('-')[0] });
    staffNo.value = res.staffNumber;
    await setFieldsValue({
      ccRecipientInfo: res.realname + '-' + res.staffNumber + '-' + res.deptName,
    });
  };
  const getAssignInfo = async () => {
    loading.value = true;
    const res = await queryAssignInfo({ id: Number(id) });
    assignNum.value = res?.assignor;
    // assignNum.value = '283146'
    await setFieldsValue({
      type: res.type,
      troubleType: res.troubleType,
      integral: res.integral,
      suggest: res.suggest,
      requireCompleteTime: res.requireCompleteTime,
    });
    loading.value = false;
  };
  const keyText = ref<string>('');
  const getOperatorInformation = async () => {
    loading.value = true;
    const res = await operatorInformation({ id: Number(id) });
    show.value = res.assignorNumber == res.completerNumber;
    await nextTick();
    await updateSchema({
      field: 'assigneePoints',
      label: t(`被指派人: ${res.assignorName}`),
    });
    await updateSchema({
      field: 'incentivePoints',
      label: t(`实际完成人: ${res.completerName}`),
    });
    loading.value = false;
  };
  const getBUList = async () => {
    // await updateSchema({
    //   field: 'bu',
    //   componentProps: ({ }) => {
    //     return {
    //       api: async () => {
    //         let res = await getOrg({ orgType: 1 })
    //         const option = res?.map((item) => {
    //           return {
    //             label: item.orgName,
    //             value: item.id + '',
    //           };
    //         });
    //         return Promise.resolve(option);
    //       }
    //     };
    //   },
    // });
    // console.log(userStore.getUserInfo, 999);

    // await setFieldsValue({
    //   bu: userStore.getUserInfo.tenantId,
    // });
  };
  // 驳回表单
  const rejectFormSchemas: Array<FormSchema> = [
    {
      field: 'shutDown',
      component: 'RadioGroup',
      required: true,
      ifShow: state === 1,
      label: '驳回类型',
      slot: 'isClose',
      componentProps: {
        row: '2',
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'rejectReason',
      component: 'InputTextArea',
      required: true,
      label: state == 2 ? '退回理由' : '驳回理由',
      componentProps: {
        showCount: true,
        style: {
          width: '650px',
        },
        rows: '7',
      },
      rules: [
        {
          max: 500,
          message: '最大字数为500',
        },
      ],
      colProps: {
        span: 24,
      },
    },
  ];
  // 首次指派表单
  const assignFormSchemas: Array<FormSchema> = [
    {
      field: 'assignor',
      label: t('指派人员'),
      colProps: {
        span: 12,
      },
      component: 'ApiSelect',
      rules: [
        {
          required: true,
          //  带出上级主管
          validator: async (rule, value) => {
            if (!!!value) {
              /* eslint-disable-next-line */
              return Promise.reject('请选择指派人员');
            }
            await nextTick();
          },
          trigger: 'blur',
          // trigger: 'change'
        },
      ],
      componentProps: () => {
        return {
          showSearch: true,
          api: async (params: Recordable<any>) => {
            const res = await getEhsEmpData(params);
            const option = res?.map((item) => {
              return {
                label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                value: item.emplid + '-' + item.name + (item.dept ? '-' + item.dept : ''),
              };
            });
            return Promise.resolve(option);
          },
          onChange: async (value) => {
            console.log('change: ' + value);
            if (value) {
              await getLeader(value);
            } else {
              await setFieldsValue({ ccRecipientInfo: null });
            }
          },
          params: {
            req: keyword.value,
          },
          onSearch: (value: string) => {
            keyword.value = value;
          },

          style: {
            width: '250px',
          },
          immediate: true,
        };
      },
    },
    {
      field: 'requireCompleteTime',
      component: 'DatePicker',
      required: true,
      componentProps: {
        // disabled: true,
        // showTime: true,
        style: {
          width: '250px',
        },
        valueFormat: 'YYYY-MM-DD',
        disabledDate: disableDate,
      },
      label: t('要求完成时间'),
      colProps: {
        span: 12,
      },
    },

    {
      field: 'type',
      label: t('风险等级'),
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur' }],
      componentProps: () => {
        return {
          api: async () => {
            const option = await queryByType({ type: 1,buOrgId:buId as number});
            return Promise.resolve(option);
          },
          style: {
            width: '250px',
          },
          placement: 'bottomLeft',
        };
      },
      colProps: {
        span: 12,
      },
    },
    {
      field: 'troubleType',
      label: t('隐患类型'),
      // component: 'Select',
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur' }],
      componentProps: () => {
        return {
          // showSearch: true,
          api: async () => {
            const option = await queryByType({ type: 2,buOrgId:buId as number });
            return Promise.resolve(option);
          },
          style: {
            width: '250px',
          },
          placement: 'bottomLeft',
        };
      },
      colProps: {
        span: 12,
      },
    },
    {
      field: 'ccRecipient',
      label: ' ',
      component: 'Checkbox',
      componentProps: () => {
        return {};
      },
      colProps: {
        span: 12,
      },
      slot: 'ccRecipient',
    },
    {
      field: 'ccRecipientInfo',
      label: t('danger.form.leader'),
      component: 'ApiSelect',
      ifShow: false,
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
            req: keyText.value,
          },
          onSearch: (value: string) => {
            keyText.value = value;
          },
          onChange: (str: string) => {
            if (str) {
              const regex = /-(.*?)-/;
              const match = str.match(regex)!;
              staffNo.value = match[1];
            } else {
              setFieldsValue({ ccRecipientInfo: undefined });
            }
          },
          style: {
            width: '250px',
          },
          immediate: true,
        };
      },
      colProps: {
        span: 12,
      },
    },
    {
      field: 'suggest',
      component: 'InputTextArea',
      label: t('处理建议'),
      componentProps: {
        // disabled: true,
        type: 'textarea',
        showCount: true,
      },
      colProps: {
        span: 24,
      },
      rules: [
        {
          max: 500,
          message: '最大字数为500',
        },
      ],
    },
    {
      field: 'integral',
      component: 'InputNumber',

      componentProps: {
        // disabled: true,
        // showTime: true,
      },
      label: t('上报人激励积分'),
      colProps: {
        span: 12,
      },
      rules: [
        {
          required: true,
          validator: async (rule, value) => {
            if (value < 0) {
              /* eslint-disable-next-line */
              return Promise.reject('上报人激励积分不能为负数!');
            }
            if (value > 10000) {
              return Promise.reject('上报人激励积分超过最大值!');
            }
            if (value == null) {
              return Promise.reject('上报人激励积分不能为空！');
            }
          },
          trigger: 'blur',
        },
      ],
    },
    {
      field: 'createTime',
      component: 'DatePicker',
      defaultValue: dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss'),
      required: true,
      componentProps: {
        // disabled: true,
        // showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
        // disabledDate: disableDate
      },
      ifShow: false,
      label: t('指派时间'),
      colProps: {
        span: 12,
      },
    },
  ];
  // 被退回再指派表单
  const againAssignFormSchemas: Array<FormSchema> = [
    {
      field: 'assignor',
      label: t('指派人员'),
      colProps: {
        span: 12,
      },
      component: 'ApiSelect',
      rules: [
        {
          required: true,
          //  带出上级主管
          validator: async (rule, value) => {
            if (!!!value) {
              /* eslint-disable-next-line */
              return Promise.reject('请选择指派人员');
            }
            await nextTick();
          },
          trigger: 'blur',
        },
      ],
      componentProps: () => {
        return {
          showSearch: true,
          api: async (params: Recordable<any>) => {
            const res = await getEhsEmpData(params);
            const option = res?.map((item) => {
              return {
                label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                value: item.emplid + '-' + item.name + (item.dept ? '-' + item.dept : ''),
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
          onChange: async (value) => {
            if (value) {
              await getLeader(value);
            } else {
              await setFieldsValue({ ccRecipientInfo: null });
            }
          },
          // getOptions: getLeader(),
          // onchange: getLeader(),
          style: {
            width: '250px',
          },
          immediate: true,
        };
      },
    },
    {
      field: 'requireCompleteTime',
      component: 'DatePicker',
      required: true,
      componentProps: {
        // disabled: true,
        // showTime: true,
        style: {
          width: '250px',
        },
        disabledDate: disableDate,
        valueFormat: 'YYYY-MM-DD 23:59:59',
      },
      label: t('要求完成时间'),
      colProps: {
        span: 12,
      },
    },
    {
      field: 'type',
      label: t('风险等级'),
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur' }],
      // defaultValue: '',
      componentProps: () => {
        return {
          api: async () => {
            const option = await queryByType({ type: 1,buOrgId:buId as number });
            return Promise.resolve(option);
          },
          style: {
            width: '250px',
          },
          placement: 'bottomLeft',
          disabled: true,
          immediate: true,
        };
      },
      colProps: {
        span: 12,
      },
    },
    {
      field: 'troubleType',
      label: t('隐患类型'),
      // component: 'Select',
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur' }],
      componentProps: () => {
        return {
          // showSearch: true,
          api: async () => {
            const option = await queryByType({ type: 2,buOrgId:buId as number });
            return Promise.resolve(option);
          },
          style: {
            width: '250px',
          },
          placement: 'bottomLeft',
          disabled: true,
          immediate: true,
        };
      },
      colProps: {
        span: 12,
      },
    },

    {
      field: 'ccRecipient',
      label: ' ',
      component: 'Checkbox',
      componentProps: () => {
        return {};
      },
      colProps: {
        span: 12,
      },
      slot: 'ccRecipient',
    },
    {
      field: 'ccRecipientInfo',
      label: t('danger.form.leader'),
      component: 'ApiSelect',
      ifShow: false,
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
            req: keyText.value,
          },
          onSearch: (value: string) => {
            keyText.value = value;
          },
          onChange: (str: string) => {
            if (str) {
              const regex = /-(.*?)-/;
              const match = str.match(regex)!;
              staffNo.value = match[1];
            } else {
              setFieldsValue({ ccRecipientInfo: undefined });
            }
          },
          style: {
            width: '250px',
          },
          immediate: true,
        };
      },
      colProps: {
        span: 12,
      },
    },
    {
      field: 'suggest',
      component: 'InputTextArea',
      label: t('处理建议'),
      componentProps: {
        // disabled: true,
        type: 'textarea',
        showCount: true,
      },
      colProps: {
        span: 24,
      },
      rules: [
        {
          max: 500,
          message: '最大字数为500',
        },
      ],
    },

    {
      field: 'integral',
      component: 'InputNumber',
      required: true,
      componentProps: {
        disabled: true,
        // showTime: true,
      },
      label: t('上报人激励积分'),
      colProps: {
        span: 12,
      },
      rules: [
        {
          required: true,
          validator: async (rule, value) => {
            if (value < 0) {
              /* eslint-disable-next-line */
              return Promise.reject('不能为负数');
            }
            if (value > 100000) {
              return Promise.reject('超过最大值');
            }
          },
          trigger: 'blur',
        },
      ],
    },
    {
      field: 'createTime',
      component: 'DatePicker',
      defaultValue: dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss'),
      required: true,
      componentProps: {
        // disabled: true,
        // showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      ifShow: false,
      label: t('指派时间'),
      colProps: {
        span: 12,
      },
    },
  ];
  // 重新指派表单
  const ReassignFormSchemas: Array<FormSchema> = [
    {
      field: 'reassignReason',
      component: 'InputTextArea',
      label: t('hiddenDanger.label.assign.reassignReason'),
      componentProps: {
        showCount: true,
      },
      colProps: {
        span: 24,
      },
      rules: [
        {
          required: true,
          validator: async (rule, value) => {
            console.log(value);
            console.log(!!value);
            if (!!!value) {
              return Promise.reject(
                `${t('hiddenDanger.tips.noInput')}${t('hiddenDanger.label.assign.reassignReason')}`,
              );
            }
            if (value.length > 500) {
              return Promise.reject(`${t('hiddenDanger.tips.maxNum')}500`);
            }
          },
          trigger: 'blur',
        },
      ],
    },
    {
      field: 'assignor',
      label: t('hiddenDanger.label.assign.assignor'),
      colProps: {
        span: 12,
      },
      component: 'ApiSelect',
      rules: [
        {
          required: true,
          //  校验是否跟上次指派的是同一个人
          validator: async (rule, value) => {
            if (!!!value) {
              return Promise.reject(
                `${t('hiddenDanger.tips.noChoose')}${t('hiddenDanger.label.assign.assignor')}`,
              );
            }
            if (value.split('-')[0] === assignNum.value) {
              return Promise.reject(`${t('hiddenDanger.tips.repeat')}`);
            }
            await nextTick();
          },
          // trigger: 'change',
          trigger: 'blur',
        },
      ],
      componentProps: () => {
        return {
          showSearch: true,
          api: async (params: Recordable<any>) => {
            const res = await getEhsEmpData(params);
            const option = res?.map((item) => {
              return {
                label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                value: item.emplid + '-' + item.name + (item.dept ? '-' + item.dept : ''),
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
          onChange: async (value) => {
            console.log('change: ' + value);
            if (value) {
              await getLeader(value);
            } else {
              await setFieldsValue({ ccRecipientInfo: null });
            }
          },
          // getOptions: getLeader(),
          // onchange: getLeader(),
          style: {
            width: '250px',
          },
          immediate: true,
        };
      },
    },
    {
      field: 'requireCompleteTime',
      component: 'DatePicker',
      required: true,
      componentProps: {
        // disabled: true,
        // showTime: true,
        style: {
          width: '250px',
        },
        disabledDate: disableDate,
        valueFormat: 'YYYY-MM-DD 23:59:59',
      },
      label: t('要求完成时间'),
      colProps: {
        span: 12,
      },
    },
    {
      field: 'type',
      label: t('风险等级'),
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur' }],
      // defaultValue: '',
      componentProps: () => {
        return {
          api: async () => {
            const option = await queryByType({ type: 1,buOrgId:buId as number });
            return Promise.resolve(option);
          },
          style: {
            width: '250px',
          },
          placement: 'bottomLeft',
          disabled: true,
          immediate: true,
        };
      },
      colProps: {
        span: 12,
      },
    },
    {
      field: 'troubleType',
      label: t('隐患类型'),
      // component: 'Select',
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur' }],
      componentProps: () => {
        return {
          // showSearch: true,
          api: async () => {
            const option = await queryByType({ type: 2,buOrgId:buId as number });
            return Promise.resolve(option);
          },
          style: {
            width: '250px',
          },
          placement: 'bottomLeft',
          disabled: true,
          immediate: true,
        };
      },
      colProps: {
        span: 12,
      },
    },
    {
      field: 'ccRecipient',
      label: ' ',
      component: 'Checkbox',
      componentProps: () => {
        return {};
      },
      colProps: {
        span: 12,
      },
      slot: 'ccRecipient',
    },
    {
      field: 'ccRecipientInfo',
      label: t('danger.form.leader'),
      component: 'ApiSelect',
      ifShow: false,
      // rules: [{ required: false, trigger: 'blur', type: 'string' }],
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
            req: keyText.value,
          },
          onSearch: (value: string) => {
            keyText.value = value;
          },
          onChange: (str: string) => {
            if (str) {
              const regex = /-(.*?)-/;
              const match = str.match(regex)!;
              staffNo.value = match[1];
            } else {
              setFieldsValue({ ccRecipientInfo: undefined });
            }
          },
          style: {
            width: '250px',
          },
          immediate: true,
        };
      },
      colProps: {
        span: 12,
      },
    },

    {
      field: 'suggest',
      component: 'InputTextArea',
      label: t('处理建议'),
      componentProps: {
        // disabled: true,
        type: 'textarea',
        showCount: true,
      },
      colProps: {
        span: 24,
      },
      rules: [
        {
          max: 500,
          message: '最大字数为500',
        },
      ],
    },
    {
      field: 'integral',
      component: 'InputNumber',
      required: true,
      componentProps: {
        disabled: true,
        // showTime: true,
      },
      label: t('上报人激励积分'),
      colProps: {
        span: 12,
      },
      rules: [
        {
          required: true,
          validator: async (rule, value) => {
            if (value < 0) {
              /* eslint-disable-next-line */
              return Promise.reject('不能为负数');
            }
            if (value > 100000) {
              return Promise.reject('超过最大值');
            }
          },
          trigger: 'blur',
        },
      ],
    },
    {
      field: 'createTime',
      component: 'DatePicker',
      defaultValue: dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss'),
      required: true,
      componentProps: {
        // disabled: true,
        // showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
      },
      ifShow: false,
      label: t('指派时间'),
      colProps: {
        span: 12,
      },
    },
  ];
  // 完成表单
  const completeFormSchemas: Array<FormSchema> = [
    {
      field: 'complete',
      label: t('改善人员'),
      colProps: {
        span: 12,
      },
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur' }],
      componentProps: () => {
        return {
          showSearch: true,
          api: async (params: Recordable<any>) => {
            const res = await getEhsEmpData(params);
            const option = res?.map((item) => {
              return {
                label: item.name + '-' + item.emplid + '-' + (item.dept ? '-' + item.dept : ''),
                value: item.emplid + '-' + item.name + '-' + (item.dept ? '-' + item.dept : ''),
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
          immediate: true,
        };
      },
    },

    {
      field: 'completeProcess',
      component: 'InputTextArea',
      label: t('改善措施'),
      required: true,
      componentProps: {
        showCount: true,
      },
      colProps: {
        span: 24,
      },
      rules: [
        {
          required: true,
          trigger: 'blur',
          max: 500,
          message: '最大字数为500',
        },
      ],
    },
    {
      field: 'imgIds',
      label: '添加图片',
      rules: [
        {
          required: true,
          trigger: 'blur',
          type: 'string',
          message: '请添加图片！',
        },
      ],
      component: 'InputTextArea',
      slot: 'image',
    },
    {
      field: 'timeToComplete',
      component: 'DatePicker',
      defaultValue: dayjs(new Date()).format('YYYY-MM-DD'),
      required: true,
      componentProps: {
        // disabled: true,
        valueFormat: 'YYYY-MM-DD',
        disabledDate: Time,
        // showTime: true,
      },
      label: t('完成时间'),
      colProps: {
        span: 12,
      },
    },
  ];
  // 验证表单
  const testFormSchemas: Array<FormSchema> = [
    {
      field: 'verifyResult',
      component: 'InputTextArea',
      label: t('验证结果'),
      componentProps: {
        // disabled: true,
        // type: 'textarea',
        showCount: true,
      },
      rules: [
        {
          max: 500,
          message: '最大字数为500',
        },
      ],
      colProps: {
        span: 24,
      },
    },
    {
      field: 'verificationTime',
      component: 'DatePicker',
      defaultValue: dayjs(new Date()).format('YYYY-MM-DD'),
      required: true,
      componentProps: {
        // disabled: true,
        // showTime: true,
        valueFormat: 'YYYY-MM-DD',
        disabledDate: Time,
      },
      rules: [],
      label: t('验证时间'),
      colProps: {
        span: 24,
      },
    },
    {
      field: 'label',
      component: 'InputNumber',
      componentProps: {
        show: false,
      },
      slot: 'label',
      label: t(`发放积分`),
      colProps: {
        span: 24,
      },
    },
    {
      field: 'assigneePoints',
      component: 'InputNumber',
      // required: true,
      // show: false,
      // defaultValue: 0,
      componentProps: {
        // disabled: true,
        show: false,
      },
      // labelWidth: 150,
      slot: 'people',
      label: t(`被指派人: `),
      colProps: {
        span: 24,
      },
      rules: [
        {
          // required: true,
          validator: async (rule, value) => {
            if (value < 0) {
              /* eslint-disable-next-line */
              return Promise.reject('不能为负数');
            }
            if (value > 100000) {
              return Promise.reject('超过最大值');
            }
          },
          trigger: 'blur',
        },
      ],
    },
    {
      field: 'incentivePoints',
      component: 'InputNumber',
      componentProps: {
        placeholder: '请输入积分数量',
        show: false,
      },
      slot: 'people2',
      label: t(`实际完成人：`),
      colProps: {
        span: 24,
      },
      rules: [
        {
          // required: true,
          validator: async (rule, value) => {
            if (value < 0) {
              /* eslint-disable-next-line */
              return Promise.reject('不能为负数');
            }
            if (value > 100000) {
              return Promise.reject('超过最大值');
            }
          },
          trigger: 'blur',
        },
      ],
    },
  ];
  // 隐患上报表单
  const escalation: Array<FormSchema> = [
    {
      field: 'bu',
      component: 'ApiSelect',
      label: '所属BU',
      rules: [{ required: true, trigger: 'blur'}],
      colProps: {
        span: 24,
      },
      componentProps: ({ }) => {
        return {
          api: async () => {
            let res = await getOrg({ orgType: 1 })
            const option = res?.map((item) => {
              return {
                label: item.orgName,
                value: item.id + '',
              };
            });
            return Promise.resolve(option);
          },
          onChange: async (value) => {
            const data = await getOrg({ orgType: 2, orgId: value });
            const newOption = data.map((i) => {
              return {
                label: i.orgName,
                value: i.id + '',
              };
            });
            
            setFieldsValue({ base: undefined, factoryArea: undefined, workshop: undefined});
            updateSchema([
              {
              field: 'base',
              rules: [{ required: true, trigger: 'blur' }],
              componentProps: () => {
                return {
                  options: newOption,
                  onChange: async (basevalue) => {
                    const basedata = await getOrg({ orgType: 3, orgId: basevalue });
                    const newOption2 = basedata.map((i) => {
                      return {
                        label: i.orgName,
                        value: i.id + '',
                      };
                    });
                    setFieldsValue({ factoryArea: undefined, workshop: undefined });
                    // updateSchema 更新form配置项
                    updateSchema({
                      field: 'factoryArea',
                      rules: [{ required: true, trigger: 'blur' }],
                      componentProps: () => {
                        return {
                          options: newOption2,
                          onChange: async (factoryAreaVal) => {
                            const workshopData = await getOrg({ orgType: 4, orgId: factoryAreaVal });
                            const workshopOption = workshopData.map((i) => {
                              return {
                                label: i.orgName,
                                value: Number(i.id),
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
                }
              }
            }
            ])
          },
          resultField: 'data',
          // labelField: 'orgName',
          // valueField: 'id',
          immediate: true,
          disabled: edit.value,
        };
      },
    },
    {
      field: 'enterpriseId',
      component: 'ApiSelect',
      label: '所属公司',
      rules: [{ required: true, trigger: 'blur', type: 'number' }],
      colProps: {
        span: 24,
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
          disabled: edit.value,
        };
      },
    },
    {
      field: 'base',
      label: '隐患基地',
      component: 'Select',
      rules: [{ required: true, trigger: 'blur' }],
      colProps: {
        span: 24,
      },
      componentProps: () => {
        return {
          disabled: edit.value,
        };
      },
    },
    {
      field: 'factoryArea',
      label: '隐患厂区',
      rules: [{ required: true, trigger: 'blur' }],
      component: 'Select',
      colProps: {
        span: 24,
      },
      componentProps: () => {
        return {
          disabled: edit.value,
        };
      },
    },
    {
      field: 'workshop',
      label: '隐患车间',
      rules: [{ required: true, type: 'number', trigger: 'blur' }],
      component: 'Select',
      colProps: {
        span: 24,
      },
      componentProps: () => {
        return {
          disabled: edit.value,
        };
      },
    },
    {
      field: 'location',
      label: '详细地址',
      component: 'Input',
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
      field: 'description',
      label: '隐患描述',
      required: true,
      component: 'InputTextArea',
      colProps: {
        span: 24,
      },
      componentProps: {
        showCount: true,
      },
      rules: [
        {
          max: 500,
          message: '最大字数为500',
        },
      ],
    },
    {
      field: 'consequence',
      label: '导致后果',
      required: true,
      component: 'InputTextArea',
      colProps: {
        span: 24,
      },
      componentProps: {
        showCount: true,
      },
      rules: [
        {
          max: 500,
          message: '最大字数为500',
        },
      ],
    },
    {
      field: 'checkType',
      label: '检查类型',
      required: false,
      component: 'ApiSelect',
      componentProps: () => {
        return {
          api: async () => {
            const option = await queryByType({ type: 3,buOrgId:buId as number});
            return Promise.resolve(option);
          },
          placement: 'bottomLeft',
        };
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'imgIds',
      rules: [
        {
          required: true,
          trigger: 'blur',
          type: 'string',
          message: '请添加图片！',
        },
      ],
      label: '添加图像',
      component: 'InputTextArea',
      slot: 'image',
    },
  ];
  // 批量隐患上报表单
  const batchUpload: Array<FormSchema> = [
    {
      field: 'imgIds',
      label: '上传文件',
      colProps: {
        span: 24,
      },
      component: 'InputTextArea',
      slot: 'upload',
    },
  ];
  // 关闭隐患表单
  const closeSchemas: Array<FormSchema> = [
    {
      field: 'rejectReason',
      component: 'InputTextArea',
      label: t('hiddenDanger.label.assign.closeReason'),
      componentProps: {
        showCount: true,
        style: {
          width: '600px',
        },
      },
      colProps: {
        span: 24,
      },
      rules: [
        {
          required: true,
          validator: async (rule, value) => {
            console.log(value);
            console.log(!!value);
            if (!!!value) {
              return Promise.reject(
                `${t('hiddenDanger.tips.noInput')}${t('hiddenDanger.label.assign.closeReason')}`,
              );
            }
            if (value.length > 500) {
              return Promise.reject(`${t('hiddenDanger.tips.maxNum')}500`);
            }
          },
          trigger: 'blur',
        },
      ],
    },
    {
      field: 'tips',
      label: '',
      component: 'Input',
      slot: 'closeTips',
    },
  ];
  const handleCheckbox = () => {
    isMst.value = getSetpTwoValue().ccRecipient;
    if (isMst.value) {
      updateSchema({
        field: 'ccRecipientInfo',
        ifShow: true,
        rules: [{ required: true, trigger: 'blur', type: 'string' }],
      });
    } else {
      updateSchema({
        field: 'ccRecipientInfo',
        ifShow: false,
        rules: [{ required: false, trigger: 'blur', type: 'string' }],
      });
    }
  };
  // 初始化第二步表单
  let FormSchema: Array<FormSchema> = [];
  // 根据传入的action字段选择表头
  if (action === 'reject') {
    FormSchema = rejectFormSchemas;
  } else if (action === 'assign') {
    if (state == 1) {
      FormSchema = assignFormSchemas;
    } else if (state == 2) {
      getAssignInfo();
      FormSchema = ReassignFormSchemas;
    } else {
      getAssignInfo();
      FormSchema = againAssignFormSchemas;
    }
  } else if (action === 'complete') {
    FormSchema = completeFormSchemas;
  } else if (action === 'test') {
    getOperatorInformation();
    FormSchema = testFormSchemas;
  } else if (action === 'upload') {
    FormSchema = escalation;
  } else if (action === 'batchUpload') {
    FormSchema = batchUpload;
  } else if (action === 'close') {
    FormSchema = closeSchemas;
  }
  const [
    registerStepTwo,
    {
      getFieldsValue: getSetpTwoValue,
      validateFields,
      updateSchema,
      setFieldsValue,
      clearValidate,
    },
  ] = useForm({
    labelWidth: action == 'test' ? 151 : 120,
    schemas: FormSchema,
    showActionButtonGroup: false,
    labelAlign: action == 'test' ? 'left' : 'right',
  });

  // 表单保存
  async function handleSubmit() {
    try {
      loading.value = true;
      const postBody = { ...getSetpTwoValue() };
      if (action === 'assign' && state === 2) {
        if (!!postBody.assignor && !!postBody.reassignReason && !!postBody.requireCompleteTime) {
          console.log('🐂🐎');
          await updateSchema({
            field: 'assignor',
            rules: [
              {
                required: true,
                trigger: 'blur',
              },
            ],
          });
        }
      }
      console.log(postBody);
      await validateFields();
      // console.log(xxx.errorFields.length)
      // console.log(xxx.errorFields[0].name[0])
      // if(xxx.errorFields.length === 1 && xxx.errorFields[0].name[0] === 'assignor'){
      //   console.log('🐂🐎')
      // }
      // await validateFields(['assignor'])
      // 判断是否为多选
      if (isString(id)) {
        postBody.ids = id.split(',');
        if (action == 'reject') {
          await rejectBatch(postBody);
          createMsg(state == 2 ? '退回成功' : '已驳回');
        } else if (action == 'assign') {
          postBody.assignor = String(postBody.assignor.split('-')[0]);
          await assignBatch(postBody);
          // console.log(postBody)
          createMsg('已指派');
        } else if (action == 'complete') {
          if (imgIds.value.split(',').length > 6) {
            createMessage.error('至多支持6张图片上传');
            return;
          }
          postBody.complete = String(postBody.complete.split('-')[0]);
          postBody.imgIds = imgIds.value;
          await completeBatch(postBody);
          createMsg('已完成');
        } else if (action == 'test') {
          await verifyBatch(postBody);
          // console.log(postBody)
          createMsg('已验证');
        }
      } else {
        postBody.id = id;
        if (action == 'reject') {
          await reject(postBody);
          // createMsg('已驳回');
          createMsg(state == 2 ? '退回成功' : '已驳回');
        } else if (action == 'assign') {
          postBody.assignorInfo = postBody.assignor;
          postBody.assignor = String(postBody.assignor.split('-')[0]);
          if (postBody.ccRecipient) {
            postBody.ccRecipient = staffNo.value;
          } else {
            // if (postBody?.ccRecipientInfo) {
            //   postBody.ccRecipient = staffNo.value;
            // } else {
            delete postBody?.ccRecipientInfo;
            delete postBody?.ccRecipient;
            // }
          }
          await assign(postBody); //指派
          createMsg('已指派');
        } else if (action == 'complete') {
          if (imgIds.value.split(',').length > 6) {
            createMessage.error('至多支持6张图片上传');
            return;
          }
          postBody.complete = String(postBody.complete.split('-')[0]);
          postBody.imgIds = imgIds.value;
          await complete(postBody);
          createMsg('已完成');
        } else if (action == 'test') {
          await verify(postBody);
          // console.log(postBody)
          createMsg('已验证');
        } else if (action == 'close') {
          console.log(postBody);
          // 接入关闭接口
          await close(postBody);
          createMsg('已关闭');
        }
      }
      if (action === 'upload') {
        postBody.imgIds = imgIds.value;
        if (!postBody.id) {
          postBody.id = undefined;
          await report(postBody);
        } else {
          postBody.state = resData?.state;
          if (resData?.state == 5) {
            postBody.hiddenDangerNo = resData?.hiddenDangerNo;
            await reportAgin(postBody);
          } else {
            await getWebEdit(postBody);
          }
        }
        createMsg('上报成功');
        edit.value = false;
      }
      emit('close-and-load');

      // 表单提交
    } catch (error: any) {
      console.log(error);
    } finally {
      loading.value = false;
    }
  }
  // 提示方法
  function createMsg(option: string) {
    createMessage.success(option);
  }
  // 文件列表
  const fileList = ref<Array<UploadFile>>([]); //文件列表
  const userStore = useUserStore();
  const { uploadUrl } = useGlobSetting();
  const previewImage = ref('');
  const previewVideo = ref('');
  const previewVisible = ref(false);
  const isImg = ref(true);
  const previewTitle = ref('');
  const imgIds = ref<string>('');
  const imgs = ref<number>(0);
  const videos = ref<number>(0);
  const header = ref<Record<string, any>>({
    authorization: userStore.getToken,
  });
  // 上传前校验
  const beforeUpload: UploadProps['beforeUpload'] = (file) => {
    console.log(file.type);
    const isJpgOrPng =
      file.name.indexOf('jpeg') > -1 ||
      file.name.indexOf('png') > -1 ||
      file.name.indexOf('jpg') > -1;
    // file.name.indexOf('jpeg') > -1 || file.name.indexOf('png') > -1 || file.name.indexOf('jpg') > -1 || file.name.indexOf('mp4') > -1;
    // if (file.name.indexOf('mp4') > -1) isImg.value = false;
    // else isImg.value = true;
    if (!isJpgOrPng) {
      // createMessage.error('图片上传格式仅支持JPEG/PNG/JPG,视频格式仅支持MP4');
      createMessage.error('图片上传格式仅支持JPEG/PNG/JPG');
    }
    // if (imgs.value > 1) {
    //   createMessage.error('图片最多上传2张');
    //   return false;
    // } else if (videos.value > 0) {
    //   createMessage.error('视频最多上传1段');
    //   return false;
    // }
    // TODO: 和产品确认图片大小
    const isLt3Mor20M = isImg.value ? file.size / 1024 / 1024 <= 3 : file.size / 1024 / 1024 <= 20;
    if (!isLt3Mor20M) {
      createMessage.error(isImg.value ? '图片大小不超过3M' : '视频大小不超过20M');
    }
    return isJpgOrPng && isLt3Mor20M;
  };
  // 图片预览
  const handlePreview = async (file) => {
    if (
      file.name.indexOf('jpeg') > -1 ||
      file.name.indexOf('png') > -1 ||
      file.name.indexOf('jpg') > -1
    ) {
      isImg.value = true;
    } else {
      isImg.value = false;
    }
    if (!file.url && !file.preview) {
      file.preview = (await getBase64(file.originFileObj)) as string;
    }
    previewImage.value = file.url || file.preview;
    previewVideo.value = file.url || file.preview;
    previewVisible.value = true;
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
  /**
   * 图片修改时
   * info 图片信息
   */
  const handleChange = (info: UploadChangeParam) => {
    if (!info.file.status) {
      fileList.value = fileList.value
        .filter((f: UploadFile) => f.uid !== info.file.uid)
        .map((f: UploadFile) => f);
      return;
    }
    if (info.file.status === 'uploading') {
      return;
    }
    if (info.file.status === 'done') {
      if (info.file.name.indexOf('mp4') > -1) {
        videos.value = videos.value + 1;
      } else {
        imgs.value = imgs.value + 1;
      }
      const str = imgIds.value == '' ? '' : imgIds.value + ',';
      imgIds.value = str + info.file.response.data;
      setFieldsValue({ imgIds: imgIds.value });
      // fileMap.value.set(info.file.uid, info.file.response.data);
    }
    if (info.file.status === 'removed') {
      if (info.file.name.indexOf('mp4') > -1) {
        videos.value = videos.value - 1;
      } else {
        imgs.value = imgs.value - 1;
      }
      if (imgIds.value.split(',').length > 1) {
        if (imgIds.value.indexOf(',' + info.file.response.data) !== -1) {
          imgIds.value = imgIds.value.replace(',' + info.file.response.data, '');
        } else {
          imgIds.value = imgIds.value.replace(info.file.response.data + ',', '');
        }
      } else {
        imgIds.value = imgIds.value.replace(info.file.response.data, '');
      }
      setFieldsValue({ imgIds: imgIds.value });
      console.log(imgIds.value);
      return;
      // fileMap.value.delete(info.file.uid);
      // return;
    }
  };
  const handleDelete = (data) => {
    const imgData = imgIds.value.split(',');
    const imgList: string[] = [];
    imgData.map((item) => {
      if (item != data.uid) {
        imgList.push(item);
      }
    });
    imgIds.value = imgList.join(',');
  };
  // 关闭图片预览model
  const handleCancel = () => {
    previewVisible.value = false;
    previewTitle.value = '';
  };
  // 文件上传
  const fileListupLoad = ref<UploadProps['fileList']>([]); // 隐患批量上报文件信息
  const upLoadChange = (info: UploadChangeParam) => {
    if (info.file.type !== 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
      fileListupLoad.value = [];
      return;
    }
  };
  // 文件上传前校验
  const beforeFileUpload: UploadProps['beforeUpload'] = (file) => {
    const isXlsx =
      file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    if (!isXlsx) {
      createMessage.error('请选择xlsx的文件');
      return false;
    }
    const isLt3M = file.size / 1024 / 1024 <= 3;
    if (!isLt3M) {
      createMessage.error('文件大小不超过3M');
      return false;
    }
    return false;
  };
  interface ReportBatchObj {
    fail?: Number;
    importResults?: Array<object>;
    success?: Number;
  }
  const reportBatchInfo = ref<ReportBatchObj>();
  // 隐患文件提交

  const uploadBtnTips = ref(true);
  async function uploadSumbit() {
    console.log(fileListupLoad.value);
    if (!fileListupLoad.value?.length) {
      createMessage.error('请上传文件');
      return;
    }
    const formData = new FormData();
    fileListupLoad.value?.forEach((file: any) => {
      formData.append('file', file.originFileObj);
    });
    reportBatch(formData).then((res: ReportBatchObj) => {
      console.log(res);
      console.log(typeof res);
      if (typeof res == 'boolean') {
        loading.value = false;
        createMessage.error('Excel文件内容错误，请使用指定模板！');
        return;
      }
      reportBatchInfo.value = res;
      createMessage.success('上传成功');
      uploadBtnTips.value = false;
    });
    // uploadBtnTips.value = false;
  }
  const columns = [
    {
      title: '隐患基地',
      dataIndex: 'base',
      key: 'base',
    },
    {
      title: '隐患厂区',
      dataIndex: 'factoryArea',
      key: 'factoryArea',
    },
    {
      title: '隐患车间',
      dataIndex: 'workshop',
      key: 'workshop',
    },
    {
      title: '隐患描述',
      dataIndex: 'description',
      key: 'description',
    },
    {
      title: '导致后果',
      dataIndex: 'consequence',
      key: 'consequence',
    },
    {
      title: '导入失败原因',
      dataIndex: 'failReason',
      key: 'failReason',
    },
  ];
  // 隐患模板下载
  async function downloadDanger() {
    try {
      const blob = await hiddenDangerTemplateDownload();
      downloadByData(
        blob,
        `隐患批量导入模板${dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')}.xlsx`,
      );
    } catch { }
  }
  function downloadError() {
    const jsonData = JSON.parse(JSON.stringify(reportBatchInfo.value?.importResults)); //data=[{},{},{}] 接口给的数据
    jsonToSheetXlsx({
      data: jsonData,
      header: {
        base: '隐患基地',
        factoryArea: '隐患厂区',
        workshop: '隐患车间',
        location: '详细地点',
        description: '隐患描述',
        consequence: '导致后果',
        failReason: '导入失败原因',
      },
      SheetName: 'sheet1',
      filename: `隐患批量导入失败文档${dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')}.xlsx`,
    });
  }
  const fliterData = (data, type) => {
    const value = data.map((i) => {
      return {
        label: i.orgName,
        value: !type ? i.id + '' : Number(i.id),
      };
    });
    return value;
  };
  onMounted(async () => {
    if (action == 'upload') {
      getBUList();
      console.log(resData, '🐂🐎', 987);
      if (resData?.base) {
        edit.value = true;
        const { base, bu, factoryArea, workshop, ...obj } = resData;
        const checkTypeList =  await queryByType({ type: 3, buOrgId: bu});
        const baseData = await getOrg({ orgType: 2, orgId: bu + '' })
        const data = await getOrg({ orgType: 3, orgId: base + '' });
        const workshopData = await getOrg({ orgType: 4, orgId: factoryArea + '' });
        const baseOption = fliterData(baseData, false);
        const newOption = fliterData(data, false);
        const workshopOption = fliterData(workshopData, true);
        updateSchema([
          {
            field: 'base',
            componentProps: () => {
              return {
                options: baseOption,
                disabled: edit.value,
              };
            },
          },
          {
            field: 'factoryArea',
            componentProps: () => {
              return {
                options: newOption,
                disabled: edit.value,
              };
            },
          },
          {
            field: 'workshop',
            componentProps: () => {
              return {
                options: workshopOption,
                disabled: edit.value,
              };
            },
          },
          {
            field:'checkType',
            componentProps: () => {
              return {
                options: checkTypeList
              };
            }
          }
        ]);
        // console.log(baseOption,base,980);
        
        setFieldsValue({
          ...obj,
          bu: bu + '',
          base: base + '',
          factoryArea: factoryArea + '',
          workshop: Number(workshop),
        });
        clearValidate();
        imgIds.value = resData.imgIds;
        const imgList = imgIds.value.split(',') || [];
        imgList.map((item) =>
          fileList.value.push({
            uid: item, // 唯一标识
            name: item, // 文件名
            status: 'done', // 状态有：uploading, done, error, removed
            url: VITE_GLOB_LOCATION + item, // 已上传文件的链接
          }),
        );
      }
    }
  });
  return {
    createMessage,
    registerStepTwo,
    handleSubmit,
    loading,
    fileList,
    header,
    uploadUrl,
    beforeUpload,
    handlePreview,
    handleChange,
    previewImage,
    previewVideo,
    previewVisible,
    previewTitle,
    handleCancel,
    upLoadChange,
    fileListupLoad,
    beforeFileUpload,
    uploadSumbit,
    uploadBtnTips,
    columns,
    downloadDanger,
    reportBatchInfo,
    downloadError,
    show,
    isImg,
    handleDelete,
    edit,
    handleCheckbox,
  };
}
