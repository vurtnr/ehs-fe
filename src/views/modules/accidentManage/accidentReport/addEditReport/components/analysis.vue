<template>
  <div>
    <Title :title="'事故/事件原因分析'" />
    <BasicForm @register="registerAnalysis">
    </BasicForm>
  </div>
</template>
<script setup lang="ts">
  import Title from './title.vue';
  import { BasicForm } from '/@/components/Form/index';
  import { useDescription } from '../hooks/analysis';
  const {
    registerAnalysis,
    getFieldsValue: getFieldsValueData,
    validate: validateData,
  } = useDescription();
  const getFieldsValue = () => {
    let list = getFieldsValueData();
    console.log('原因分析', list);
    return list;
  };
  const validate = async () => {
    try {
      await validateData();
      console.log('基本信息验证通过');
    } catch {
      console.log('基本信息验证失败');
    }
  };
  defineExpose({
    getFieldsValue,
    validate,
  });
</script>
<style lang="less" scope>
  .others {
    width: 120px !important;
  }
</style>
