<template>
  <BasicModal
    v-bind="$attrs"
    destroyOnClose:true
    @register="registerModal"
    :title="modalTitle"
    :closable="true"
    :footer="false"
    :keyboard="false"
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
  import { useAccidentReportModal } from '../hooks/useAccidentReportModal';

  const emit = defineEmits(['load-data']);

  // 保存
  function loadList() {
    handleClose();
    emit('load-data');
  }
  const { components, modalTitle, params, registerModal, handleClose } = useAccidentReportModal();
</script>
