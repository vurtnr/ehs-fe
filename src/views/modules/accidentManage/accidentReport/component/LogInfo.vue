<template>
  <div>
    <div>
      <div class="text-[#666] text-[12px] mb-1">事故/事件名称</div>
      <div class="mb-4">{{ props.name || '--' }}</div>
      <div class="text-[#666] text-[12px] mb-1">事故/事件编号</div>
      <div class="mb-4">{{ props.accNo || '--' }}</div>
    </div>
    <Timeline>
      <TimelineItem v-for="(item, index) in props.data" :key="index">
        <div>{{ item.oprTime }}</div>
        <div v-if="item.oprInfo && item.oprType === 11">{{ item.oprInfo.split(',')[0] }}</div>
        <div v-else>{{ item.oprInfo }}</div>
        <div>{{ flowArr[item.oprType] }}</div>
        <div v-if="item.nextOprInfo">{{ '下一节点操作人：' + item.nextOprInfo }}</div>
        <div v-if="item.oprInfo && item.oprType === 11">{{ item.oprInfo.split(',')[1] }}</div>
        <div v-if="item.reportInfo">通知人员: {{ item.reportInfo }}</div>
        <div v-if="item.accBaseInfo">通知人员: {{ item.accBaseInfo }}</div>
        <div class="flex" v-if="item.oprType !== 10">
          <div>{{ item.oprType >= 6 && item.logBo ? item.logBo.correctTitle : item.oprDesc }}</div>
          <div class="ml-auto" v-if="item.logBo && item.logBo.correctId">
            <a @click="jumpRectification(item.logBo?.correctId)"> 查看详情 </a>
          </div>
        </div>
      </TimelineItem>
    </Timeline>
  </div>
</template>

<script setup lang="ts">
  import { Timeline, TimelineItem } from 'ant-design-vue';
  import { flowArr } from '../../type';
  import { router } from '/@/router';

  const props = defineProps({
    data: Array,
    name: String,
    accNo: String,
  });
  const emit = defineEmits(['close-drawer']);
  const jumpRectification = (_id) => {
    emit('close-drawer');
    router.push({
      path: '/accidentManage/measure',
      query: {
        id: _id,
      },
    });
  };
</script>
