<template>
  <ConfigProvider :locale="getAntdLocale">
    <AppProvider>
      <RouterView />
    </AppProvider>
  </ConfigProvider>
</template>

<script lang="ts" setup>
  import { ConfigProvider } from 'ant-design-vue';
  import { AppProvider } from '/@/components/Application';
  import { useTitle } from '/@/hooks/web/useTitle';
  import { useLocale } from '/@/locales/useLocale';
  import dayjs from 'dayjs';
  // import { useRouter } from 'vue-router';
  import isToday from 'dayjs/plugin/isToday';
  // import { HOME_ROUTE } from '/@/enums/cacheEnum';
  import { ref } from 'vue';
  // support Multi-language
  const { getAntdLocale } = useLocale();
  console.log(getAntdLocale,7890);
  
  const timer = ref<TimeoutHandle>();
  // const timerBrowser = ref<TimeoutHandle>();
  // const router = useRouter();

  dayjs.extend(isToday);
  useTitle();

  function loop() {
    clearTimeout(timer.value);
    const customerStore: any = JSON.parse(sessionStorage.getItem('app-chart')!);
    if (
      customerStore?.windLastTs &&
      customerStore.windLastTs > 0 &&
      !dayjs(customerStore.windLastTs).isToday()
    ) {
      sessionStorage.removeItem('app-chart');
    }
    timer.value = setTimeout(() => loop(), 3 * 60 * 1000);
  }

  // function refreshBrowser() {
  //   clearTimeout(timerBrowser.value);
  //   timerBrowser.value = setTimeout(() => {
  //     if (router.currentRoute.value.name === HOME_ROUTE) {
  //       window.location.reload();
  //     }
  //   }, 4 * 60 * 60 * 1000);
  // }
  loop();
  // refreshBrowser();
</script>
