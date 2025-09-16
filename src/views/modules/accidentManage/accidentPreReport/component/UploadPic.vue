<template>
  <div>
    <a-upload
      v-model:file-list="fileList"
      name="image"
      list-type="picture-card"
      :headers="header"
      @change="handleChange"
      :before-upload="beforeUploadPic"
      accept="image/png, image/jpeg"
    >
      <div v-if="fileList?.length <= 4">
        <loading-outlined v-if="loading" />
        <PlusOutlined v-else />
        <div style="margin-top: 8px">上传 <br /> </div>
      </div>
    </a-upload>
    <div class="text-[12px] text-[#666]"
      >图片上传格式仅支持JPEG/JPG/PNG，大小不超过3M，最多5张；</div
    >
  </div>
</template>
<script setup lang="ts">
  import { useUpload } from '../hooks/useUploadPic';
  import { PlusOutlined } from '@ant-design/icons-vue';
  const emit = defineEmits(['set-pic-value']);
  const props = defineProps({
    imgIds: Array,
  });
  const { loading, header, handleChange, fileList, beforeUploadPic } = useUpload(emit, props);
</script>
<style scoped lang="less">
  :deep(.ant-upload-list-picture-card .ant-upload-list-item-actions .anticon-eye) {
    display: none;
  }
</style>
