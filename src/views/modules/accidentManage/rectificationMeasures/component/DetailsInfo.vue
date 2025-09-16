<template>
  <div>
    <div class="mb-4 flex items-center justify-center">
      <div>
        <div class="text-[#666] text-[12px] mb-1">事故/事件名称</div>
        <div>{{ props.data?.accName || '--' }}</div>
      </div>
      <div
        v-if="props.data?.stat"
        :class="STAGER_ENUM[props.data?.stat]"
        class="rounded-[2px] inline-block p-1 ml-auto"
      >
        {{ stateR['s' + props.data?.stat] }}
      </div>
    </div>
    <div class="mb-4">
      <div class="text-[#666] text-[12px] mb-1">事故/事件编号</div>
      <div>{{ props.data?.accNo || '--' }}</div>
    </div>
    <div class="mb-4">
      <div class="text-[#666] text-[12px] mb-1">整改措施</div>
      <div>{{ props.data?.correctTitle || '--' }}</div>
    </div>
    <div class="flex gap-1">
      <div class="mb-4 w-[50%]">
        <div class="text-[#666] text-[12px] mb-1">计划完成时间</div>
        <div>{{ props.data?.planTime || '--' }}</div>
      </div>
      <div class="mb-4 w-[50%]">
        <div class="text-[#666] text-[12px] mb-1">责任人</div>
        <div>{{ props.data?.oprInfos || '--' }}</div>
      </div>
    </div>
    <div class="flex gap-1">
      <div class="mb-4 w-[50%]">
        <div class="text-[#666] text-[12px] mb-1">创建时间</div>
        <div>{{ props.data?.createTime || '--' }}</div>
      </div>
      <div class="mb-4 w-[50%]">
        <div class="text-[#666] text-[12px] mb-1">创建人</div>
        <div>{{ props.data?.createInfo || '--' }}</div>
      </div>
    </div>
    <div v-if="props.data?.stat >= 2">
      <div class="flex gap-1">
        <div class="mb-4 w-[50%]">
          <div class="text-[#666] text-[12px] mb-1">实际完成时间</div>
          <div>{{ props.data?.finishTime || '--' }}</div>
        </div>
        <div class="mb-4 w-[50%]">
          <div class="text-[#666] text-[12px] mb-1">完成人员</div>
          <div>{{ props.data?.finishInfo || '--' }}</div>
        </div>
      </div>
      <div class="mb-4">
        <div class="text-[#666] text-[12px] mb-1">完成结果描述</div>
        <div>{{ props.data?.finishDesc || '--' }}</div>
      </div>
      <div class="mb-4" v-if="props.data?.finishPicList && props.data?.finishPicList.length > 0">
        <div class="text-[#666] text-[12px] mb-1">完成图片</div>
        <div>
          <ImagePreviewGroup>
            <Image
              class="border-1 border-dashed border-light-[#ddd] rounded-[5px] p-1 pr-1"
              :width="100"
              v-for="(item, index) in props.data?.finishPicList"
              :key="index"
              :src="apiBase + '/' + item"
            />
          </ImagePreviewGroup>
        </div>
      </div>
      <div
        class="mb-4"
        v-if="props.data?.finishAttachment && props.data?.finishAttachment.length > 0"
      >
        <div class="text-[#666] text-[12px] mb-1">完成附件</div>
        <div>
          <Attachment :data="props.data?.finishAttachment" />
        </div>
      </div>
    </div>
    <div v-if="props.data?.stat >= 3">
      <div class="flex gap-1">
        <div class="mb-4 w-[50%]">
          <div class="text-[#666] text-[12px] mb-1">验收时间</div>
          <div>{{ props.data?.verifyTime || '--' }}</div>
        </div>
        <div class="mb-4 w-[50%]">
          <div class="text-[#666] text-[12px] mb-1">验收人员</div>
          <div>{{ props.data?.verifyInfo || '--' }}</div>
        </div>
      </div>
      <div class="mb-4">
        <div class="text-[#666] text-[12px] mb-1">验收结果描述</div>
        <div>{{ props.data?.verifyDesc || '--' }}</div>
      </div>
      <div
        class="mb-4"
        v-if="props.data?.verifyPicList.length && props.data?.verifyPicList.length > 0"
      >
        <div class="text-[#666] text-[12px] mb-1">验收图片</div>
        <div>
          <ImagePreviewGroup>
            <Image
              class="border-1 border-dashed border-light-[#ddd] rounded-[5px] p-1 pr-1"
              :width="100"
              v-for="(item, index) in props.data?.verifyPicList"
              :key="index"
              :src="apiBase + '/' + item"
            />
          </ImagePreviewGroup>
        </div>
      </div>
      <div
        class="mb-4"
        v-if="props.data?.verifyAttachment.length && props.data?.verifyAttachment.length > 0"
      >
        <div class="text-[#666] text-[12px] mb-1">验收附件</div>
        <div>
          <Attachment :data="props.data?.verifyAttachment" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { ImagePreviewGroup, Image } from 'ant-design-vue';
  import { stateR, STAGER_ENUM } from '../../type';
  import Attachment from './Attachment.vue';
  import { ref } from 'vue';
  const props = defineProps({
    data: Object,
  });
  const apiBase = ref(import.meta.env.VITE_GLOB_LOCATION);
</script>
