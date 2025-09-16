import { onMounted, ref, watchEffect, nextTick } from 'vue';
import { getOrg } from '../../../../hiddenDanger/services';
import { FormSchema, useForm } from '/@/components/Form';
import { getTenantList } from '/@/views/firstPage/services';
// import { useUserStore } from '/@/store/modules/user';
// import type { SelectProps } from 'ant-design-vue';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { useAccidentStore } from '../store/index';
import { USER_INFO_KEY, APP_LOCAL_CACHE_KEY } from '/@/enums/cacheEnum';
import { createLocalStorage } from '/@/utils/cache';
import { getBaseAuthor } from '../services';
export const useBasicDetail = () => {
  // const userStore = useUserStore();
  const store = useAccidentStore();
  const ls = createLocalStorage();
  let lsData = ls.get(APP_LOCAL_CACHE_KEY)[USER_INFO_KEY];
  const workshopOption = ref([]);
  const keyword = ref<string>('');
  const keyText = ref<string>('');
  // 隐患上报表单
  const FormSchema: Array<FormSchema> = [
    {
      field: 'deptId',
      label: '事业部',
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur', type: 'number' }],
      colProps: {
        span: 8,
        offset: 1,
      },
      componentProps: () => {
        return {
          api: async () => {
            const res = await getTenantList();
            const option = res?.map((item) => {
              return {
                label: item.buName,
                value: item.tenantId,
              };
            });
            return Promise.resolve(option);
          },
          resultField: 'data',
          immediate: true,
          disabled: true,
          allowClear: false,
        };
      },
    },
    {
      field: 'deptName',
      component: 'Input',
      label: ' ',
      show: false,
      required: false,
    },
    {
      field: 'baseId',
      label: '基地',
      component: 'ApiSelect',
      rules: [{ required: true, type: 'number', trigger: 'blur' }],
      colProps: {
        span: 8,
        offset: 2,
      },
      componentProps: () => {
        return {
          api: async () => {
            const res = await getBaseAuthor();
            const option = res?.map((item) => {
              return {
                label: item.base,
                value: Number(item.baseId),
              };
            });
            return Promise.resolve(option);
          },
          // 当切换时 实现三级联动
          onChange: async (value, base) => {
            setFieldsValue({ factId: undefined, wshpId: undefined, baseName: base?.label });
            if (!base) {
              return false;
            }
            const data = await getOrg({ orgType: 3, orgId: value });
            const newOption = data.map((i) => {
              return {
                label: i.orgName,
                value: Number(i.id),
              };
            });
            updateSchema({
              field: 'factId',
              rules: [{ required: true, type: 'number', trigger: 'blur' }],
              componentProps: () => {
                return {
                  options: newOption,
                  onChange: async (factoryAreaVal, fact) => {
                    setFieldsValue({ wshpId: undefined, factName: fact?.label });
                    if (!fact) {
                      return false;
                    }
                    const workshopData =
                      newOption?.length > 0
                        ? await getOrg({ orgType: 4, orgId: factoryAreaVal })
                        : [];
                    workshopOption.value = workshopData.map((i) => {
                      return {
                        label: i.orgName,
                        value: Number(i.id),
                      };
                    });
                    updateSchema({
                      field: 'wshpId',
                      componentProps: () => {
                        return {
                          options: workshopOption.value,
                          onChange: (_, wshp) => {
                            setFieldsValue({ wshpName: wshp?.label });
                          },
                        };
                      },
                    });
                  },
                };
              },
            });
          },
          resultField: 'data',
          immediate: true,
        };
      },
    },
    {
      field: 'factId',
      label: '厂区',
      rules: [{ required: true, type: 'number', trigger: 'blur' }],
      component: 'Select',
      colProps: {
        span: 8,
        offset: 1,
      },
    },
    {
      field: 'wshpId',
      label: '车间',
      component: 'Select',
      colProps: {
        span: 8,
        offset: 2,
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
      },
      rules: [
        {
          max: 50,
          message: '最大字数为50',
        },
      ],
      colProps: {
        span: 18,
        offset: 1,
      },
    },
    {
      field: 'dateTime',
      label: '事故发生日期',
      component: 'DatePicker',
      required: true,
      componentProps: {
        valueFormat: 'YYYY-MM-DD',
        style: {
          width: '100%',
        },
      },
      colProps: {
        span: 8,
        offset: 1,
      },
    },
    {
      field: 'time',
      label: '事故发生时间',
      component: 'TimePicker',
      required: true,
      componentProps: {
        valueFormat: 'HH:mm:ss',
        style: {
          width: '100%',
        },
      },
      colProps: {
        span: 8,
        offset: 2,
      },
    },
    {
      field: 'witnessId',
      label: '目击者',
      component: 'ApiSelect',
      required: false,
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
            req: keyword.value,
          },
          onSearch: (value: string) => {
            keyword.value = value;
          },
          immediate: true,
        };
      },
      colProps: {
        span: 8,
        offset: 1,
      },
    },
    {
      field: 'witnessPhone',
      label: '目击者联系方式',
      component: 'Input',
      colProps: {
        span: 8,
        offset: 2,
      },
      rules: [
        {
          required: false,
          message: '请输入电话号码',
          trigger: 'blur',
          pattern: /^1[3456789]\d{9}$/,
        },
      ],
    },
    {
      field: 'investIds',
      label: '调查组成员',
      component: 'ApiSelect',
      show: false,
      required: false,
      componentProps: () => {
        return {
          mode: 'tags',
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
          onClick: () => {
            let str = getFieldsValue().investIds || [];
            let ids: string[] = [];
            if (str.length > 0) {
              const regex = /-(.*?)-/;
              ids = str.map((item) => {
                const match = item.match(regex);
                return match[1];
              });
            }
            setFieldsValue({ investInfos: ids });
          },
          immediate: true,
        };
      },
      colProps: {
        span: 18,
        offset: 1,
      },
    },
    {
      field: 'investInfos',
      label: '调查组信息',
      component: 'Select',
      show: false,
      required: false,
      componentProps: {
        mode: 'tags',
        options: [],
        autoClearSearchValue: true,
        maxTagCount: 5,
      },
      colProps: {
        span: 18,
        offset: 1,
      },
    },
    {
      field: 'baseName',
      component: 'Input',
      show: false,
      required: true,
      label: ' ',
    },
    {
      field: 'factName',
      component: 'Input',
      show: false,
      required: true,
      label: ' ',
    },
    {
      field: 'wshpName',
      component: 'Input',
      show: false,
      required: false,
      label: ' ',
    },
  ];
  const [
    registerStep,
    {
      getFieldsValue,
      validateFields,
      updateSchema,
      validate,
      setFieldsValue,
      resetFields,
      clearValidate,
    },
  ] = useForm({
    labelWidth: 150,
    schemas: FormSchema,
    showActionButtonGroup: false,
    labelAlign: 'left',
  });
  const getBUList = async () => {
    await updateSchema({
      field: 'deptId',
      componentProps: () => {
        return {
          api: async () => {
            const res = await getTenantList();
            const option = res?.map((item) => {
              return {
                label: item.buName,
                value: item.tenantId,
              };
            });
            return Promise.resolve(option);
          },
          resultField: 'data',
          immediate: false,
          disabled: true,
        };
      },
    });
  };
  onMounted(() => {
    getBUList();
    if (store.getAddType != 1) {
      updateSchema({
        field: 'investIds',
        show: true,
        required: true,
      });
    }
    setFieldsValue({
      deptName: lsData.value.tenantName,
      deptId: lsData.value.tenantId,
    });
  });
  watchEffect(() => {
    let data: Record<string, any> = store.getDraftData;
    if (Object.keys(data).length != 0 && store.getAddType != 1) {
      nextTick(async () => {
        let str = data.occurTime.indexOf(' ');
        const res = await getOrg({ orgType: 3, orgId: Number(data.baseId) });
        const wshpId = await getOrg({ orgType: 4, orgId: Number(data.factId) });
        updateSchema({
          field: 'factId',
          componentProps: () => {
            return {
              options: res.map((item) => {
                return {
                  value: Number(item.id),
                  label: item.orgName,
                };
              }),
            };
          },
        });
        updateSchema({
          field: 'wshpId',
          componentProps: () => {
            return {
              options: wshpId.map((item) => {
                return {
                  value: Number(item.id),
                  label: item.orgName,
                };
              }),
            };
          },
        });
        await setFieldsValue({
          deptId: Number(data.deptId),
          deptName: data.deptName,
          baseId: Number(data.baseId),
          baseName: data.baseName,
          factId: Number(data.factId),
          factName: data.factName,
          wshpId: Number(data.wshpId),
          wshpName: data.wshpName,
          occurAddress: data.occurAddress,
          dateTime: data.occurTime.slice(0, str),
          time: data.occurTime.slice(str, data.occurTime.length),
          witnessId: data.witnessId,
          witnessPhone: data.witnessPhone,
        });
        clearValidate();
      });
    }
  });
  return {
    registerStep,
    getFieldsValue,
    validateFields,
    validate,
    setFieldsValue,
    resetFields,
    clearValidate,
  };
};
