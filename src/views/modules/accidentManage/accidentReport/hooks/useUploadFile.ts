import { nextTick } from 'vue';
import { FormSchema, useForm } from '/@/components/Form';
import { useMessage } from '/@/hooks/web/useMessage';
import { saveAttachment } from '../services/index';
export function useUploadFile(emit, props) {
  const { createMessage } = useMessage();
  const FormSchemas: Array<FormSchema> = [
    {
      field: 'attachments',
      component: 'Upload',
      label: '',
      slot: 'upload',
      colProps: {
        span: 24,
      },
    },
  ];
  const [registerForm, { setFieldsValue, getFieldsValue, validateFields }] = useForm({
    labelWidth: 120,
    schemas: FormSchemas,
    showActionButtonGroup: false,
  });

  const setFileValue = (_filePath) => {
    const fileInfo = _filePath;
    fileInfo.map((item) => {
      item.createInfo = props.data.createInfo;
      delete item.uid;
    });
    setFieldsValue({ attachments: fileInfo });
  };

  const handleSubmit = async () => {
    await validateFields();
    const fields = getFieldsValue();
    const data = props.data;
    const params = {
      accId: data.id,
      accNo: data.no,
      attachments: fields.attachments,
    };
    const res = await saveAttachment(params);
    console.log('res', res);
    createMessage.success('操作成功！');
    await nextTick();
    setTimeout(() => {
      emit('close-and-load');
    }, 1000);
  };
  const cancel = () => {
    emit('close-and-load');
  };
  return { handleSubmit, cancel, registerForm, setFieldsValue, setFileValue };
}
