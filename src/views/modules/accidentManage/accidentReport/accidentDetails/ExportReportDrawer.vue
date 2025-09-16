<template>
  <div ref="drawer">
    <BasicDrawer
      @register="register"
      :title="params.title"
      :isDetail="true"
      width="540px"
      v-bind="$attrs"
      :closable="false"
    >
      <div> <ExportReportContent @close-drawer="closeDrawer" :data="params" /></div>
    </BasicDrawer>
  </div>
</template>
<script setup lang="ts">
  import ExportReportContent from './ExportReportContent.vue';
  import { useExportReportDrawer } from '../hooks/useExportReportDrawer';
  const { register, BasicDrawer, params } = useExportReportDrawer();
  const emit = defineEmits(['close-drawer']);
  const closeDrawer = () => {
    emit('close-drawer');
  };
</script>
