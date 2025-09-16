<template>
  <div>
    <BasicForm @register="registerForm">
      <template #upload>
        <Upload @set-file-value="setFileValue" />
      </template>
    </BasicForm>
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
  import { useCheckForm } from '../hooks/useCheckForm';
  import Upload from './Upload.vue';
  import dayjs from 'dayjs';
  import { onMounted } from 'vue';
  const emit = defineEmits(['close-and-load']);
  const props = defineProps({
    data: Object,
  });
  const { cancel, handleSubmit, registerForm, setFieldsValue, setFileValue } = useCheckForm(
    emit,
    props,
  );
  onMounted(() => {
    const currentTime = dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss');
    setFieldsValue({ oprTime: currentTime });
  });
</script>
