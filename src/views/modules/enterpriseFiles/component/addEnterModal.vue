<template>
    <BasicModal v-bind="$attrs" :destroy-on-close="true" @register="registerInnerModal" @ok="handleSubmit"  :title="params.title">
        <BasicForm @register="registerForm" :showActionButtonGroup=false>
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
import { BasicModal } from '/@/components/Modal';
import { BasicForm, FormSchema } from '/@/components/Form';
import {useModalIndex} from '../hooks/addModal'
import {Select} from 'ant-design-vue'
const emit = defineEmits(['reloadTable'])
const {registerForm,handleSubmit,registerInnerModal,params,queryPageData,handlePopupScroll,handleChange,handleFetch} = useModalIndex(emit)

</script>
<style scoped lang='less'></style>
