<template>
  <div class="m-4">
    <div class="font-600 text-lg text-center m-9">{{
      title ? t('sys.login.firstLogin') : t('sys.login.updataPassword')
    }}</div>
    <BasicForm @register="register" class="form" @submit="confirmChange" :hide-required-mark="true">
      <template #phone>
        <ChoseCountry ref="phone" :forbidden="true" />
      </template>
    </BasicForm>
    <Button
      type="primary"
      class="enter-x mt-4"
      size="large"
      block
      @click="confirmChange"
      :loading="loading"
    >
      {{ t('sys.login.confirmChange') }}
    </Button>
  </div>
</template>
<script lang="ts" setup>
  import { BasicForm } from '/@/components/Form/index';
  import { ChoseCountry } from '/@/components/Modules';
  import { Button } from 'ant-design-vue';
  import { useChangePsw } from '../hook/changePassword';
  import { t } from '../data';
  import { onMounted, ref, nextTick, onUnmounted } from 'vue';
  import { useUserStore } from '/@/store/modules/user';
  import { createLocalStorage } from '/@/utils/cache';

  const userStore = useUserStore();
  const ls = createLocalStorage();
  const phone = ref();
  const { title, confirmChange, loading, register, getInfo } = useChangePsw();
  onMounted(async () => {
    await nextTick();
    phone.value.handleSetCountryAndPhone(ls.get('phoneLocationCode'), ls.get('mobile'));
    await getInfo();
  });
  onMounted(() => {
    window.addEventListener('beforeunload', (e) => beforeunloadHandler(e)); //监听页面刷新触发事件
  });
  onUnmounted(() => {
    //进行监听销毁
    window.removeEventListener('beforeunload', (e) => beforeunloadHandler(e));
  });
  function beforeunloadHandler(e) {
    //根据事件进行操作进行操作
    console.log(e);
    console.log('浏览器刷新');
    userStore.setToken(undefined);
  }
</script>

<style scoped lang="less">
  :deep(.ant-select) {
    width: 95px !important;
  }
  :deep(.ant-form-item) {
    .ant-form-item-label {
      white-space: normal;
      text-align: center;
      .ant-form-item-required {
        height: auto;
      }
    }
  }
</style>
