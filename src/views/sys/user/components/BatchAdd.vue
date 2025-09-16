<template>
  <div class="border border-dark-500 h-50 m-4 text-center">
    <div class="mt-5 mb-3">{{ t('user.modalForm.selectFile') }}</div>
    <a-button type="link" :loading="loading" @click="downLoad">{{
      t('user.modalForm.downloadTemplate')
    }}</a-button>
    <div class="show w-75 h-0.5px bg-dark-500 m-auto relative mt-13">
      <span v-if="fileList[0]" class="absolute -top-27px left-10px"> {{ fileList[0].name }}</span>
      <a-upload
        v-model:file-list="fileList"
        name="file"
        :beforeUpload="handleUploadBefore"
        :max-count="1"
        accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
      >
        <span class="text-blue-500 absolute -top-33px leading-5 text-3xl right-0 cursor-pointer"
          >...</span
        >
      </a-upload>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { templateDownload } from '../service';
  import { downloadByData } from '/@/utils/file/download';
  import { useUserManger } from '../hook';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { addSysUserBatch } from '../service';
  import { t } from '../data';
  import { ref } from 'vue';
  import dayjs from 'dayjs';

  const { createMessage } = useMessage();
  const loading = ref(false);
  const emit = defineEmits(['success-and-close']);

  // 下载模板
  async function downLoad() {
    loading.value = true;
    const res = await templateDownload();
    const blob = res.data;
    downloadByData(
      blob,
      `${t('user.modalForm.batchAddUserFileName')}${dayjs(new Date()).format(
        'YYYY-MM-DD HH:mm:ss',
      )}.xlsx`,
    );
    loading.value = false;
  }

  //
  const handleUploadBefore = (file) => {
    fileList.value = [...fileList.value, file];
    return false;
  };

  // 上传提交文件
  function uploadFile() {
    console.log(111);
    if (!fileList.value.length) {
      createMessage.error(t('user.modalForm.selectFile'));
      return;
    }
    console.log(222);
    const formData = new FormData();
    fileList.value?.forEach((file: any) => {
      formData.append('file', file.originFileObj);
    });
    console.log(333);
    addSysUserBatch(formData).then(() => {
      createMessage.success(t('user.modalForm.uploadSuccessful'));
      emit('success-and-close');
    });
  }
  const { fileList } = useUserManger();
  defineExpose({
    uploadFile,
  });
</script>
<style scoped lang="less">
  .show {
    :deep(.ant-upload-list) {
      display: none;
    }
  }
</style>
