<template>
  <div class="relative w-full h-full flex justify-center items-center">
    <Particles
      id="tsparticles"
      :particlesInit="particlesInit"
      :particlesLoaded="particlesLoaded"
      :options="particles"
      class="absolute w-full h-full bg-blue-900"
    />
    <AppLocalePicker
      class="absolute text-white top-4 right-4 enter-x"
      :showText="false"
      v-if="!sessionTimeout && showLocale"
    />
    <!-- <AppDarkModeToggle class="!absolute top-3 right-10 enter-x" v-if="!sessionTimeout" /> -->
    <div class="absolute bg-light-500 w-85 min-h-129 rounded">
      <LoginForm v-if="getShowLogin" />
      <ChangePassword v-if="getShowChangePassword" />
    </div>
  </div>
</template>
<script setup lang="ts">
  import { particles } from './particles-config';
  import LoginForm from './components/loginForm.vue';
  import ChangePassword from './components/changePassword.vue';
  import { AppLocalePicker } from '/@/components/Application';
  import { loadFull } from 'tsparticles';
  import { useLocaleStore } from '/@/store/modules/locale';
  import { computed, unref } from 'vue';
  import { LoginStateEnum, useLoginState } from './data';

  const { getLoginState } = useLoginState();
  const getShowLogin = computed(() => unref(getLoginState) === LoginStateEnum.LOGIN);
  const getShowChangePassword = computed(
    () => unref(getLoginState) === LoginStateEnum.CHANGE_PASSWORD,
  );
  defineProps({
    sessionTimeout: {
      type: Boolean,
    },
  });
  const localeStore = useLocaleStore();
  const showLocale = localeStore.getShowPicker;
  const particlesInit = async (engine) => {
    await loadFull(engine);
  };

  const particlesLoaded = async (container) => {
    console.log('Particles container loaded', container);
  };
</script>
<style scoped lang="less"></style>
