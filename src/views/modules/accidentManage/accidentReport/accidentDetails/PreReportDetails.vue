<template>
  <div>
    <!-- 事故/事件基本信息 -->
    <div class="mt-6">
      <div class="flex gap-4 my-4 items-center">
        <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
        <div class="text-[16px] font-bold">事故/事件基本信息</div>
      </div>
      <Descriptions size="small" bordered :column="4" :labelStyle="{ width: '180px' }">
        <DescriptionsItem label="事业部" :span="2">{{
          props.data.deptName || '--'
        }}</DescriptionsItem>
        <DescriptionsItem label="制造基地" :span="2">{{
          props.data.baseName || '--'
        }}</DescriptionsItem>
        <DescriptionsItem label="企业名称" :span="2">{{
          props.data.corpName || '--'
        }}</DescriptionsItem>
        <DescriptionsItem label="具体事发地点" :span="2">{{
          props.data.occurAddress || '--'
        }}</DescriptionsItem>
        <DescriptionsItem label="事故/事件发生日期" :span="2">{{
          props.data?.occurTime?.split(' ')[0] || '--'
        }}</DescriptionsItem>
        <DescriptionsItem label="事故/事件发生时间" :span="2">{{
          props.data?.occurTime?.split(' ')[1] || '--'
        }}</DescriptionsItem>
      </Descriptions>
    </div>
    <!-- 事故/事件描述 -->
    <div class="mt-6">
      <div class="flex gap-4 my-4 items-center">
        <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
        <div class="text-[16px] font-bold">事故/事件描述</div>
      </div>
      <div>
        <Descriptions size="small" bordered :column="4" :labelStyle="{ width: '180px' }">
          <DescriptionsItem label="事故/事件描述" :span="4">{{
            props.data.eventDesc || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="事故/事件照片" :span="4">
            <div class="flex gap-2" v-if="props.data.imgIds && props.data.imgIds.length > 0">
              <ImagePreviewGroup>
                <Image
                  class="border-1 border-dashed border-light-[#ddd] rounded-[5px] p-1 pr-1"
                  :width="100"
                  v-for="(item, index) in props.data.imgIds"
                  :key="index"
                  :src="apiBase + '/' + item"
                />
              </ImagePreviewGroup>
            </div>
            <span v-else>--</span>
          </DescriptionsItem>
        </Descriptions>
      </div>
    </div>
    <!-- 事故/事件审核 - 关闭状态 -->
    <div class="mt-6" v-if="props.data.stat === 3">
      <div class="flex gap-4 my-4 items-center">
        <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
        <div class="text-[16px] font-bold">事故/事件审核</div>
      </div>
      <Descriptions size="small" bordered :column="4" :labelStyle="{ width: '180px' }">
        <DescriptionsItem label="状态" :span="2">{{
          statePre['s' + props.data?.stat]
        }}</DescriptionsItem>
        <DescriptionsItem label="关闭原因" :span="2">{{
          props.data.cause || '--'
        }}</DescriptionsItem>
        <DescriptionsItem label="操作人" :span="2">{{
          props.data.updateInfo || '--'
        }}</DescriptionsItem>
        <DescriptionsItem label="操作时间" :span="2">{{
          props.data.updateTime || '--'
        }}</DescriptionsItem>
      </Descriptions>
    </div>
    <!-- 事故/事件审核 -提交快报状态 -->
    <div class="mt-6" v-if="props.data.stat === 2">
      <div class="flex gap-4 my-4 items-center">
        <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
        <div class="text-[16px] font-bold">事故/事件审核</div>
      </div>
      <Descriptions size="small" bordered :column="4" :labelStyle="{ width: '180px' }">
        <DescriptionsItem label="状态" :span="2">{{
          statePre['s' + props.data?.stat]
        }}</DescriptionsItem>
        <DescriptionsItem label="事故编号" :span="2">{{
          props.data.accNo || '--'
        }}</DescriptionsItem>
        <DescriptionsItem label="操作人" :span="2">{{
          props.data.updateInfo || '--'
        }}</DescriptionsItem>
        <DescriptionsItem label="操作时间" :span="2">{{
          props.data.updateTime || '--'
        }}</DescriptionsItem>
      </Descriptions>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import { Descriptions, DescriptionsItem, ImagePreviewGroup, Image } from 'ant-design-vue';
  const apiBase = ref(import.meta.env.VITE_GLOB_LOCATION);
  const props = defineProps({
    data: {
      type: Object,
      default: () => ({}),
    },
  });
  import { statePre } from '../../type';
</script>
<style scoped lang="less"></style>
