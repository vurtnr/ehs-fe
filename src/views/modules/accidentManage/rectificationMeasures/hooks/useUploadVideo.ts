import { ref } from 'vue';
import { useUserStore } from '/@/store/modules/user';
import { useMessage } from '/@/hooks/web/useMessage';
import { uploadVideo } from '../services/index';
export function useUploadVideo(emit) {
  const loading = ref<boolean>(false);
  const { createMessage } = useMessage();

  //上传相关
  const fileList = ref<any>([]);
  const fileVideoPath = ref('');

  const useStore = useUserStore();

  const header = ref<Record<string, any>>({
    authorization: useStore.getToken,
  });

  const handleChange = async (info: any) => {
    const isLt = info.file.size / 1024 / 1024 < 100;
    if (!isLt) {
      createMessage.error(`单个视频的大小不得超过100M`);
      fileList.value = [];
      return false;
    }
    console.log('info', info);
    const name = info.file.name;
    if (info.file.status === 'removed') {
      fileList.value = [];
      fileVideoPath.value = '';
      emit('set-video-value', fileVideoPath.value);
    } else {
      const formData = new FormData();
      formData.append('file', info.file);
      const res = await uploadVideo(formData, name);
      fileVideoPath.value = res;
      emit('set-video-value', fileVideoPath.value);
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
