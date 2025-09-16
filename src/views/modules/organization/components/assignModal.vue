<template>
    <BasicModal
    v-bind="$attrs"
    :title="modalTitle"
    centered
    width="500px"
    @register="register"
    @ok="handleSubmit"
  >
    <BasicForm @register="registerForm" label-width="800px">
        <template #userAccount="{model,field}">
          <Select 
          @popupScroll="handlePopupScroll" 
          @search="handleFetch" 
          @change="handleChange"
          v-model:value="model[field]" 
          :options="queryPageData"
          :filter-option="false"
          show-search 
          allowClear
          placeholder='请选择' >
          </Select>
        </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang='ts'>
  import { BasicModal  } from '/@/components/Modal';
  import { BasicForm } from '/@/components/Form';
  import {ref} from 'vue'
  import {Select} from 'ant-design-vue'
  import {useAssignModal} from '../hooks/useAssignModal'

  const {modalTitle,register,registerForm,handleSubmit,queryPageData,handlePopupScroll,handleChange,handleFetch} = useAssignModal()
</script>
<style scoped lang='less'>
</style>
