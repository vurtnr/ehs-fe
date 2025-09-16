<template>
  <div>
    <a-upload
      v-model:file-list="fileList"
      name="file"
      :multiple="true"
      :headers="header"
      :before-upload="beforeUploadPic"
      @change="handleChange"
      accept=".jpg,.jpeg,.png,.doc,.docx,.pdf,.xls,.xlsx,.mp4"
    >
      <Button>
        <UploadOutlined />
        上传文件
      </Button>
    </a-upload>
    <div class="text-[12px] mt-2 text-[#666]">
      <div> 支持扩展名：.jpg .png .doc .docx .pdf .xls .xlsx .mp4</div>
      <div class="mt-1">单个文件不能超过100M</div>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { useUpload } from '../hooks/useUpload';
  import { Button } from 'ant-design-vue';
  import { UploadOutlined } from '@ant-design/icons-vue';
  const emit = defineEmits(['set-file-value']);
  const { header, handleChange, fileList, beforeUploadPic } = useUpload(emit);
</script>
<style scoped lang="less">
  :deep(.ant-upload-list) {
    width: 350px;
  }
</style>
