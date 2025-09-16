<template>
  <BasicModal
    v-bind="$attrs"
    destroyOnClose
    @register="registerModal"
    title="导入"
    @ok="handleSubmit"
    @cancel="close"
  >
    <div class="border border-dark-500 h-50 m-4 text-center">
      <div class="mt-5 mb-3">请选择导入的Excel文件</div>
      <a-button type="link" :loading="loading" @click="downLoad">下载现有组织结构文件</a-button>
      <div class="show w-75 h-0.5px bg-dark-500 m-auto relative mt-13">
        <span
          v-if="fileList[0]"
          class="absolute -top-27px left-10px overflow-ellipsis overflow-hidden w-250px whitespace-nowrap"
        >
          {{ fileList[0].name }}</span
        >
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
  </BasicModal>
</template>

<script setup lang="ts">
  import { downloadByData } from '/@/utils/file/download';
  import { useMessage } from '/@/hooks/web/useMessage';
  import type { UploadFile } from 'ant-design-vue';
  import { ref } from 'vue';
  import dayjs from 'dayjs';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { exportOrgUser, importOrgUser } from '/@/api/modules/setUp/organization';
  import { useSelectStore } from './store';
  const selectStore = useSelectStore();
  const [registerModal, { closeModal }] = useModalInner();
  const { createMessage } = useMessage();
  const loading = ref(false);
  // const emit = defineEmits(['success-and-close']);
  const fileList = ref<Array<UploadFile>>([]);

  // 下载模板
  async function downLoad() {
    try {
      loading.value = true;
      const res = await exportOrgUser();
      const blob = res.data;
      downloadByData(
        blob,
        `导入组织相关负责人信息${dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')}.xlsx`,
      );
      loading.value = false;
      createMessage.success('上传成功');
    } catch {
      loading.value = false;
    }
  }

  //
  const handleUploadBefore = (file) => {
    fileList.value = [...fileList.value, file];
    return false;
  };

  // 上传提交文件
  function uploadFile() {
    if (!fileList.value.length) {
      createMessage.error('请选择导入文件');
      return;
    }
    const formData = new FormData();
    fileList.value?.forEach((file: any) => {
      formData.append('file', file.originFileObj);
    });
    importOrgUser(formData).then(() => {
      createMessage.success('上传成功');
      selectStore.getTree();
      closeModal();
    });
    // emit('success-and-close', 222);
  }
  function close() {
    closeModal();
    fileList.value = [];
  }
  async function handleSubmit() {
    await uploadFile();
    fileList.value = [];
  }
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
