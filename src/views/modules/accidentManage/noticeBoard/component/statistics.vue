<template>
  <div class="w-3/10 bg-white p-5 mb-5 list h-full">
    <div
      class="w-[calc(50%-10px)] float-left border p-5 cardes h-[calc(50%-10px)]"
      v-for="(item, k) in data"
      :key="k"
    >
      <p class="font-semibold text-base h-1/2 m-1">{{ item?.name }}</p>
      <p class="font-bold text-2xl h-1/2 m-1">{{ item?.num }}</p>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { Items } from '../data';
  defineProps({
    data: {
      type: Array<Items>,
      default: [],
    },
  });
</script>
<style lang="less" scope>
  .cardes {
    margin-bottom: 20px;
  }
  .list .cardes:nth-child(odd) {
    margin-right: 20px;
  }
</style>
