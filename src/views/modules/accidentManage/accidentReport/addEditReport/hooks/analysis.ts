import { FormSchema, useForm } from '/@/components/Form';
import { useAccidentStore } from '../store/index';
import { ref, watch, nextTick } from 'vue';
import { Items } from '../datas';
export const useDescription = () => {
  const store = useAccidentStore();
  let unsafe_act = ref<Items[]>([]);
  let unsafe_env = ref<Items[]>([]);
  let manager_flaw = ref<Items[]>([]);
  //处理枚举数据
  const filterData = (val: Record<string, Record<number, string>>, name: string, str: string) => {
    let item = Object.values(val[name]);
    let data: Items[] = item.map((item, k) => {
      return {
        label: item,
        value: k.toString(),
      };
    });
    nextTick(() => {
      updateSchema({
        field: str,
        componentProps: {
          options: data,
        },
      });
    });
    return data;
  };
  watch(
    () => store?.getAccDict,
    async (val) => {
      if (val) {
        unsafe_act.value = filterData(val, 'unsafe_act', 'unsafeActEnums'); //不安全行为
        unsafe_env.value = filterData(val, 'unsafe_env', 'unsafeEnvEnums'); //不安全状态
        manager_flaw.value = filterData(val, 'manager_flaw', 'managerFlawEnums'); //管理缺陷
      }
    },
    {
      immediate: true,
      deep: true,
    },
  );
  const FormSchema: Array<FormSchema> = [
    {
      field: 'directCause',
      label: '直接原因描述',
      required: true,
      component: 'InputTextArea',
      componentProps: {
        placeholder: '请输入直接原因描述',
        maxlength: 1000,
      },
      rules: [
        {
          max: 1000,
          message: '最大字数为1000',
        },
      ],
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'indirectCause',
      label: '间接原因/根本原因描述',
      required: true,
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
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'unsafeActEnums',
      label: '不安全的行为',
      required: false,
      component: 'CheckboxGroup',
      componentProps: {
        options: [],
        onchange: () => {
          if (getFieldsValue().unsafeActEnums) {
            let data = unsafe_act.value.map((item) => {
              if (getFieldsValue().unsafeActEnums.indexOf(item.value) != -1) {
                return item.label;
              }
            });
            data = data.filter((item) => item != undefined);
            setFieldsValue({ unsafeActDesc: data.join(',') });
          } else {
            setFieldsValue({ unsafeActDesc: '' });
          }
        },
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'unsafeEnvEnums',
      label: '不安全的状态/环境',
      required: false,
      component: 'CheckboxGroup',
      componentProps: {
        options: [],
        onchange: () => {
          if (getFieldsValue().unsafeEnvEnums) {
            let data = unsafe_env.value.map((item) => {
              if (getFieldsValue().unsafeEnvEnums.indexOf(item.value) != -1) {
                return item.label;
              }
            });
            data = data.filter((item) => item != undefined);
            setFieldsValue({ unsafeEnvDesc: data.join(',') });
          } else {
            setFieldsValue({ unsafeEnvDesc: '' });
          }
        },
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'managerFlawEnums',
      label: '管理和系统缺陷',
      required: false,
      component: 'CheckboxGroup',
      componentProps: {
        options: [],
        onchange: () => {
          if (getFieldsValue().managerFlawEnums) {
            let data = manager_flaw.value.map((item) => {
              if (getFieldsValue().managerFlawEnums.indexOf(item.value) != -1) {
                return item.label;
              }
            });
            data = data.filter((item) => item != undefined);
            setFieldsValue({ managerFlawDesc: data.join(',') });
          } else {
            setFieldsValue({ managerFlawDesc: '' });
          }
        },
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'unsafeActDesc',
      label: '不安全的行为',
      required: false,
      component: 'InputTextArea',
      componentProps: {
        placeholder: '请输入不安全的行为',
        maxlength: 1000,
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'unsafeEnvDesc',
      label: '不安全的状态/环境',
      required: false,
      component: 'InputTextArea',
      componentProps: {
        placeholder: '请输入不安全的状态/环境',
        maxlength: 1000,
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'managerFlawDesc',
      label: '管理和系统缺陷',
      required: false,
      component: 'InputTextArea',
      componentProps: {
        placeholder: '请输入管理和系统缺陷',
        maxlength: 1000,
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
  ];
  //单选其他-outside
  const [
    registerAnalysis,
    {
      getFieldsValue,
      //   validateFields,
      validate,
      updateSchema,
      setFieldsValue,
      // appendSchemaByField,
      // removeSchemaByField,
    },
  ] = useForm({
    labelWidth: 150,
    schemas: FormSchema,
    showActionButtonGroup: false,
    labelAlign: 'left',
  });
  return {
    registerAnalysis,
    setFieldsValue,
    getFieldsValue,
    validate,
  };
};
