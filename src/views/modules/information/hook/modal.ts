import { useForm } from '/@/components/Form/index';
import { schemasModal } from '../data';
import { useGlobSetting } from '/@/hooks/setting';
import { useMessage } from '/@/hooks/web/useMessage';
import type { UploadFile, UploadProps } from 'ant-design-vue';
import { useUserStore } from '/@/store/modules/user';
import { addInfo, selectInfoOne, updateInfo } from '../service';
import { ref, nextTick } from 'vue';
/**
 *
 * @param emit defineExpose函数
 * @param content 富文本值
 * @param setInfoContent 编辑-富文本回显函数
 * @returns
 */
export const useInformationModal = (emit, content, setInfoContent) => {
  const { uploadUrl, globalLocation } = useGlobSetting();
  const { createMessage } = useMessage();
  const userStore = useUserStore();
  const id = ref<number>();
  const coverImg = ref<string | undefined>(''); //封面图
  const pca = ref(); //富文本dom
  const header = ref<Record<string, any>>({
    authorization: userStore.getToken,
  });
  const fileList = ref<Array<FileItem>>([]); //文件列表
  const loading = ref<boolean>(false);
  const previewVisible = ref<boolean>(false);
  const previewTitle = ref<string>('');
  const pushType = ref<boolean>(true);
  interface FileItem {
    uid: string;
    name?: string;
    status?: string;
    response?: string;
    percent?: number;
    url?: string;
    preview?: string;
    originFileObj?: any;
  }
  interface FileInfo {
    file: FileItem;
    fileList: FileItem[];
  }
  const [register, { getFieldsValue, validateFields, resetFields, setFieldsValue, clearValidate }] =
    useForm({
      labelWidth: 120,
      schemas: schemasModal,
      showActionButtonGroup: false,
      baseColProps: {
        span: 24,
      },
    });
  //图片上传
  const beforeUploadPic = async (file: File) => {
    const isLt = file.size / 1024 / 1024 < 5;
    if (!isLt) {
      createMessage.error('图片大小不超过3M');
      return;
    }
  };
  const beforeUpload: UploadProps['beforeUpload'] = (file) => {
    const isJpgOrPng =
      file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg';
    if (!isJpgOrPng) {
      createMessage.error('图片上传格式仅支持JPEG/PNG/JPG');
    }
    const isLt3M = file.size / 1024 / 1024 <= 3;
    if (!isLt3M) {
      createMessage.error('图片大小不超过3M');
    }
    return isJpgOrPng && isLt3M;
  };
  function getBase64(file: File) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }
  const handleCancel = () => {
    previewVisible.value = false;
  };
  const handlePreview = async (file: FileItem) => {
    if (!file.url && !file.preview) {
      file.preview = (await getBase64(file.originFileObj)) as string;
    }
    previewVisible.value = true;
  };
  // 发布
  const handleSubmit = async () => {
    const params = await getFieldsValue();
    params.coverImgId = coverImg.value;
    params.infoContent = content._value;
    await setFieldsValue(params);
    await validateFields();
    if (pushType.value) {
      await addInfo(params);
    } else {
      params.id = id.value;
      await updateInfo(params);
    }
    createMessage.success('操作成功');
    await resetFields();
    fileList.value = [];
    emit('closeModal');
    emit('allPublishData');
  };

  const getSelectInfoOneData = async (ids: number) => {
    id.value = ids;
    const { coverImgId, infoContent, ...obj } = await selectInfoOne(ids);
    coverImg.value = coverImgId;
    fileList.value.push({
      uid: coverImgId,
      name: '缩略图',
      status: 'done',
      url: globalLocation + coverImgId,
    });
    setFieldsValue(obj);
    setInfoContent(infoContent);
  };
  //上传change事件
  const handleChange = (info) => {
    loading.value = true;
    if (!info.file.status) {
      fileList.value = fileList.value
        .filter((f: UploadFile) => f.uid !== info.file.uid)
        .map((f: UploadFile) => f);
      return;
    }
    if (info.file.status === 'done') {
      coverImg.value = info.file.response.data;
      loading.value = false;
      clearValidate();
    }
  };
  //移除图片
  const handleRemove = () => {
    coverImg.value = '';
  };

  const cancel = async () => {
    fileList.value = [];
    await nextTick();
    await resetFields();
    setFieldsValue({});
  };

  const resetFieldFrom = (type: boolean) => {
    pushType.value = type;
    if (type) {
      fileList.value = [];
    }
    resetFields();
  };

  return {
    fileList,
    previewVisible,
    previewTitle,
    uploadUrl,
    header,
    loading,
    pca,
    coverImg,
    beforeUploadPic,
    handleRemove,
    handleSubmit,
    register,
    handlePreview,
    handleCancel,
    beforeUpload,
    handleChange,
    close,
    getSelectInfoOneData,
    cancel,
    resetFieldFrom,
  };
};
