<script setup lang="ts">
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
  // import { useCreateReport } from '../hooks/useCreateReport';
  const [register, { closeModal }] = useModalInner();
  const emits = defineEmits(['closeDrawer']);
  // const { resetFields, clearValidate } = useCreateReport();
  function closeAllWindow() {
    closeModal();
    // resetFields();
    // clearValidate();
    emits('closeDrawer');
  }
</script>

<template>
  <BasicModal
    v-bind="$attrs"
    destroyOnClose
    title="关闭提示"
    :min-height="100"
    @register="register"
    :canFullscreen="false"
    @close="closeAllWindow"
    @ok="closeAllWindow"
  >
    <div class="w-full h-full flex items-center justify-center text-red-500">
      <div class="pt-10">
        <ExclamationCircleOutlined />
        <span class="font-semibold px-4">您的数据尚未保存，是否确定离开？</span>
      </div>
    </div>
  </BasicModal>
</template>

<style scoped lang="less"></style>
