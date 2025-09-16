<template>
  <div >
    <div class="m-5">
      <div class="pt-6 px-5 pb-1 bg-white flex-auto">
        <BasicForm @register="registerForm" :formProps="{ immediate: false }">
          <template #dateTime="{ model }">
            <RangePicker
              v-model:value="model['dateTime']"
              @change="changeTime"
              valueFormat="YYYY-MM-DD"
              :allowClear="false"
            ></RangePicker>
          </template>
          <template #time>
            <div class="float-left w-14 text-center" v-for="(item, k) in dates" :key="k">
              <span
                class="inline-block px-2 cursor-pointer"
                @click="handleClick(k)"
                :class="isActive == k ? 'text-[#1677ff] font-bold' : ''"
                >{{ item }}</span
              >
              <span class="inline-block w-1 text-center" v-show="k != dates.length - 1">|</span>
            </div>
          </template>
        </BasicForm>
      </div>
    </div>
    <div class="w-full h-35vh inline-block m-5 mt-0">
      <Statistics class="float-left mr-5 h-full" :data="list['dataCountVOS']" />
      <Circular
        :title="'事故/事件事件趋势'"
        :data="list['trendCountVOS']"
        class="float-left h-full"
      />
    </div>
    <div class="m-5 mt-0 w-[calc(100%-20px)] inline-block">
      <BarChart
        :title="'基地事故/事件统计'"
        :data="list['baseCountVOS']"
        class="inline-block mr-5 w-1/2"
      />
      <PieChart
        :title="'事故/事件分类统计'"
        :data="list['levelCountVOS']"
        class="inline-block w-1/2"
      />
      <LineChar
        :title="'事故/事件类型统计'"
        :data="list['atypeCountVOS']"
        class="inline-block mr-5 w-1/2"
      />
      <LineChar
        :title="'事故/事件损失分类'"
        :data="list['lossCountVOS']"
        class="inline-block w-1/2"
      />
      <BarChart
        :title="'受伤员工VS部门'"
        :data="list['partyCountVOS']"
        class="inline-block mr-5 w-1/2"
      />
      <PieChart
        :title="'后果影响分类'"
        :data="list['influenceCountVOS']"
        class="inline-block w-1/2"
      />
      <LineChar
        :title="'不安全行为'"
        :data="list['unSafeActStateVOS']"
        class="inline-block mr-5 w-1/2"
      />
      <LineChar
        :title="'不安全的状态/环境'"
        :data="list['unSafeEnvCountVOS']"
        class="inline-block w-1/2"
      />
      <LineChar
        :title="'管理和系统缺陷'"
        :data="list['managerFlawCountVOS']"
        class="inline-block mr-5 w-1/2"
      />
      <PieChart
        :title="'整改措施状态'"
        :data="list['correctCountVOS']"
        class="inline-block w-1/2"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
  import Circular from './component/circular.vue';
  import BarChart from './component/barChart.vue';
  import Statistics from './component/statistics.vue';
  import PieChart from './component/pieChart.vue';
  import LineChar from './component/lineChar.vue';
  import { BasicForm } from '/@/components/Form';
  import { useNoticeBoard } from './hooks';
  import { ref, onMounted } from 'vue';
  // import { getChart } from './services';
  import { RangePicker } from 'ant-design-vue';
  const { registerForm, isActive, handleClick, list, handleSubmit } = useNoticeBoard();
  const dates = ref<string[]>(['当月', '当年', '上周', '上月', '去年']);
  onMounted(async () => {
    await handleClick(0);
    handleSubmit();
  });
  const changeTime = () => {
    isActive.value = undefined;
  };
</script>
