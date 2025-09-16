<template>
  <div>
    <Title :title="'事故/事件基本信息'" />
    <BasicForm @register="registerStep" :preserve="false">
    </BasicForm>
    <Party ref="PartyRef" />
  </div>
</template>
<script setup lang="ts">
  import Title from './title.vue';
  import { BasicForm } from '/@/components/Form/index';
  import { useBasicDetail } from '../hooks/basicInformation';
  import { defineExpose, ref } from 'vue';
  import Party from './party.vue';
  const {
    registerStep,
    getFieldsValue: getFieldsValueData,
    validate: validateData,
    setFieldsValue,
    resetFields,
    clearValidate,
  } = useBasicDetail();
  const PartyRef = ref();
  const getFieldsValue = () => {
    let data = PartyRef.value.getFieldsValue();
    let list = getFieldsValueData();
    list.occurTime = (list.dateTime || '') + ' ' + (list.time || '');
    delete list.dateTime;
    delete list.time;
    console.log('基础信息', { ...data, ...list });
    return Object.assign({ peoplaList: data }, list);
  };
  const validate = async () => {
    try {
      await validateData();
      await PartyRef.value.validate();
      console.log('基本信息验证通过');
    } catch {
      console.log('基本信息验证失败');
    }
  };
  defineExpose({
    getFieldsValue,
    setFieldsValue,
    validate,
    resetFields,
    clearValidate,
  });
</script>
<style lang="less" scope></style>
