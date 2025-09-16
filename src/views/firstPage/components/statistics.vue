<template>
  <div class="md:flex w-full">
    <template v-for="(item, index) in growCardList" :key="item.title">
      <Card
        size="small"
        :loading="loading"
        :title="item.name"
        class="md:w-1/6 w-full !md:mt-0"
        :class="{ '!md:mr-4': index + 1 < 6, '!mt-4': index > 0 }"
        style="text-align: center"
      >
        <div class="py-4 px-4 flex justify-center">
          <CountTo :startVal="1" :endVal="Number(item.value)" class="text-4xl font-600" />
        </div>
      </Card>
    </template>
  </div>
</template>
<script lang="ts" setup>
  import { CountTo } from '/@/components/CountTo/index';
  import { Card } from 'ant-design-vue';
  import { ref, nextTick } from 'vue';
  import { getReportCount, GetReportCountData, List } from '../services/index';

  const growCardList = ref<Array<List>>([]);
  const reportCountData = ref<GetReportCountData>();
  defineProps({
    loading: {
      type: Boolean,
    },
  });
  const reportCount = async (id) => {
    reportCountData.value = await getReportCount(id);
    await nextTick();
    growCardList.value = [];
    growCardList.value.push({ value: reportCountData.value.todayReport, name: '当日上报' });
    growCardList.value.push({ value: reportCountData.value.monthReport, name: '当月上报' });
    growCardList.value.push({ value: reportCountData.value.yearReport, name: '当年上报' });
    growCardList.value.push({ value: reportCountData.value.yearComplete, name: '当年解决' });
    growCardList.value.push({ value: reportCountData.value.completeReport, name: '已解决' });
    growCardList.value.push({ value: reportCountData.value.unfinishedReport, name: '未解决' });   
  };
  defineExpose({
    reportCount,
  });
</script>
<style>
  .ant-card-head-title {
    font-size: 18px;
    font-weight: 600;
  }
</style>
