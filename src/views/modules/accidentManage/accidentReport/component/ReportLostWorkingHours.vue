<template>
  <div>
    <div class="pl-3 text-[#f00] pb-3">
      <div>填写说明：</div>
      <div>1、可以多次填报损失工时，多次填报的损工时间范围不得重复；</div>
      <div>2、损工时间范围不支持跨月，如果存在跨月的损失工时，需要分开填报；</div>
      <div>3、累计损失工时可在事故事件详情页面查看及编辑；</div>
    </div>
    <div class="pb-4">
      <BasicForm @register="registerForm" />
    </div>
    <div
      class="absolute bottom-0 py-2 pr-2 left-0 w-full text-right border-top-[1px] border-light-[#f5f5f5]"
    >
      <Space>
        <Button @click="cancel">取消</Button>
        <Button type="primary" @click="handleSubmit">确认</Button>
      </Space>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { BasicForm } from '/@/components/Form';
  import { Space, Button } from 'ant-design-vue';
  import { useRportLostWorkingHours } from '../hooks/useRportLostWorkingHours';
  import { onMounted } from 'vue';
  const emit = defineEmits(['close-and-load']);
  const props = defineProps({
    data: Object,
  });
  const { cancel, handleSubmit, registerForm, setFieldsValue } = useRportLostWorkingHours(
    emit,
    props,
  );
  onMounted(() => {
    if (props.data?.accBaseId) {
      setFieldsValue({
        oprDesc1: [props.data?.startDate, props.data?.endDate],
        oprDesc: props.data?.lostTime,
      });
    }
  });
</script>
