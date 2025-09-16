import { ref } from 'vue';
import { useUserStore } from '/@/store/modules/user';
import { useMessage } from '/@/hooks/web/useMessage';
import { uploadAttachment } from '../services/index';
export function useUpload(emit) {
  const { createMessage } = useMessage();

  //上传相关
  const fileList = ref<any>([]);
  const useStore = useUserStore();
  const fileUrl = ref<any>([]);

  const header = ref<Record<string, any>>({
    authorization: useStore.getToken,
  });

  const handleChange = async (info) => {
    console.log('info', info);
    const isLt = info.file.size / 1024 / 1024 < 100;
    if (!isLt) {
      createMessage.error('单个文件不得超过100M!');
      fileList.value = fileList.value.filter((item) => {
        return item.uid !== info.file.uid;
      });
      return false;
    }

    if (info.file.status === 'removed') {
      fileList.value = fileList.value.filter((item) => {
        return item.uid !== info.file.uid;
      });
      fileUrl.value = fileUrl.value.filter((item) => {
        return item.uid !== info.file.uid;
      });
      emit('set-file-value', fileUrl.value);
    } else {
      const formData = new FormData();
      formData.append('file', info.file);
      const res = await uploadAttachment(formData);
      fileUrl.value.push({ url: res, uid: info.file.uid, title: info.file.name });
      emit('set-file-value', fileUrl.value);
    }
  };

  //图片上传
  const beforeUploadPic = async () => {
    return false; //阻止上传
  };

  return {
    header,
    handleChange,
    fileList,
    beforeUploadPic,
  };
}
