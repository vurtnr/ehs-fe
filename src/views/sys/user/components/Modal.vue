<template>
  <BasicModal
    v-bind="$attrs"
    :destroyOnClose="true"
    @register="registerModal"
    :title="title"
    :width="modalWidth"
    :okText="okText"
    :canFullscreen="false"
    @cancel="handleCancel"
    @ok="handleSubmit"
  >
    <Component
      :is="component"
      :isUpdate="isUpdate"
      :id="id"
      ref="child"
      @success-and-close="closePop"
    />
  </BasicModal>
</template>

<script setup lang="ts">
  import { ref, computed, defineEmits } from 'vue';
  import type { Component } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { t, Imodal } from '../data';
  const child = ref();
  const title = ref<string>('');
  const okText = ref<string>('');
  const id = ref<string>('');
  const isUpdate = ref<boolean | undefined>(false);
  const component = ref<Component>();
  const width = ref<number | undefined>();
  const modalWidth = computed(() => (width.value ? width.value : 800));
  const emit = defineEmits(['load-data']);

  const [registerModal, { closeModal }] = useModalInner(async (data: Imodal) => {
    console.log(data);
    title.value = data.title;
    okText.value = data.okText;
    id.value = data.id;
    isUpdate.value = data.isUpdate;
    component.value = data.component;
    width.value = data.width;
  });

  function closePop() {
    closeModal();
    emit('load-data'); //刷新表格
  }

  async function handleSubmit() {
    console.log(okText.value);
    if (okText.value === t('user.modalForm.upload')) {
      await child.value.uploadFile();
    } else {
      await child.value.submit();
    }
  }
  const handleCancel = () => {
    id.value = '';
    isUpdate.value = false;
  }
</script>
<style scoped></style>
