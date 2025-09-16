<template>
  <div class="pb-6">
    <div class="p-2 text-red-500">
      <ExclamationCircleOutlined />
      <span class="font-semibold px-2 text-[11px]"
        >加签审批人审批通过后，审批流转给您进行审批。</span
      >
    </div>
    <BasicForm @register="registerForm" />
    <div
      class="absolute bottom-0 py-2 pr-2 left-0 w-full text-right border-top-[1px] border-light-[#f5f5f5]"
    >
      <Space>
        <Button @click="cancel">取消</Button>
        <Button type="primary" @click="handleConfirm">确认</Button>
      </Space>
    </div>
    <Modal
      v-bind="$attrs"
      :visible="isShow"
      destroyOnClose
      title="信息确认"
      width="400px"
      :min-height="100"
      :closable="false"
      :maskClosable="false"
      :canFullscreen="false"
      @cancel="isShow = false"
      @ok="handleSubmit"
    >
      <div class="w-full h-full p-4">
        <div>
          <span class="text-red-500"><ExclamationCircleOutlined /></span>
          <span class="font-semibold px-4"
            >是否确认加签？<br />确认提交后，无法撤回，请谨慎操作。</span
          >
        </div>
      </div>
    </Modal>
  </div>
</template>
<script setup lang="ts">
  import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
  import { Space, Button } from 'ant-design-vue';
  import { useCountersign } from '../hooks/useCountersign';
  import { Modal } from 'ant-design-vue';
  const emit = defineEmits(['close-and-load']);
  const props = defineProps({
    data: Object,
  });
  const { registerForm, BasicForm, cancel, handleSubmit, isShow, handleConfirm } = useCountersign(
    emit,
    props,
  );
</script>
<style scoped lang="less"></style>
