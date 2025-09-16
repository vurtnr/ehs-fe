<template>
  <div>
    <BasicForm @register="registerForm">
      <template #upload>
        <Upload @set-file-value="setFileValue" />
      </template>
    </BasicForm>
    <div
      class="absolute bottom-0 py-2 pr-2 left-0 w-full text-right border-top-[1px] border-light-[#f5f5f5]"
    >
      <Space>
        <Button @click="cancel">取消</Button>
        <Button type="primary" @click="handleSubmit">确认</Button>
      </Space>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { BasicForm } from '/@/components/Form/index';
  import { Space, Button } from 'ant-design-vue';
  import Upload from '../../rectificationMeasures/component/Upload.vue';
  import { useUploadFile } from '../hooks/useUploadFile';
  const props = defineProps({
    data: Array,
  });
  const emit = defineEmits(['close-and-load']);
  const { registerForm, handleSubmit, setFileValue, cancel } = useUploadFile(emit, props);
</script>

<style scoped lang="less">
  :deep(.ant-modal-footer) {
    padding: 0;
  }
</style>
