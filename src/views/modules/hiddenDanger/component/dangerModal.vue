<template>
  <BasicModal
    v-bind="$attrs"
    destroyOnClose:true
    @register="registerModal"
    :title="modalTitle"
    width="900px"
    :closable="false"
    :keyboard="false"
    :canFullscreen="false"
    :maskClosable="false"
    :showCancelBtn="false"
    :showOkBtn="false"
    :getContainer="getbody"
  >
    <Component
      :is="components[params.componentName]"
      @close-modal="handleClose"
      @close-and-load="loadList"
      v-bind="params"
      v-if="showTag"
    />
  </BasicModal>
</template>

<script setup lang="ts">
  import { BasicModal } from '/@/components/Modal';
  import { useDangerModal } from '../hooks/useDangerModal';

  const emit = defineEmits(['load-data','loadDrawer']);
  // 保存
  function loadList() {
    handleClose();
    emit('loadDrawer')
    emit('load-data');
  }
  function getbody() {
    return document.body;
  }
  const { components, modalTitle, params, registerModal, handleClose, showTag } = useDangerModal();
</script>
<style scoped></style>
