import { useForm, FormSchema } from '/@/components/Form/index';
import { ref } from 'vue';
import type { UploadChangeParam, UploadFile } from 'ant-design-vue';
import { useGlobSetting } from '/@/hooks/setting';
import { useUserStore } from '/@/store/modules/user';
import { saveQuestionInfo, QuestionInfo } from '../services';
import { useMessage } from '/@/hooks/web/useMessage';
import { regexpChinaPhone, regexpQatarPhone } from '/@/utils';
import { selectDeviceDiceItem } from '/@/api/sys/dict';
import { QuestionType } from '../enums';
import { useI18n } from '../../../../hooks/web/useI18n';
import { UploadProps } from 'ant-design-vue';

export const useSupport = () => {
  const fileList = ref<Array<UploadFile>>([]);
  const country = ref();
  const previewVisible = ref(false);
  const previewImage = ref('');
  const previewTitle = ref('');
  const { uploadUrl } = useGlobSetting();
  const { createMessage } = useMessage();
  const userStore = useUserStore();
  const loading = ref<boolean>(false);
  const { t } = useI18n();
  const header = ref<Record<string, any>>({
    authorization: userStore.getToken,
  });
  const fileMap = ref<Map<string, string>>(new Map());

  const schemas: FormSchema[] = [
    {
      field: `type`,
      label: t('sys.support.type'),
      component: 'ApiSelect',
      required: true,
      componentProps: {
        api: (...arg) => {
          return new Promise(async function (resolve) {
            resolve(await selectDeviceDiceItem(arg[0]));
          }).then((res: []) => {
            res.forEach((item: any) => {
              item.dictItemName = t(item.dictItemName);
            });
            return res;
          });
        },
        params: {
          dictCode: QuestionType.ID,
          dictName: QuestionType.NAME,
        },
        resultField: 'data',
        labelField: 'dictItemName',
        valueField: 'dictItemCode',
        immediate: false,
        onChange: (value) => {
          value && clearValidate('type');
        },
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'description',
      component: 'InputTextArea',
      label: t('sys.support.desc'),
      colProps: {
        span: 24,
      },
      componentProps: {
        maxlength: 200,
        placeholder: t('sys.support.descPlace'),
        rows: 4,
      },
      required: true,
    },
    {
      field: 'contacts',
      component: 'Input',
      required: true,
      label: t('sys.support.contact'),
      componentProps: {
        maxlength: 30,
        style: {
          width: '100%',
        },
      },
      colProps: {
        span: 10,
      },
    },
    {
      field: 'phoneLocationCode',
      component: 'Input',
      label: t('sys.support.code'),
      show: false,
    },
    {
      field: 'phone',
      component: 'Input',
      label: t('sys.support.phone'),
      slot: 'phone',
      colProps: {
        span: 14,
      },
      rules: [
        {
          required: true,
          // @ts-ignore
          validator: async (rule, value) => {
            if (!value) {
              /* eslint-disable-next-line */
              return Promise.reject(t('validate.validates.validate_29'));
            }
            if (
              (getFieldsValue()['phoneLocationCode'] === '86' && !regexpChinaPhone(value)) ||
              (getFieldsValue()['phoneLocationCode'] === '974' && !regexpQatarPhone(value))
            ) {
              return Promise.reject(t('sys.support.error'));
            }
            return Promise.resolve();
          },
          trigger: ['change', 'blur'],
        },
      ],
    },
    {
      field: 'imagefile',
      component: 'Input',
      label: t('sys.support.image'),
      slot: 'image',
      colProps: {
        span: 24,
      },
    },
  ];

  const [register, { getFieldsValue, validateFields, clearValidate, setFieldsValue }] = useForm({
    labelWidth: 100,
    schemas,
    submitButtonOptions: {
      text: t('sys.support.save'),
    },
    submitFunc: handleSubmit,
    actionColOptions: {
      span: 24,
    },
    showResetButton: false,
  });

  const handleChange = (info: UploadChangeParam) => {
    console.log(info.file);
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
      fileMap.value.set(info.file.uid, info.file.response.data);
    }
    if (info.file.status === 'removed') {
      fileMap.value.delete(info.file.uid);
      return;
    }
  };

  function getBase64(file: File) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }

  const handlePreview = async (file: any) => {
    if (!file.url && !file.preview) {
      file.preview = (await getBase64(file.originFileObj)) as string;
    }
    previewImage.value = file.url || file.preview;
    previewVisible.value = true;
    previewTitle.value = file.name || file.url.substring(file.url.lastIndexOf('/') + 1);
  };
  const handleCancel = () => {
    previewVisible.value = false;
    previewTitle.value = '';
  };

  async function handleSubmit() {
    try {
      loading.value = true;
      await validateFields();
      const requestBody: QuestionInfo = getFieldsValue();
      if (!requestBody.phoneLocationCode) {
        requestBody.phoneLocationCode = country.value.handleGetPhoneLocationCode()[0];
      }
      requestBody.account = userStore.getUserInfo.username;
      const question: Array<string> = [];
      fileMap.value.forEach((value) => {
        question.push(value);
      });
      requestBody.question = question;

      await saveQuestionInfo(requestBody);
      createMessage.success(t('sys.support.success'));
    } catch (error) {
    } finally {
      loading.value = false;
    }
  }

  const beforeUpload: UploadProps['beforeUpload'] = (file) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isJpgOrPng) {
      createMessage.error('setting.form.typeError');
    }
    const isLt3M = file.size / 1024 / 1024 <= 3;
    if (!isLt3M) {
      createMessage.error('setting.form.logoError');
    }
    return isJpgOrPng && isLt3M;
  };

  return {
    fileList,
    uploadUrl,
    header,
    register,
    handleChange,
    handlePreview,
    handleCancel,
    previewVisible,
    previewImage,
    previewTitle,
    clearValidate,
    setFieldsValue,
    getFieldsValue,
    country,
    beforeUpload,
  };
};
