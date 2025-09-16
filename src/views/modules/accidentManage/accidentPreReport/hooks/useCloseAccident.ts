import { nextTick } from 'vue';
import { FormSchema, useForm } from '/@/components/Form';
import { closeReport } from '../services/index';
import { useMessage } from '/@/hooks/web/useMessage';
import { useUserStore } from '/@/store/modules/user';
export function useCloseAccident(emit, props) {
  const { createMessage } = useMessage();
  const userStore = useUserStore();
  const FormSchemas: Array<FormSchema> = [
    {
      field: 'cause',
      component: 'InputTextArea',
      label: '关闭原因',
      componentProps: {
        maxLength: '1000',
        rows: 3,
      },
      required: true,
      colProps: {
        span: 24,
      },
    },
  ];
  const [registerForm, { getFieldsValue, validateFields, setFieldsValue }] = useForm({
    labelWidth: 85,
    schemas: FormSchemas,
    showActionButtonGroup: false,
  });

  const handleSubmit = async () => {
    await validateFields();
    const fields = getFieldsValue();
    const data = props.data;
    const params = {
      id: data.id,
      accNo: data.accNo,
      cause: fields.cause,
      stat: data.stat,
      reporterInfo: data.createInfo,
      examinerInfo:
        userStore.getUserInfo.realname +
        '-' +
        userStore.getUserInfo.empno +
        '-' +
        userStore.getUserInfo.userDepts[0].deptName,
    };
    const res = await closeReport(params);
    console.log('res', res);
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
  };
}
