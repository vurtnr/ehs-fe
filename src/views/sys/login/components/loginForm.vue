<template>
  <div class="m-4">
    <div class="logo w-30 h-11 m-auto">
      <img :src="logo" alt="" />
    </div>
    <div class="text-center font-600">
      <p class="text-base">{{ t('sys.login.welcome') }}</p>
      <p class="text-gray-500">{{ t('sys.login.TX') }}</p>
    </div>
    <BasicForm @register="register" class="form" @submit="handleLogin" @keyup.enter="handleLogin">
      <template #phone>
        <ChoseCountry
          @change-code="handleChangeCountry"
          @change-phone="handleChangePhone"
          ref="phone"
        />
      </template>
      <template #password="{ model, field }">
        <InputPassword
          visibilityToggle
          v-model:value="model[field]"
          :maxlength="12"
          :placeholder="t('sys.login.passwordPlaceholder')"
        >
          <template #prefix>
            <LockOutlined class="site-form-item-icon" />
          </template>
        </InputPassword>
      </template>
      <template #captcha="{ model, field }">
        <ARow>
          <Input
            v-model:value="model[field]"
            class="!min-w-44 w-full border-none"
            :placeholder="t('sys.login.captchaPlaceholder')"
          >
            <template #prefix>
              <SafetyOutlined class="site-form-item-icon" />
            </template>
            <template #suffix>
              <div class="flex items-center cursor-pointer w-16" @click="refreshCaptch">
                <img :src="imgSrc" alt="" />
              </div>
            </template>
          </Input>
        </ARow>
      </template>
    </BasicForm>
    <Button type="primary" size="large" block @click="handleLogin" :loading="loading">
      {{ t('sys.login.loginButton') }}
    </Button>
  </div>
</template>

<script lang="ts" setup>
  import { Input, Row, Button } from 'ant-design-vue';
  import { BasicForm } from '/@/components/Form/index';
  import { LockOutlined, SafetyOutlined } from '@ant-design/icons-vue';
  import { onMountedOrActivated } from '/@/hooks/core/onMountedOrActivated';
  import { useLogin } from '../hook/loginForm';
  import logo from '/@/assets/images/TxLogin.png';
  import { ChoseCountry } from '/@/components/Modules';
  const InputPassword = Input.Password;
  const ARow = Row;
  const {
    handleChangeCountry,
    handleLogin,
    imgSrc,
    handleChangePhone,
    t,
    refreshCaptch,
    register,
    loading,
  } = useLogin();

  onMountedOrActivated(async () => {
    await refreshCaptch();
  });
</script>

<style lang="less" scoped>
  .site-form-item-icon {
    color: #999;
    margin-right: 10px;
  }

  :deep(.ant-select) {
    width: 95px !important;
  }
</style>
