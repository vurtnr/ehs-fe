<template>
  <div class="bg-white p-2 w-[calc(50%-20px)] mb-5">
    <Title :title="props.title" class="w-1/2 h-8 inline-block" />
    <div
      v-show="isShow"
      ref="chartLineRef"
      style="width: 100%; height: 30vh; display: inline-block"
    ></div>
    <div
      v-show="!isShow"
      class="bgImg"
      style="width: 100%; height: 30vh; display: inline-block"
    ></div>
  </div>
</template>
<script setup lang="ts">
  import Title from './title.vue';
  import { useNoticeBoard } from '../hooks';
  import { defineProps, watch, ref } from 'vue';
  const { chartLineRef, setLineData } = useNoticeBoard();
  const props = defineProps({
    title: {
      type: String,
      default: '',
    },
    data: {
      type: Array,
      default: [],
    },
  });
  const isShow = ref<boolean>(false);
  watch(
    () => props.data,
    async (newval) => {
      console.log(newval);
      let sum: number = 0;
      newval.map((item) => {
        sum = sum + Number(item!['num'] || 0);
      });
      if (sum == 0 || sum == undefined) {
        isShow.value = false;
      } else {
        isShow.value = true;
        await setLineData(props.data);
      }
    },
    {
      immediate: true,
      deep: true,
    },
  );
</script>
<style lang="less" scoped>
  .bgImg {
    background-image: url('/@/assets/images/notData.png');
    background-repeat: no-repeat;
    background-size: 25%;
    background-position-x: center;
    background-position-y: center;
  }
</style>
