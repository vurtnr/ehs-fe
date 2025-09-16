import { nextTick, ref } from 'vue';
import { FormSchema, useForm } from '/@/components/Form';
import { oprComplete } from '../services/index';
import { debounce } from 'lodash-es';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { useMessage } from '/@/hooks/web/useMessage';
import dayjs from 'dayjs';
export function useCompleteForm(emit, props) {
  const { createMessage } = useMessage();
  const FormSchemas: Array<FormSchema> = [
    {
      field: 'oprInfo',
      component: 'Select',
      label: '完成人员',
      required: true,
      slot: 'select-opr',
      colProps: {
        span: 24,
      },
    },
    {
      field: 'oprTime',
      component: 'DatePicker',
      label: '实际完成时间',
      required: true,
      rules: [
        {
          validator: async (rule, value) => {
            const currentTime = dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss');
            const createTime = props.data.createTime.split(' ')[0];

            if (value < createTime) {
              return Promise.reject('不能早于创建日期！');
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
      field: 'finishDesc',
      component: 'InputTextArea',
      label: '完成结果描述',
      componentProps: {
        maxLength: '1000',
      },
      required: true,
      colProps: {
        span: 24,
      },
    },
    {
      field: 'attachments',
      component: 'Upload',
      label: '完成附件',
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
    const params = {
      accId: data.accId,
      accNo: data.accNo,
      oprId: fields.oprInfo ? fields.oprInfo.split('-')[1] : '',
      oprInfo: fields.oprInfo,
      oprType: '6',
      correctId: data.id,
      correctTitle: data.correctTitle,
      oprTime: fields.oprTime,
      finishDesc: fields.finishDesc,
      attachments: fields.attachments,
      oprInfos: data.oprInfos, //负责人信息
      creater: data.createInfo, //整改措施创建人
      planTime: data.planTime, //计划完成时间
    };
    const res = await oprComplete(params);
    console.log('res', res);
    createMessage.success('操作成功！');
    await nextTick();
    emit('close-and-load');
  };
  const cancel = () => {
    emit('close-and-load');
  };
  const selectValue = ref();
  const peopleOption = ref();
  const handleChange = async (value) => {
    setFieldsValue({ oprInfo: value });
    selectValue.value = value;
  };
  const blurHandle = () => {
    validateFields(['oprInfo']);
  };
  const fetchUser = debounce(async (value) => {
    if (!value) {
      return;
    }
    const res = await getEhsEmpData({ req: value });
    nextTick(() => {
      peopleOption.value = res?.map((item) => {
        return {
          label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
          value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
        };
      });
    });
  }, 300);
  return {
    handleSubmit,
    cancel,
    registerForm,
    setFieldsValue,
    setFileValue,
    blurHandle,
    fetchUser,
    selectValue,
    handleChange,
    peopleOption,
  };
}
