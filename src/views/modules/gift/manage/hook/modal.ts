import { useForm } from '/@/components/Form/index';
import { BasicColumn, FormSchema } from '/@/components/Table';
import { useGlobSetting } from '/@/hooks/setting';
import { useMessage } from '/@/hooks/web/useMessage';
import type { UploadFile, UploadProps, UploadChangeParam } from 'ant-design-vue';
import { useUserStore } from '/@/store/modules/user';
import { addGift } from '../services';
import { ref, nextTick, unref } from 'vue';
import { selectGiftOne, updateGift } from '../services';
import { getOrg } from '../../../hiddenDanger/services';
import { filterOption } from 'ant-design-vue/lib/vc-mentions/src/util';

const schemasModal: FormSchema[] = [
  {
    field: 'buId',
    label: '事业部/产品线',
    component: 'ApiSelect',
    rules: [{ required: true, trigger: 'blur', type: 'number' }],
    colProps: {
      span: 24,
    },
    componentProps: ({ formActionType }) => {
      return {
        api: async () => {
          const res = await getOrg({
            orgType: 1,
          });
          const option = res?.map((item) => {
            return {
              label: item.orgName,
              value: item.id,
            };
          });
          return Promise.resolve(option);
        },
        onChange: async (buId) => {
          let baseList = await getOrg({
            orgType: 2,
            orgId: buId
          })
          formActionType.setFieldsValue({ baseId: '' })
          formActionType.updateSchema({
            field: 'baseId',
            componentProps: () => {
              return {
                options: baseList.map(item => ({
                  label: item.orgName,
                  value: item.id
                })),
              }
            }
          })
        },
        resultField: 'data',
        immediate: true,
      };
    },
  },
  {
    field: 'baseId',
    label: '所属基地',
    component: 'Select',
    rules: [{ required: true, trigger: 'blur', type: 'number', }],
    colProps: {
      span: 24,
    },
    componentProps: () => {
      return {
        options: [],
      };
    },
  },
  {
    field: 'name',
    label: '名称',
    component: 'Input',
    required: true,
    componentProps: {
      placeholder: '请输入礼品名称',
    },
    // dynamicDisabled: ({ values }) => {
    //   return !!values.field7;
    // },
  },
  {
    field: 'scorePrice',
    label: '积分数额',
    component: 'InputNumber',
    required: true,
    componentProps: {
      style: {
        width: '100%',
      },
      placeholder: '请输入兑换所需积分数额',
      min: 0,
      max: 99999999,
      precision: 0,
    },
    defaultValue: 0,
  },
  {
    field: 'introduction',
    label: '简介',
    component: 'Input',
    required: true,
    componentProps: {
      placeholder: '请输入礼品简介',
    },
  },
  {
    field: 'description',
    label: '描述',
    required: true,
    component: 'InputTextArea',
    componentProps: {
      placeholder: '请输入礼品描述',
    },
  },
  {
    field: 'coverImgId',
    label: '',
    component: 'InputTextArea',
    slot: 'image',
    show: false,
  },
  {
    field: 'imgIds',
    label: '添加图片',
    component: 'InputTextArea',
    slot: 'image',
    componentProps: {
      placeholder: '请上传图片',
    },
  },
];


export const useInformationModal = (emit, isUpdate) => {
  const { uploadUrl, globalLocation } = useGlobSetting();
  const { createMessage } = useMessage();
  const userStore = useUserStore();
  const imgIds = ref<Array<string>>([]);
  const id = ref<number>();
  const pushType = ref<boolean>(true);
  const header = ref<Record<string, any>>({
    authorization: userStore.getToken,
  });
  const fileList = ref<Array<UploadFile>>([]); //文件列表
  const previewVisible = ref<boolean>(false);
  const previewImage = ref<string>('');
  const previewTitle = ref<string>('');
  const [register, { validateFields, setFieldsValue, resetFields }] = useForm({
    labelWidth: 120,
    schemas: schemasModal,
    disabled: isUpdate,
    showActionButtonGroup: false,
    baseColProps: {
      span: 24,
    },
  });
  const handleChange = (info: UploadChangeParam) => {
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
      imgIds.value.push(info.file.response.data);
      return;
    }
    if (info.file.status === 'removed') {
      let index = ref<number>();
      try {
        index.value = imgIds.value.indexOf(info.file.response.data);
      } catch {
        index.value = imgIds.value.indexOf(info.file.uid);
      }
      if (unref(index) !== -1) {
        imgIds.value.splice(unref(index) as number, 1);
      }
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
  const handleCancel = () => {
    previewVisible.value = false;
    previewTitle.value = '';
  };
  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = (await getBase64(file.originFileObj)) as string;
    }
    previewImage.value = file.url || file.preview;
    previewVisible.value = true;
    previewTitle.value = file.name || file.url.substring(file.url.lastIndexOf('/') + 1);
  };
  function getBase64(file: File) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }
  // 发布
  const handleSubmit = async () => {
    const params = await validateFields();
    if (imgIds.value.length < 1) {
      // createMessage.error('请上传图片');
      // return;
    } else {
      params.coverImgId = imgIds.value[0];
      // if (imgIds.value.length == 1) {
      //   params.imgIds = [];
      // } else {
      params.imgIds = imgIds.value;
      // }
    }

    if (pushType.value) {
      await addGift(params);
    } else {
      params.id = id.value;
      await updateGift(params);
    }
    createMessage.success('操作成功');
    imgIds.value = [];
    fileList.value = [];
    await resetFields();
    emit('closeModal');
    emit('allPublishData');
  };

  const getGiftOneData = async (ids: number) => {
    id.value = ids;
    let { coverImgId, imgUrls, ...obj } = await selectGiftOne(ids);
    setFieldsValue({ ...obj });
    if (!Array.isArray(imgUrls)) {
      imgUrls = [];
    }
    imgUrls.splice(0, 0, coverImgId);
    imgIds.value = imgUrls;
    imgUrls.map((item) => {
      setFileList(item);
    });
  };

  const resetFieldFrom = (type: boolean) => {
    pushType.value = type;
    if (type) {
      imgIds.value = [];
      fileList.value = [];
    }
    resetFields();
  };

  const setFileList = (url: string) => {
    if (url) {
      fileList.value.push({
        uid: url,
        name: '缩略图',
        status: 'done',
        url: globalLocation + url,
      });
    }
  };

  const cancel = async () => {
    imgIds.value = [];
    fileList.value = [];
    await nextTick();
    setFieldsValue({});
  };

  return {
    fileList,
    previewVisible,
    previewImage,
    previewTitle,
    uploadUrl,
    header,
    handleSubmit,
    register,
    handlePreview,
    handleCancel,
    beforeUpload,
    handleChange,
    setFieldsValue,
    getGiftOneData,
    resetFieldFrom,
    cancel,
  };
};
