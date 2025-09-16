<template>
  <BasicModal :destroyOnClose="true" :maskClosable="false" v-bind="$attrs" :title="modalTitle" centered width="900px"
    @register="register" @ok="handleSubmit">
    <BasicForm @register="registerForm" label-width="800px">
      <template #userAccount="{ model, field }">
        <Select @popupScroll="handlePopupScroll" @search="handleFetch" @change="handleChange"
          v-model:value="model[field]" :options="queryPageData" :filter-option="false" mode="multiple" show-search
          allowClear placeholder='请选择'>
        </Select>
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang='ts'>
import { BasicModal, useModalInner } from '/@/components/Modal';
import { BasicForm } from '/@/components/Form';
import { Select } from 'ant-design-vue'
import { useOrginationModal } from '../hooks/useOrginationModal'

const { modalTitle, register, handleSubmit, registerForm, queryPageData, handleChange, handleFetch, handlePopupScroll } = useOrginationModal()
</script>
<style scoped lang='less'></style>
