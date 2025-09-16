<template>
  <div>
    <BasicForm @register="registerForm" />
    <div class="pl-[10px] text-[#f00000] text-xs"
      >关闭事故/事件初报后，该事故为无效数据，请核对真实信息后，谨慎关闭事故/事件初报。</div
    >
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
  import { useCloseAccident } from '../hooks/useCloseAccident';
  const emit = defineEmits(['close-and-load']);
  const props = defineProps({
    data: Object,
  });
  const { cancel, handleSubmit, registerForm } = useCloseAccident(emit, props);
</script>
