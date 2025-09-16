<template>
    <div class="w-full h-full flex">
      <leftTree class="w-1/4 xl:w-1/3" @openModal="openModal" @openAssignModal="openAssignModal" @openOrginationModal="openOrginationModal" />
      <rightInput />
      <orgModal @register="registerModal" @closeModal="closeModal" :destroyOnClose="true" />
      <orinationMadal @register="registerOrginationModal" @closeModal="closeOrginationModal" :destroyOnClose="true" />
      <assignModal @register="registerAssignModal" @closeModal="closeAssignModal" :destroyOnClose="true" />
  </div>
</template>
<script setup>
  import { PageWrapper } from '/@/components/Page';
  import leftTree from './leftTree.vue';
  import rightInput from './organizationInput.vue';
  import orgModal from './orgModal.vue';
  import orinationMadal from './components/addOrginationModal.vue'
  import assignModal from './components/assignModal.vue'
  import { useModal } from '/@/components/Modal';
  const [registerModal, { openModal, closeModal }] = useModal();
  const [registerOrginationModal, { openModal:openOrginationModal, closeModal:closeOrginationModal }] = useModal();
  const [registerAssignModal, { openModal:openAssignModal, closeModal:closeAssignModal }] = useModal();
  // console.log(registerModal)
</script>
<style scoped lang="less">
:deep(.vben-layout-content){
  height: 100% !important;
}
</style>
