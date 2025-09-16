<template>
  <BasicModal
    v-bind="$attrs"
    destroyOnClose
    @register="registerModal"
    :title="params.title"
    width="900px"
    @ok="handleSubmit"
    @cancel="handleCancel"
    :show-cancel-btn="!flagDetail"
    ><Spin :spinning="spinning" tip="Loading...">
      <BasicForm v-if="flagEdit" @register="registerForm">
        <template #roleCode>
          <Input
            v-model:value="roleCodeValue"
            :disabled="codeDisabled"
            :placeholder="t('sysRole.modalForm.roleCodeInput')"
          />
        </template>
        <template #menus>
          <BasicTree
            :checkedKeys="checkedKeys"
            :treeData="treeData"
            :disabled="treeDisabled"
            checkable
            @check="handleCheck"
            :fieldNames="{ key: 'id', title: 'name' }"
          />
        </template>
        <template #dataQx>
          <BasicTree
            :checkedKeys="checkedKeys2"
            :treeData="dataTreeData"
            :disabled="treeDisabled"
            checkable
            @check="handleCheck2"
            :fieldNames="{ key: 'id', title: 'name' }"
          />
        </template>
      </BasicForm>
      <div v-if="flagAllocation" class="pb-2">
        <QuestionCircleTwoTone />您可以在左侧输入姓名、工号或部门关键字以进行查询，然后将所选用户移至右侧以分配您选择的角色。
      </div>
      <BasicForm v-if="flagAllocation" @register="register"> </BasicForm>
      <div v-if="flagAllocation" class="text-red-400">
        点击确定后，用户的当前角色将被替换为新角色
      </div>
      <BasicTable v-if="flagDetail" @register="registerTable" />
    </Spin>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { Input, Spin,RadioGroup } from 'ant-design-vue';
  import { t } from './data';
  import { BasicModal } from '/@/components/Modal';
  import { BasicForm } from '/@/components/Form';
  import { BasicTree } from '/@/components/Tree';
  import { useInnerModel } from './hook/FormModal';
  import { ref } from 'vue';
  import { BasicTable } from '/@/components/Table';
  import { QuestionCircleTwoTone } from '@ant-design/icons-vue';
  // 自定义事件 - 刷新表格
  const emit = defineEmits(['success', 'register']);
  const spinning = ref<boolean>(true);
  const Loading = () => {
    spinning.value = true;
  };
  const Loaded = () => {
    spinning.value = false;
  };
  const {
    params,
    handleSubmit,
    handleCheck,
    registerForm,
    registerModal,
    checkedKeys,
    treeData,
    checkedKeys2,
    dataTreeData,
    roleCodeValue,
    codeDisabled,
    register,
    flagAllocation,
    flagEdit,
    flagDetail,
    registerTable,
    treeDisabled,
    handleCancel,
    handleCheck2,
  } = useInnerModel(emit, Loading, Loaded);
</script>
