<template
  ><PageWrapper :title="t('password.form.title')" contentBackground contentClass="p-4">
    <div class="w-full grid grid-cols-3 gap-4">
      <div class="col-span1">
        <BasicForm @register="register" />
      </div>
    </div> </PageWrapper
></template>

<script setup lang="ts">
  import { BasicForm, useForm } from '/@/components/Form/index';
  import { PageWrapper } from '/@/components/Page';
  import { schemas, t } from './data';
  import { onMountedOrActivated } from '/@/hooks/core/onMountedOrActivated';
  import { useUserStore } from '/@/store/modules/user';
  import { queryCorpPasswdPolicy, updateCorpPasswdPolicy, PasswordPolicy } from './service';
  import { computed } from 'vue';
  import { useMessage } from '/@/hooks/web/useMessage';

  const userStore = useUserStore();
  const userInfo = computed(() => userStore.getUserInfo);
  const { createMessage } = useMessage();
  const [register, { setFieldsValue, getFieldsValue }] = useForm({
    labelWidth: 200,
    schemas,
    submitButtonOptions: {
      text: t('password.form.submit'),
    },
    submitFunc: handleSubmit,
    actionColOptions: {
      span: 24,
    },
    showResetButton: false,
  });
  async function handleSubmit() {
    const filedValue: PasswordPolicy = getFieldsValue() as PasswordPolicy;
    const { passwdPolicy, ...requestBody } = filedValue;
    (requestBody as PasswordPolicy).passwdPolicy = (passwdPolicy as Array<string>).join(',');
    await updateCorpPasswdPolicy(requestBody as PasswordPolicy);
    createMessage.success(t('password.form.sumbitSuccess'));
    await initData();
  }
  onMountedOrActivated(async () => {
    await initData();
  });

  async function initData() {
    const {
      id,
      passwdMin,
      passwdPolicy: passStr,
    } = await queryCorpPasswdPolicy(userInfo.value.deptId);
    const passwdPolicy = passStr.split(',');
    setFieldsValue({ id, passwdMin, passwdPolicy });
  }
</script>
<style scoped></style>
