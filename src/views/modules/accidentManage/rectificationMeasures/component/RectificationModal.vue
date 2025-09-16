<template>
  <BasicModal
    v-bind="$attrs"
    destroyOnClose:true
    @register="registerModal"
    :title="modalTitle"
    width="500px"
    :closable="true"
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
  import { useRectificationModal } from '../hooks/useRectificationModal';

  const emit = defineEmits(['load-data', 'load-drawer', 'close-modal']);
  // 保存
  function loadList() {
    handleClose();
    emit('load-drawer');
    emit('load-data');
  }
  const { components, modalTitle, params, registerModal, handleClose } = useRectificationModal();
</script>
<style scoped></style>
