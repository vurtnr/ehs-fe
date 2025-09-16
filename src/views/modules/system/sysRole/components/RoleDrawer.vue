<template>
  <BasicDrawer
    v-bind="$attrs"
    @register="register"
    :showFooter="isSHowFooter"
    :title="title"
    width="40%"
    @ok="handleOpen"
    @close="handleClose"
    className="text-center"
  >
    <div>
      <RoleForm ref="dataForm" @success="success" />
    </div>
  </BasicDrawer>
</template>

<script setup lang="ts">
  import { BasicDrawer, useDrawerInner } from '/@/components/Drawer';
  import RoleForm from './RoleForm.vue';
  import { ref } from 'vue';

  const title = ref<string>('');
  const isSHowFooter = ref<boolean>(true) //根据权限显示底部操作按钮
  const dataForm = ref();

  const [register, { closeDrawer }] = useDrawerInner((data) => {
    title.value = data.title;
    isSHowFooter.value = !data.hideFooter
    // dataForm.value?.loadFormData(data);
    dataForm.value?.loadFormData2(data);
  });
  const emit = defineEmits(['success']);

  function success() {
    emit('success');
  }
  async function handleOpen() {
    let okFlag = await dataForm.value?.submit();
    if(okFlag){
      closeDrawer();
    }
  }
  function handleClose() {
    dataForm.value.resetFields();
    dataForm.value.resetSelectData()
  }
</script>
