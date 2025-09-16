<template>
  <BasicModal v-bind="$attrs" destroyOnClose:true @register="register" :title="modalTitle" width="900px"
    :closable="false" :keyboard="false" :canFullscreen="false" :maskClosable="false" :showCancelBtn="false"
    :showOkBtn="false">
    <BasicForm @register="registerForm">
      <template #userAccount="{ model, field }">
        <Select @popupScroll="handlePopupScroll" @search="handleFetch" @change="handleChange"
          v-model:value="model[field]" :options="queryPageData" :filter-option="false" mode="multiple" show-search
          allowClear placeholder='请选择'>
        </Select>
      </template>
    </BasicForm>

    <div class="absolute bottom-[10px] right-[15px]">
      <Space>
        <Button @click="cancel">{{ t('organization.button.cancel') }}</Button>
        <Button type="primary" @click="submit">{{ t('organization.button.submit') }}</Button>
      </Space>
    </div>
  </BasicModal>
</template>

<script setup lang="ts">
import { BasicModal } from '/@/components/Modal';
import { useOrgModal } from './hooks/useOrgModal';
import { Space, Button, Select } from 'ant-design-vue';
import { BasicForm } from '/@/components/Form';
const emit = defineEmits(['closeModal']);
const { 
  modalTitle, 
  register, 
  registerForm,
  t, 
  submit, 
  cancel, 
  queryPageData, 
  handlePopupScroll,
  handleChange,
  handleFetch 
} = useOrgModal(emit);
</script>

<style scoped></style>
