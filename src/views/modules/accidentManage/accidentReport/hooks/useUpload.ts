import { ref } from 'vue';
import { useUserStore } from '/@/store/modules/user';
import { useReportStore } from '../../store/index';
import { useMessage } from '/@/hooks/web/useMessage';
export function useUpload() {
  const { createMessage } = useMessage();
  const useReport = useReportStore();

  //上传相关
  const fileList = ref<any>([]);
  const fileArrary = ref<any>([]);
  const useStore = useUserStore();

  const header = ref<Record<string, any>>({
    authorization: useStore.getToken,
  });

  const handleChange = async (info: { file: { size: number; uid: any; status: string } }) => {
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
      fileArrary.value = fileArrary.value.filter((item) => {
        return item.uid !== info.file.uid;
      });
      useReport.setFileList(fileArrary.value);
      console.log('fileArrary删除', fileArrary.value);
    } else {
      fileArrary.value.push(info.file);
      useReport.setFileList(fileArrary.value);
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
