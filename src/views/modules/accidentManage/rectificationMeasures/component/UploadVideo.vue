<template>
  <div>
    <a-upload
      v-model:file-list="fileList"
      name="file"
      list-type="picture-card"
      :headers="header"
      @change="handleChange"
      :before-upload="beforeUploadPic"
      accept="video/*"
    >
      <div v-if="fileList?.length < 1">
        <loading-outlined v-if="loading" />
        <plus-outlined v-else />
        <div style="margin-top: 8px">上传 <br /> </div>
      </div>
    </a-upload>
    <div class="text-[12px] text-[#666]">视频单个文件不能超过100M</div>
  </div>
</template>
<script setup lang="ts">
  import { useUploadVideo } from '../hooks/useUploadVideo';
  const emit = defineEmits(['set-video-value']);
  const { loading, header, handleChange, fileList, beforeUploadPic } = useUploadVideo(emit);
</script>
<style scoped lang="less">
  :deep(.ant-upload-list-picture-card .ant-upload-list-item-actions .anticon-eye) {
    display: none;
  }
</style>
