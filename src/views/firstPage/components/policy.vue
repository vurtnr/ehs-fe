<template>
  <Card :title="title" :loading="loading">
    <ul id="policy" class="grid grid-rows-5 w-full">
      <li
        class="row-span-1 grid-cols-12 grid mt-2 leading-6"
        v-for="(item, index) of infoPagingList"
        :key="index"
      >
        <div class="col-span-1">
          <div
            class="w-6 h-6 rounded-full text-center mt-1"
            style="color: white; background-color: #37a2da"
            >{{ index + 1 }}</div
          >
        </div>
        <Tooltip>
          <template #title>{{ item.infoTitle }}</template>
          <div class="col-span-8 text-base leading-6 text-ellipsis">{{ item.infoTitle }}</div>
        </Tooltip>

        <div class="col-span-3 text-gray-500">
          {{ item.publishTime }}
        </div>
      </li>
    </ul>
  </Card>
</template>
<script lang="ts" setup>
  import { Card } from 'ant-design-vue';
  import { propTypes } from '/@/utils/propTypes';
  import { getHomeInfos, GetHomeInfosData } from '../../modules/information/service';
  import { onMountedOrActivated } from '/@/hooks/core/onMountedOrActivated';
  import { Tooltip } from 'ant-design-vue';

  import { ref } from 'vue';
  const infoPagingList = ref<Array<GetHomeInfosData>>();
  const timer = ref();
  defineProps({
    title: propTypes.string.def(''),
    loading: Boolean,
  });
  onMountedOrActivated(async () => {
    polling();
  });
  async function polling() {
    clearTimeout(timer.value);
    try {
      infoPagingList.value = await getHomeInfos();
      timer.value = setTimeout(() => polling(), 10 * 60 * 1000);
    } catch (e) {
      timer.value = setTimeout(() => polling(), 60 * 1000);
    }
  }
</script>
<style lang="less" scoped>
  .text-ellipsis {
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-line-clamp: 2;
    display: -webkit-box;
    -webkit-box-orient: vertical;
  }
</style>
