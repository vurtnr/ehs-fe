<template>
  <BasicForm @register="registerForm">
    <template #menus>
      <BasicTree
        style="margin-left: 50px;border: 1px solid #dcdcdc;padding: 30px 10px;"
        :checkedKeys="checkedKeys"
        :expandedKeys="roleMenuIds"
        :treeData="treeData"
        :disabled="treeDisabled"
        :defaultExpandAll="true"
        checkable
        @check="handleCheck"
      />
    </template>
  </BasicForm>
</template>
<script setup lang="ts">
  import { useForm, BasicForm } from '/@/components/Form';
  import { BasicTree,TreeItem } from '/@/components/Tree';
  import { t, dataFormSchema} from '../data';
  // import { getAddRoleMenuTreeData } from '/@/utils/getOrganizeTree';
  import { nextTick, onBeforeMount, ref, unref } from 'vue';
  import type { Ref } from 'vue';
  import {
    addObj,
    assignMenu,
    editObj,
    getNextRoleCode,
    selectSysMenuByRoleIdWithOptionTree,
  } from '/@/api/system/sysRoleApi';
  // import {addRole,editRole} from '../service/index'
  import { RoleEnum } from '/@/enums/roleEnum';
  import { useMessage } from '/@/hooks/web/useMessage';

  const roleCodeValue: Ref<string> = ref('');
  const codeDisabled: Ref<boolean> = ref(true);
  const roleMenuIds: Ref<string[]> = ref([]);
  const checkedKeys: Ref<string[]> = ref([]);
  const treeData = ref<TreeItem[]>([]);
  const treeDisabled: Ref<boolean> = ref(false);
  const treeCheck: Ref<boolean> = ref(false);
  const halfCheckedKeys = ref([]);
  const parentIds = ref(new Set());
  const rowId: Ref<void> = ref();
  const status: Ref<boolean> = ref(false);

  const emit = defineEmits(['success']);
  // 信息通知框
  const { createMessage } = useMessage();

  const [registerForm, { updateSchema, resetFields, setFieldsValue, validate }] = useForm({
    labelWidth: 100,
    schemas: dataFormSchema,
    showActionButtonGroup: false,
    actionColOptions: {
      span: 23,
    },
    baseColProps: { span: 24 },
  });

  // async function handleSubmit() {
  //   const values = await validate();
  //   // 如果没有check过，半选节点是拿不到的，只能通过预先设置的pidSet获取
  //   const menuIds = unref(treeCheck)
  //     ? [...checkedKeys.value, ...halfCheckedKeys.value]
  //     : [...checkedKeys.value, ...Array.from(parentIds.value)];
  //   if (!unref(isUpdate)) {
  //     await addObj({ ...values, menuIds });
  //   } else {
  //     await editObj({ ...values, id: rowId.value });
  //     await handleSubmitMenuFun();
  //   }
  //   resetFields();
  //   // 添加或编辑成功
  //   !unref(isUpdate)
  //     ? createMessage.success(t('sysRole.modalForm.addSuccess'))
  //     : createMessage.success(t('sysRole.modalForm.editSuccess'));
  //   // 通过自定义事件去传值
  //   emit('success');
  // }

  onBeforeMount(async () => {
    // 获取组织tree数据
    // treeData.value = await getAddRoleMenuTreeData()
    console.log('treeData.value',treeData.value)
  });

  async function loadFormData2({
    record = {},
    isUpdate}:{
      record: Recordable;
      isUpdate: boolean;
    }){
    resetFields()
    status.value = isUpdate;
    if (Object.keys(record).length > 0) {
      rowId.value = record.roleId;
      const roleMenuList = (await selectSysMenuByRoleIdWithOptionTree({
        roleId: record.roleId,
      })) as any;
      // 找出菜单的所有父节点ID
      parentIds.value = new Set(
        roleMenuList.filter((item) => item.parentId !== '0').map((item) => item.parentId),
      );
      // 因为antd树插件勾选父节点会导致所有子节点选中,所以过滤所有父节点
      checkedKeys.value = roleMenuList
        .filter((item) => !parentIds.value.has(item.id))
        .map((item) => item.id);
      roleMenuIds.value = roleMenuList.map(v=>v.id)
      setFieldsValue(record);
    }
  }

  async function loadFormData({
    record = {},
    isUpdate,
  }: {
    record: Recordable;
    isUpdate: boolean;
  }) {
    status.value = isUpdate;
    await updateSchema({
      field: 'roleName',
      componentProps: {
        placeholder: t('sysRole.modalForm.roleNameInput'),
        maxlength: 100,
        disabled: record.roleCode === RoleEnum.SUPER,
      },
    });
    treeDisabled.value = record.roleCode === RoleEnum.SUPER;
    console.log(treeDisabled.value,999);
    
    if (isUpdate) {
      await resetFields();
      if (Object.keys(record).length > 0) {
        roleCodeValue.value = record.roleCode;
        setFieldsValue(record);
      }
      rowId.value = record.id;
      // TODO，待优化
      const roleMenuList = (await selectSysMenuByRoleIdWithOptionTree({
        roleId: rowId.value,
      })) as any;
      // 找出菜单的所有父节点ID
      parentIds.value = new Set(
        roleMenuList.filter((item) => item.parentId !== '0').map((item) => item.parentId),
      );
      // 因为antd树插件勾选父节点会导致所有子节点选中,所以过滤所有父节点
      checkedKeys.value = roleMenuList
        .filter((item) => !parentIds.value.has(item.id))
        .map((item) => item.id);
    } else {
      try {
        // roleCodeValue.value = await getNextRoleCode();
        // setFieldsValue({ roleCode: roleCodeValue });
      } catch {
        codeDisabled.value = false;
      }
    }
  }

  // 树节点选中事件
  function handleCheck(keys, e) {
    if (!unref(treeCheck)) {
      treeCheck.value = true;
    }
    checkedKeys.value = keys;
    halfCheckedKeys.value = e.halfCheckedKeys;
  }

  async function submit() {
    try{
        const values = await validate();
        delete values.menus
        // 如果没有check过，半选节点是拿不到的，只能通过预先设置的pidSet获取
        const menuIds = unref(treeCheck)
          ? [...checkedKeys.value, ...halfCheckedKeys.value]
          : [...checkedKeys.value, ...Array.from(parentIds.value)];
        if(menuIds.length === 0){
          createMessage.error('请先勾选菜单权限！')
          return false
        }
        if (!unref(status)) {
          await addRole({ ...values, menuIds });
        } else {
          await editRole({ ...values, menuIds,id: rowId.value });
          // await handleSubmitMenuFun(menuIds);
        }
        resetSelectData();
        // 添加或编辑成功
        !unref(status)
          ? createMessage.success(t('sysRole.modalForm.addSuccess'))
          : createMessage.success(t('sysRole.modalForm.editSuccess'));
        // 通过自定义事件去传值
        emit('success');
        return true
    }catch(err){
      return false
    }
  }

  //新增编辑成功之后重置选中内容不然再次新增会有问题
  function resetSelectData() {
    roleMenuIds.value = []
    checkedKeys.value = [];
    halfCheckedKeys.value = [];
    parentIds.value = new Set();
  }

  async function handleSubmitMenuFun(menuIds) {
    // 如果没有check过，半选节点是拿不到的，只能通过预先设置的pidSet获取
    await assignMenu({
      menuIds,
      roleId: rowId.value,
    });
  }

  defineExpose({
    loadFormData2,
    loadFormData,
    submit,
    resetFields,
    resetSelectData
  });
</script>
