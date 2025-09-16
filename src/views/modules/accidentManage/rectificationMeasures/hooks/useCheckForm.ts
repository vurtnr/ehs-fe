import { nextTick } from 'vue';
import { FormSchema, useForm } from '/@/components/Form';
import { oprVerify } from '../services/index';
import { useMessage } from '/@/hooks/web/useMessage';
import { useUserStore } from '/@/store/modules/user';
import dayjs from 'dayjs';
export function useCheckForm(emit, props) {
  const { createMessage } = useMessage();
  const FormSchemas: Array<FormSchema> = [
    {
      field: 'oprType',
      component: 'RadioGroup',
      label: '验收结果',
      required: true,
      defaultValue: '7',
      colProps: {
        span: 24,
      },
      componentProps: ({ formActionType }) => {
        return {
          options: [
            {
              label: '验收通过',
              value: '7',
            },
            {
              label: '验收不通过',
              value: '8',
            },
          ],
          onChange: async (value) => {
            const { updateSchema } = formActionType;
            const bol = value.target.value === '7' ? false : true;
            updateSchema([{ field: 'verifyDesc', required: bol }]);
          },
        };
      },
    },
    {
      field: 'oprTime',
      component: 'DatePicker',
      label: '验收时间',
      required: true,
      rules: [
        {
          validator: async (rule, value) => {
            const currentTime = dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss');
            const finishDate = props.data.finishTime.split(' ')[0];
            if (value < finishDate) {
              return Promise.reject('不能早于实际完成日期！');
            }
            if (value > currentTime) {
              return Promise.reject('不能晚于当前日期！');
            }
          },
          trigger: 'blur',
        },
      ],
      componentProps: {
        // showTime: true,
        valueFormat: 'YYYY-MM-DD HH:mm:ss',
        style: {
          width: '100%',
        },
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'verifyDesc',
      component: 'InputTextArea',
      label: '验收结果描述',
      required: true,
      componentProps: {
        maxLength: '1000',
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'attachments',
      component: 'Upload',
      label: '验收附件',
      slot: 'upload',
      colProps: {
        span: 24,
      },
    },
  ];
  const [registerForm, { getFieldsValue, validateFields, setFieldsValue }] = useForm({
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
    const useStore = useUserStore();
    const loginEmpno = useStore.getUserInfo.empno;

    const params = {
      accId: data.accId,
      accNo: data.accNo,
      correctTitle: data.correctTitle,
      oprId: loginEmpno,
      oprInfo:
        useStore.getUserInfo.realname +
        '-' +
        loginEmpno +
        '-' +
        useStore.getUserInfo.userDepts[0].deptName,
      oprType: fields.oprType,
      correctId: data.id,
      oprTime: fields.oprTime,
      verifyDesc: fields.verifyDesc,
      attachments: fields.attachments,
    };
    const res = await oprVerify(params);
    console.log('res', res);
    createMessage.success('操作成功！');
    await nextTick();
    emit('close-and-load');
  };
  const cancel = () => {
    emit('close-and-load');
  };
  return { handleSubmit, cancel, registerForm, setFieldsValue, setFileValue };
}
