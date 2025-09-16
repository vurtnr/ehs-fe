import { ref, nextTick } from 'vue';
import { useForm, FormSchema, BasicForm } from '/@/components/Form';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { useUserStore } from '/@/store/modules/user';
import { counterSign } from '../services/index';
import { useMessage } from '/@/hooks/web/useMessage';
export function useCountersign(emit, props) {
  const { createMessage } = useMessage();
  const keyText = ref<string>('');
  const isShow = ref<boolean>(false);
  const FormSchemas: Array<FormSchema> = [
    {
      field: 'signInfo',
      label: '加签审批人',
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur', type: 'string' }],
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
          style: {
            width: '100%',
          },
          onSearch: (value: string) => {
            keyText.value = value;
          },
          immediate: true,
        };
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'oprDesc',
      component: 'InputTextArea',
      label: '加签说明',
      componentProps: {
        maxLength: '1000',
        rows: 3,
      },
      colProps: {
        span: 24,
      },
    },
  ];
  const [registerForm, { getFieldsValue, validateFields }] = useForm({
    labelWidth: 85,
    schemas: FormSchemas,
    showActionButtonGroup: false,
  });
  const handleSubmit = async () => {
    await validateFields();
    const fields = getFieldsValue();
    const data = props.data;
    const useStore = useUserStore();
    const loginEmpno = useStore.getUserInfo.empno;
    const params = {
      accId: data.id,
      accNo: data.no,
      oprId: loginEmpno,
      deptName: useStore.getUserInfo.tenantName,
      signInfo: fields.signInfo,
      oprInfo:
        useStore.getUserInfo.realname +
        '-' +
        loginEmpno +
        '-' +
        useStore.getUserInfo.userDepts[0].deptName,
      oprType: '11',
      oprDesc: fields.oprDesc,
      correctId: data.correctId,
      accName: data.name,
      baseName: data.baseName, //基地名
      occurAddress: data.occurAddress, //事故/事件发生地点
      occurTime: data.occurDate, //事故/事件发生时间
      createInfo: data.createInfo,
      reportId: data.reportId,
    };
    const res = await counterSign(params);
    console.log(res);
    isShow.value = false;
    createMessage.success('操作成功！');
    await nextTick();
    emit('close-and-load');
  };
  const cancel = () => {
    emit('close-and-load');
  };
  const handleConfirm = async () => {
    await validateFields();
    isShow.value = true;
  };
  return {
    registerForm,
    BasicForm,
    cancel,
    handleSubmit,
    isShow,
    handleConfirm,
  };
}
