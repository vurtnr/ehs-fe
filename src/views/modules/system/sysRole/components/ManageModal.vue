<template>
  <BasicModal v-bind="$attrs" @register="registerModal" :title="title" :maskClosable="false" width="500px"
    @ok="handleSubmit" @cancel="handleCancel">
    <div class="pt-3px pr-3px">
      <BasicForm @register="registerForm" layout="horizontal">
        <template #userAccount="{model,field}">
          <Select 
          @popupScroll="handlePopupScroll" 
          @search="handleFetch" 
          @change="handleChange"
          v-model:value="model[field]" 
          :options="queryPageData"
          :filter-option="false"
          mode="multiple"
          show-search 
          allowClear
          placeholder='请选择' >
          </Select>
        </template>
      </BasicForm>
    </div>
  </BasicModal>
</template>
<script lang="ts" setup>
// import { t } from './data';
import { BasicModal } from '/@/components/Modal';
import { BasicForm } from '/@/components/Form';
import { useInnerModel } from '../hook/ManageModal';
import { useModalInner } from '/@/components/Modal';
import {Select} from 'ant-design-vue'
// 自定义事件 - 刷新表格
const emit = defineEmits(['success', 'register']);
const [registerModal, { closeModal }] = useModalInner((data) => {
  data && onDataReceive(data);
});
const {title,registerForm, handleCancel, handleSubmit,onDataReceive,queryPageData,handlePopupScroll,handleChange,handleFetch} = useInnerModel(emit,closeModal)
</script>
