<template>
  <div class="w-full h-full rounded-lg border-2 shadow-inner shadow-lg" ref="nodeWrap"></div>
</template>

<script setup lang="ts">
  import { propTypes } from '/@/utils/propTypes';
  import { useDevice } from '../hook/useDevice';

  const props = defineProps({
    isNcu: propTypes.bool.def(true),
    status: propTypes.number.def(0), // 是否需要展示tooltip 0：不展示 1: 展示
    isDetail: propTypes.number.def(1), // 是否需要展示更多详情tooltip 0：场站详情 1：场站管理
  });

  const { nodeWrap, initGraphData, destoryGraph } = useDevice(
    props.isNcu,
    props.status,
    props.isDetail,
  );

  defineExpose({
    initGraphData,
    destoryGraph,
  });
</script>
<style scoped></style>
