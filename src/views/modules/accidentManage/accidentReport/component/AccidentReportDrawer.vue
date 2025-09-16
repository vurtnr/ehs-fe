<template>
  <div ref="drawer">
    <BasicDrawer
      @register="register"
      :title="'日志'"
      :isDetail="true"
      width="500px"
      v-bind="$attrs"
      :closable="false"
    >
      <div>
        <LogInfo :data="dataInfo" @close-drawer="closeDrawer" :name="name" :accNo="accNo" /> </div
    ></BasicDrawer>
  </div>
</template>
<script setup lang="ts">
  import { useAccidentReportDrawer } from '../hooks/useAccidentReportDrawer';
  import LogInfo from './LogInfo.vue';
  const { register, BasicDrawer, dataInfo, name, accNo } = useAccidentReportDrawer();
  const emit = defineEmits(['close-drawer']);
  const closeDrawer = () => {
    emit('close-drawer');
  };
</script>
