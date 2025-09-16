<template>
  <BasicModal
    v-bind="$attrs"
    destroyOnClose:true
    @register="registerModalPre"
    :title="modalTitle"
    width="550px"
    :closable="false"
    :keyboard="false"
    :footer="false"
    :canFullscreen="false"
    :maskClosable="false"
    :showCancelBtn="false"
    :showOkBtn="false"
  >
    <Component :is="components[params.componentName]" @close-and-load="loadList" :data="params" />
  </BasicModal>
</template>

<script setup lang="ts">
  import { BasicModal } from '/@/components/Modal';
  import { usePreReportModal } from '../hooks/usePreReportModal';

  const emit = defineEmits(['load-data', 'load-drawer', 'close-modal']);
  // 保存
  function loadList() {
    params.value = {
      title: '',
      componentName: '',
      type: '',
    };
    handleClose();
    emit('load-drawer');
    emit('load-data');
  }
  const { components, modalTitle, params, registerModalPre, handleClose } = usePreReportModal();
</script>
<style scoped></style>
