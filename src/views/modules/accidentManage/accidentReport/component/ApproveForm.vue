<template>
  <div>
    <BasicForm @register="registerForm" />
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
  import { useApproveForm } from '../hooks/useApproveForm';
  const emit = defineEmits(['close-and-load']);
  const props = defineProps({
    data: Object,
  });
  const { cancel, handleSubmit, registerForm } = useApproveForm(emit, props);
</script>
