<template>
  <Card :title="props.title" :loading="props.loading">
    <template #extra>
      <div class="flex">
        <div v-if="props.title === '关闭状态'" class="absolute left-30 top-[18px]">
          <RadioGroup v-model:value="type" button-style="solid" size="small">
            <a-radio-button value="overview" @click="overview">{{t('firstPage.button.overview')}}</a-radio-button>
            <a-radio-button value="detail" @click="detail">{{t('firstPage.button.detail')}}</a-radio-button>
          </RadioGroup>
        </div>
        <div class="text-xl text-blue-500 cursor-pointer" @click="handleExport">
          <vertical-align-bottom-outlined />
        </div>
      </div>
    </template>
    <div ref="chartRef" style="width: 100%; height: 21vh"></div>
  </Card>
</template>
<script lang="ts"></script>
<script lang="ts" setup>
  import { Card, RadioGroup } from 'ant-design-vue';
  import { useEchart } from '../hook/echarts';
  import { VerticalAlignBottomOutlined } from '@ant-design/icons-vue';
  import { propTypes } from '/@/utils/propTypes';
  import { ref } from 'vue';
  import { useI18n } from '/@/hooks/web/useI18n';
  const { t } = useI18n();
  const props = defineProps({
    title: propTypes.string.def(''),
    loading: Boolean,
    export: propTypes.number.def(0),
  });
  const type = ref<string>('overview');
  const emit = defineEmits(['handleExport', 'loadStatus']);
  const { chartRef, adminEcharts } = useEchart();
  const handleExport = () => {
    if (props.export == 5) {
      if (type.value === 'overview') {
        emit('handleExport', props.export, props.title + t('firstPage.button.overview'));
      } else {
        emit('handleExport', 7, props.title + t('firstPage.button.detail'));
      }
    } else {
      emit('handleExport', props.export, props.title);
    }
  };
  const overview = async () => {
    emit('loadStatus', 'overview');
  };
  const detail = async () => {
    emit('loadStatus', 'detail');
  };
  defineExpose({
    adminEcharts,
    type,
    title: props.title,
  });
</script>
