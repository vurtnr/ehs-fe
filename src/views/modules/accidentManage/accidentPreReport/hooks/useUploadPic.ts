import { ref, watch } from 'vue';
import { useUserStore } from '/@/store/modules/user';
import { useMessage } from '/@/hooks/web/useMessage';
import { uploadImage } from '../services/index';
export function useUpload(emit, props) {
  const loading = ref<boolean>(false);
  const { createMessage } = useMessage();
  const apiBase = ref(import.meta.env.VITE_GLOB_LOCATION);
  //上传相关
  const fileList = ref<any>([]);
  const useStore = useUserStore();
  const fileUrl = ref<any>([]);
  const header = ref<Record<string, any>>({
    authorization: useStore.getToken,
  });
  watch(
    () => props,
    (val) => {
      // 图片反显
      if (val.imgIds.length > 0) {
        const fileListArr = val.imgIds.map((item) => {
          return {
            url: apiBase.value + item,
            uid: item,
          };
        });
        const fileUrlArr = val.imgIds.map((item) => {
          return {
            url: item,
            uid: item,
          };
        });
        fileUrl.value = fileUrlArr;
        fileList.value = fileListArr;
        emit('set-pic-value', fileUrl);
      }
    },
    { deep: true, immediate: true },
  );
  const handleChange = async (info: any) => {
    if (info.file.size) {
      const isLt = info.file.size / 1024 / 1024 < 3;
      if (!isLt) {
        createMessage.error(`单个图片大小不得超过3M`);
        fileList.value = fileList.value.filter((item) => {
          return item.uid !== info.file.uid;
        });
        return false;
      }
    }
    if (info.file.status === 'removed') {
      fileList.value = fileList.value.filter((item) => {
        return item.uid !== info.file.uid;
      });
      fileUrl.value = fileUrl.value.filter((item) => {
        return item.uid !== info.file.uid;
      });
      emit('set-pic-value', fileUrl);
    } else {
      const formData = new FormData();
      formData.append('image', info.file);
      const res = await uploadImage(formData);
      fileUrl.value.push({ url: res, uid: info.file.uid });
      emit('set-pic-value', fileUrl);
    }
  };
  //图片上传
  const beforeUploadPic = async () => {
    return false; //阻止上传
  };
  return {
    loading,
    header,
    handleChange,
    fileList,
    beforeUploadPic,
  };
}
