import { ref } from 'vue';
import type { UploadChangeParam } from 'ant-design-vue';
import { stationSchemas } from '../data';
import { useForm } from '/@/components/Form/index';
import { useUserStore } from '/@/store/modules/user';
import { useGlobSetting } from '/@/hooks/setting';
import { useMessage } from '/@/hooks/web/useMessage'; //提示
import { useI18n } from '/@/hooks/web/useI18n';
export const { t } = useI18n();
export const useEditStation = () => {
  const pca = ref();
  const longitude = ref<string>('°E');
  const latitude = ref<string>('°N');
  const fileList = ref<any>([]);
  const loading = ref<boolean>(false);
  const useStore = useUserStore();
  const { globalLocation, uploadUrl } = useGlobSetting();
  const { createMessage } = useMessage(); //提示

  const [register, { setFieldsValue, getFieldsValue, validate }] = useForm({
    labelWidth: 120,
    schemas: stationSchemas,
    actionColOptions: {
      span: 24,
    },
    showActionButtonGroup: false,
  });

  const previewVisible = ref(false);
  const previewImage = ref('');
  const previewTitle = ref('');
  const header = ref<Record<string, any>>({
    authorization: useStore.getToken,
  });

  const handleChange = (info: UploadChangeParam) => {
    if (info.file.status === 'uploading') {
      loading.value = true;
      return;
    }
    if (info.file.status === 'done') {
      setFileList(info.file.response.data as string);
      setFieldsValue({ image: info.file.response.data, picPath: info.file.response.data });
    }
    if (info.file.status === 'removed') {
      loading.value = false;
      fileList.value = [];
      return;
    }
  };

  const setFileList = (url: string) => {
    fileList.value[0] = {
      uid: '-1',
      name: 'image',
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

  const handleRemove = () => {
    setFieldsValue({ image: '', picPath: '' });
    previewImage.value = '';
  };

  //图片上传
  const beforeUploadPic = async (file: File) => {
    const isLt = file.size / 1024 / 1024 < 5;
    if (!isLt) {
      createMessage.error(`${t('station.stationTooltip.picthTooltip')}`);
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

  return {
    uploadUrl,
    register,
    header,
    handleChange,
    handlePreview,
    handleRemove,
    handleCancel,
    fileList,
    loading,
    previewVisible,
    previewTitle,
    previewImage,
    getFieldsValue,
    setFieldsValue,
    pca,
    longitude,
    latitude,
    validate,
    beforeUploadPic,
    setFileList,
  };
};
