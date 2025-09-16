import { useForm } from '/@/components/Form/index';
import { useUserStore } from '/@/store/modules/user';
// import { schemas } from '../data';
import { regexpChinaPhone, regexpQatarPhone } from '/@/utils';
import { FormSchema } from '/@/components/Form/index';
import { ref, computed, nextTick, VNodeRef } from 'vue';
import { useGlobSetting } from '/@/hooks/setting';
import type { UploadChangeParam } from 'ant-design-vue';
import { onMountedOrActivated } from '/@/hooks/core/onMountedOrActivated';
import { changeSystemSetting } from '../service';
import { useSystemSettingStoreWithOut } from '../store';
import { useMessage } from '/@/hooks/web/useMessage';
import { UploadProps } from 'ant-design-vue';
import { useI18n } from '/@/hooks/web/useI18n';
export const { t } = useI18n();

export const useSystemSetting = () => {
  const systemSettingStore = useSystemSettingStoreWithOut();
  const sysSettingInfo = computed(() => systemSettingStore.getSysSettingInfo);
  const deptId = computed(() => systemSettingStore.getDeptId);
  const { globalLocation, uploadUrl } = useGlobSetting();
  const { createMessage } = useMessage();
  const fileList = ref<any>([]);
  const loading = ref<boolean>(false);
  const btnloading = ref<boolean>(false);
  const userStore = useUserStore();
  const phone = ref<string | undefined>('');
  const phoneCodes = ref<string | undefined>();
  const header = ref<Record<string, any>>({
    authorization: userStore.getToken,
  });
  const previewVisible = ref(false);
  const previewImage = ref('');
  const previewTitle = ref('');
  const schemas: FormSchema[] = [
    {
      field: 'divider-basic',
      component: 'Divider',
      label: t('setting.form.fromtitle'),
      colProps: {
        span: 24,
      },
    },
    {
      field: 'logo',
      component: 'Input',
      label: t('setting.form.logo'),
      slot: 'image',
      colProps: {
        span: 24,
      },
    },
    {
      field: 'deptFullname',
      component: 'Input',
      required: true,
      label: t('setting.form.name'),
      componentProps: {
        style: {
          width: '100%',
        },
      },
      colProps: {
        span: 24,
      },
      rules: [
        {
          max: 30,
          message: t('setting.form.deptFullnameLen'),
        },
      ],
    },
    {
      field: 'address',
      component: 'Input',
      label: t('setting.form.address'),
      componentProps: {
        style: {
          width: '100%',
        },
      },
      colProps: {
        span: 24,
      },
      rules: [
        {
          max: 512,
          message: t('setting.form.addressLen'),
        },
      ],
    },
    {
      field: 'leader',
      component: 'Input',
      label: t('setting.form.contacts'),
      componentProps: {
        style: {
          width: '100%',
        },
      },
      colProps: {
        span: 24,
      },
      rules: [
        {
          max: 128,
          message: t('setting.form.leaderLen'),
        },
      ],
    },
    {
      field: 'phoneLocationCode',
      component: 'Input',
      label: '区号',
      show: false,
    },
    {
      field: 'leaderPhone',
      component: 'Input',
      label: t('setting.form.PN'),
      slot: 'phone',
      componentProps: {
        style: {
          width: '100%',
        },
      },
      colProps: {
        span: 24,
      },
      rules: [
        {
          validator(_, value) {
            return new Promise((resolve, reject) => {
              if (
                (getFieldsValue()['phoneLocationCode'] === '86' && regexpChinaPhone(value)) ||
                (getFieldsValue()['phoneLocationCode'] === '974' && regexpQatarPhone(value))
              ) {
                resolve();
              } else if (!value.length) {
                resolve();
              } else {
                reject(t('setting.form.PNError'));
              }
            });
          },
          trigger: 'blur',
        },
      ],
    },
  ];

  const [register, { clearValidate, setFieldsValue, getFieldsValue, validateFields }] = useForm({
    labelWidth: 200,
    schemas,
    submitButtonOptions: {
      text: t('setting.form.submit'),
    },
    submitFunc: handleSubmit,
    actionColOptions: {
      span: 24,
    },
    showResetButton: false,
  });

  const handleChange = (info: UploadChangeParam) => {
    if (info.file.status === 'uploading') {
      loading.value = true;
      return;
    }
    if (info.file.status === 'done') {
      setFieldsValue({ logo: info.file.response.data });
    }
    if (info.file.status === 'removed') {
      loading.value = false;
      fileList.value = [];
      setFieldsValue({ logo: '' });
      return;
    }
    if (info.file.status === 'error') {
      loading.value = false;
      createMessage.error('upload error');
    }
    clearValidate();
  };
  // 图片上传缩略图
  const setFileList = (url: string) => {
    fileList.value[0] = {
      uid: '-1',
      name: t('setting.form.thumbnail'),
      status: 'done',
      path: url,
      url: globalLocation + url,
    };
  };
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

  onMountedOrActivated(async () => {
    await nextTick();
    await initSystemSettingInfo();
  });
  // 图片文件格式转化
  function getBase64(file: File) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }
  const beforeUpload: UploadProps['beforeUpload'] = (file) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isJpgOrPng) {
      createMessage.error(t('setting.form.typeError'));
    }
    const isLt5M = file.size / 1024 / 1024 <= 3;
    if (!isLt5M) {
      createMessage.error(t('setting.form.logoError'));
    }
    return isJpgOrPng && isLt5M;
  };

  async function handleSubmit() {
    try {
      btnloading.value = true;
      await validateFields();
      const requestBody = { ...getFieldsValue() };
      requestBody.deptId = deptId.value;
      // requestBody.sysCorpLogo = fileList.value[0].path;
      // requestBody.sysPasswdPolicy = requestBody.sysPasswdPolicy.join(',');
      // delete requestBody.logo;
      await changeSystemSetting({ ...requestBody });
      createMessage.success(t('message.exceptions.exception_2'));
    } catch (e) {
      console.log(e);
    } finally {
      btnloading.value = false;
    }
  }
  const phoneModule = ref<VNodeRef>('');
  async function initSystemSettingInfo() {
    await systemSettingStore.querySysSettingInfo();
    const { logo, leaderPhone, phoneLocationCode, ...info } = sysSettingInfo.value;
    console.log(sysSettingInfo.value);
    phone.value = leaderPhone;
    phoneCodes.value = phoneLocationCode;
    phoneModule?.value?.handleSetCountryAndPhone(phoneCodes, phone.value);
    setFieldsValue({ ...info, leaderPhone, phoneLocationCode, logo });
    if (logo?.length) {
      setFileList(logo as string);
    }
    clearValidate();
  }

  return {
    fileList,
    loading,
    uploadUrl,
    sysSettingInfo,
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
    phoneModule,
    t,
    beforeUpload,
  };
};
