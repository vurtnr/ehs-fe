<template>
  <div class="pb-8">
    <Form ref="formRef" :model="formState" :rules="rules" layout="vertical" labelAlign="left">
      <FormItem label="导出文件格式" name="exportFormat">
        <RadioGroup v-model:value="formState.exportFormat">
          <Radio value="doc">word格式</Radio>
          <Radio value="pdf">pdf格式</Radio>
        </RadioGroup>
      </FormItem>
      <div class="mt-3 flex items-center">
        <div class="w-[4px] h-[15px] bg-[#40a9ff] mr-2"></div>
        <div>请选择需要导出的字段</div>
      </div>
      <div class="text-[#ccc] mt-2 text-xs mb-2"
        ><span class="pr-4 inline-block">事故/事件基本信息</span
        >说明：导出报告时，当事人及目击者姓名，手机号为密文显示</div
      >
      <FormItem label="" name="baseAll">
        <Checkbox
          @change="baseAllChange($event, props.data.stat)"
          v-model:checked="formState.baseAll"
          >全部勾选</Checkbox
        >
      </FormItem>
      <FormItem label="" name="base">
        <CheckboxGroup v-model:value="formState.base" @change="baseChange($event, props.data.stat)">
          <Checkbox value="deptName" name="deptName">事业部</Checkbox>
          <Checkbox value="baseName" name="baseName">制造基地</Checkbox>
          <Checkbox value="corpName" name="corpName">企业名称</Checkbox>
          <Checkbox value="factName" name="factName">厂区</Checkbox>
          <Checkbox value="wshpName" name="wshpName">车间</Checkbox>
          <Checkbox value="partyDept" name="partyDept">部门/单位</Checkbox>
          <Checkbox value="occurAddress" name="occurAddress">具体事发地点</Checkbox>
          <Checkbox value="occurDate" name="occurDate">事故发生日期</Checkbox>
          <Checkbox value="occurTime" name="occurTime">事故发生时间</Checkbox>
          <Checkbox value="partyInfo" name="partyInfo">当事人姓名/工号</Checkbox>
          <Checkbox value="partyPhone" name="partyPhone">当事人联系方式</Checkbox>
          <Checkbox value="witnessInfo" name="witnessInfo">目击者姓名/工号</Checkbox>
          <Checkbox value="witnessPhone" name="witnessPhone">目击者联系方式</Checkbox>
          <Checkbox value="investInfo" name="investInfo" v-if="props.data.stat !== 1"
            >调查组组长</Checkbox
          >
          <Checkbox value="investInfos" name="investInfos" v-if="props.data.stat !== 1"
            >调查组成员</Checkbox
          >
          <Checkbox value="lostTime" name="lostTime" v-if="props.data.levelEnum == '损工事故'">损失工时</Checkbox>
        </CheckboxGroup>
      </FormItem>
      <div class="text-[#ccc] mt-3 text-xs mb-2">事故/事件描述</div>
      <FormItem label="" name="descAll">
        <Checkbox
          @change="descAllChange($event, props.data.stat)"
          v-model:checked="formState.descAll"
          >全部勾选</Checkbox
        >
      </FormItem>
      <FormItem label="" name="desc">
        <CheckboxGroup v-model:value="formState.desc" @change="descChange($event, props.data.stat)">
          <Checkbox value="levelEnum" name="levelEnum">事故/事件分类</Checkbox>
          <Checkbox value="influenceEnum" name="influenceEnum">后果影响分类</Checkbox>
          <Checkbox value="atypeEnums" name="atypeEnums">事故/事件类型</Checkbox>
          <Checkbox value="lossEnums" name="lossEnums">损失分类</Checkbox>
          <Checkbox value="injureDesc" name="injureDesc">人员伤情描述</Checkbox>
          <Checkbox value="eventDesc" name="eventDesc">事故/事件描述</Checkbox>
          <Checkbox value="imgIds" name="imgIds">事故/事件照片</Checkbox>
          <Checkbox value="accidentCorrect" name="accidentCorrect">现场处置和控制措施</Checkbox>
          <Checkbox value="directCause" name="directCause" v-if="props.data.stat !== 1"
            >直接原因</Checkbox
          >

          <Checkbox value="accidentCause" name="accidentCause" v-else>事故原因</Checkbox>
          <Checkbox value="indirectCause" name="indirectCause" v-if="props.data.stat !== 1"
            >间接原因/根本原因</Checkbox
          >
          <Checkbox value="unsafeActEnums" name="unsafeActEnums" v-if="props.data.stat !== 1"
            >不安全行为</Checkbox
          >
          <Checkbox value="unsafeActDesc" name="unsafeActDesc" v-if="props.data.stat !== 1"
            >不安全行为具体分析和描述</Checkbox
          >
          <Checkbox value="unsafeEnvEnum" name="unsafeEnvEnum" v-if="props.data.stat !== 1"
            >不安全的状态/环境</Checkbox
          >
          <Checkbox value="unsafeEnvDesc" name="unsafeEnvDesc" v-if="props.data.stat !== 1"
            >不安全的状态/环境具体分析和描述</Checkbox
          >
          <Checkbox value="managerFlawEnums" name="managerFlawEnums" v-if="props.data.stat !== 1"
            >管理和系统缺陷</Checkbox
          >
          <Checkbox value="managerFlawDesc" name="managerFlawDesc" v-if="props.data.stat !== 1"
            >管理和系统缺陷具体分析和描述</Checkbox
          >
          <Checkbox value="causeOther" name="causeOther" v-if="props.data.stat !== 1"
            >其他(事故原因类别)</Checkbox
          >
          <Checkbox value="economyLoss" name="economyLoss" v-if="props.data.stat !== 1"
            >直接经济损失</Checkbox
          >
          <Checkbox value="impactDesc" name="impactDesc" v-if="props.data.stat !== 1"
            >环境污染情况及造成的影响描述</Checkbox
          >
          <Checkbox value="correct" name="correct" v-if="props.data.stat !== 1"
            >纠正预防措施</Checkbox
          >
        </CheckboxGroup>
      </FormItem>
    </Form>
    <div
      class="fixed bottom-0 py-2 pr-2 right-0 w-[540px] bg-white text-center border-top-[1px] border-light-[#f5f5f5]"
    >
      <Space>
        <Button @click="closeDrawer">取消</Button>
        <Button type="primary" :loading="isLoading" @click="handleConfirm">确认</Button>
      </Space>
    </div>
  </div>
</template>
<script setup lang="ts">
  import { watch } from 'vue';
  import { Button, Space } from 'ant-design-vue';
  import { useExportReportContent } from '../hooks/useExportReportContent';
  import { Form, FormItem, Radio, RadioGroup, CheckboxGroup, Checkbox } from 'ant-design-vue';
  const props = defineProps({
    data: {
      type: Object,
      default: () => {},
    },
  });
  const {
    formState,
    formRef,
    handleConfirm,
    baseAllChange,
    baseChange,
    descAllChange,
    descChange,
    isLoading,
  } = useExportReportContent(props);
  const rules = {
    exportFormat: [{ required: true, message: '请选择导出文件格式！', trigger: 'change' }],
  };
  const emit = defineEmits(['close-drawer']);

  const closeDrawer = () => {
    emit('close-drawer');
  };
  watch(
    () => props.data.stat,
    () => {
      formState.base = [];
      formState.desc = [];
      formState.descAll = false;
      formState.baseAll = false;
    },
    { deep: true, immediate: true },
  );
</script>
<style scoped lang="less">
  :deep(.ant-form-item) {
    margin-bottom: 0;
  }
  :deep(.ant-form-vertical .ant-form-item-label) {
    padding: 0;
  }
  :deep(.ant-form label) {
    margin-bottom: 10px;
  }
  :deep(.ant-checkbox-wrapper + .ant-checkbox-wrapper) {
    margin-left: 0;
  }
  :deep(.ant-checkbox-wrapper) {
    width: 160px;
  }
</style>
