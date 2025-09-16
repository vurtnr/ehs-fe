import { nextTick, ref, reactive,unref } from 'vue';
import { FormSchema, useForm } from '/@/components/Form';
import { savePreReport, getOrg } from '../services/index';
import { useMessage } from '/@/hooks/web/useMessage';
import { useUserStore } from '/@/store/modules/user';
import { getTenantList } from '/@/views/firstPage/services';
import { CompanyData } from '../../accidentReport/data/tableData';
import { selectOrgUserByOrgId, getEhsEmpData } from '/@/api/modules/setUp/organization';
import { getCorp } from '/@/views/modules/accidentManage/accidentReport/services/index';
import dayjs, { Dayjs } from 'dayjs';
export function usePreReport(emit, props) {
  const { createMessage } = useMessage();
  const isShow = ref<boolean>(false);
  const userStore = useUserStore();
  const companyData = ref<string[]>(CompanyData.get(userStore.getUserInfo.tenantId)!);
  const dateTimeTemp = ref();
  const baseList = ref<Array<{ label: string; value: number }>>([]);
  const backShowData = reactive({
    corpName: '',
    baseName: '',
    eventDesc: '',
  });
  const keyword = ref<string>('');
  const validatePass = async (rule, value) => {
    if (value.length === 0) {
      return Promise.reject('请选择上报通知人员');
    } else {
      return Promise.resolve();
    }
  };
  const FormList: Array<FormSchema> = [
    {
      field: 'reportInfo',
      label: '上报通知人员',
      component: 'ApiSelect',
      show: true,
      required: true,
      rules: [{ required: true, validator: validatePass, trigger: 'blur' }],
      componentProps: () => {
        return {
          showSearch: true,
          mode: 'multiple',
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
          onChange: (e) => {
            if (e) {
              clearValidatePush();
            }
          },
          immediate: true,
          style: {
            width: '100%',
          },
        };
      },
      colProps: {
        span: 24,
      },
    },
  ];
  const [
    registerPush,
    {
      getFieldsValue: getFieldsValuePush,
      validateFields: validateFieldsPush,
      setFieldsValue: setFieldsValuePush,
      clearValidate: clearValidatePush,
    },
  ] = useForm({
    labelWidth: 102,
    schemas: FormList,
    showActionButtonGroup: false,
    showResetButton: false,
    showSubmitButton: false,
    labelAlign: 'left',
  });
  const disabledOccurrenceDate = (current: Dayjs) => {
    let vailderInfo: boolean;
    if (dateTimeTemp.value) {
      vailderInfo = current && current > dayjs(dateTimeTemp.value).endOf('day');
    } else {
      vailderInfo = current && current > dayjs().endOf('day');
    }
    return vailderInfo;
  };
  const FormSchemas: Array<FormSchema> = [
    {
      field: 'buId',
      label: '事业部',
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur', type: 'number' }],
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
          onChange: async(e)=>{
            let res = await getOrg({ orgType: 2, orgId: e, parentId: 0 })
            let baseList = res.map(item => ({ label: item.orgName, value: item.id }))
            setFieldsValue({baseId:''})
            updateSchema({
                field: 'baseId',
                componentProps: () => {
                  return {
                    options: baseList,
                  }
                }})
          }
          // disabled: true,
        };
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: `name`,
      label: '事故/事件名称',
      required: true,
      component: 'Input',
      componentProps: {
        maxLength: 50, // 最大长度
        style: {
          width: '100%',
        },
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'baseId',
      label: '制造基地',
      component: 'Select',
      rules: [{ required: true, type: 'number', trigger: 'blur' }],
      colProps: {
        span: 24,
      },
      componentProps: () => {
        return {
          options:unref(baseList),
          style: {
            width: '100%',
          },
        };
      },
    },
    {
      field: 'corpName',
      label: '企业名称',
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur', type: 'string' }],
      colProps: {
        span: 24,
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
    {
      field: 'dateTime',
      label: '事故/事件发生日期',
      component: 'DatePicker',
      required: true,
      componentProps: {
        disabledDate: disabledOccurrenceDate,
        valueFormat: 'YYYY-MM-DD',
        style: {
          width: '100%',
        },
      },
      colProps: {
        span: 24,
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
          width: '100%',
        },
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'eventDesc',
      component: 'InputTextArea',
      label: '事故/事件描述',
      required: true,
      componentProps: {
        maxLength: '1000',
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: `occurAddress`,
      label: '具体事发地点',
      component: 'Input',
      componentProps: {
        maxLength: 50, // 最大长度
        style: {
          width: '100%',
        },
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'imgIds',
      component: 'Upload',
      label: '事故/事件照片',
      slot: 'upload',
      colProps: {
        span: 24,
      },
    },
  ];
  const [registerForm, { getFieldsValue, validateFields,updateSchema, setFieldsValue }] = useForm({
    labelWidth: 140,
    schemas: FormSchemas,
    showActionButtonGroup: false,
  });

  const setPicValue = (_picPath) => {
    const fileUrl = _picPath.value.map((obj: { url: string }) => obj.url);
    setFieldsValue({ imgIds: fileUrl });
  };

  const handleConfirm = async () => {
    await validateFields();
    const fields = getFieldsValue();
    const arr = await getOrg({
      orgType: 2,
    });
    const baseData = arr?.map((item) => {
      return {
        label: item.orgName,
        value: item.id,
      };
    });
    const baseName = baseData.find((item) => {
      return fields.baseId === item.value;
    }).label;
    backShowData.corpName = fields.corpName;
    backShowData.baseName = baseName;
    backShowData.eventDesc = fields.eventDesc;
    isShow.value = true;
    // 上报通知人员反显
    await nextTick();
    const data = await selectOrgUserByOrgId({ orgType: 2, nodeId: fields.baseId });
    const res = data.find((item) => item.type === 3);
    setFieldsValuePush({ reportInfo: res.personNameList });
  };

  const handleSubmit = async () => {
    await validateFieldsPush();
    const fields = getFieldsValue();
    const fieldsPush = getFieldsValuePush();
    const data = props.data;
    const dataInfo = await getOrg({ orgType: 1 })
    const arr = await getOrg({
      orgType: 2,
    });
    const baseData = arr?.map((item) => {
      return {
        label: item.orgName,
        value: item.id,
      };
    });
    console.log(dataInfo,fields,90);
    
    const deptName = dataInfo.find((item) => {
      return fields.buId === item.id;
    }).orgName;
    const baseName = baseData.find((item) => {
      return fields.baseId === item.value;
    }).label;

    const params = {
      id: data.id || '',
      name: fields.name,
      buId: fields.buId,
      deptId:fields.buId,
      deptName: deptName,
      baseId: fields.baseId,
      baseName: baseName,
      corpName: fields.corpName,
      occurTime: fields.dateTime + ' ' + fields.time,
      occurAddress: fields.occurAddress,
      eventDesc: fields.eventDesc,
      imgIds: fields.imgIds || [],
      reportInfo: fieldsPush.reportInfo,
    };
    const res = await savePreReport(params);
    console.log('res', res);
    isShow.value = false;
    createMessage.success('操作成功！');
    await nextTick();
    emit('close-and-load');
  };
  const cancel = () => {
    emit('close-and-load');
  };
  return {
    handleSubmit,
    cancel,
    registerForm,
    setFieldsValue,
    updateSchema,
    setPicValue,
    isShow,
    handleConfirm,
    backShowData,
    registerPush,
    getFieldsValuePush,
    setFieldsValuePush,
    validateFieldsPush,
  };
}
