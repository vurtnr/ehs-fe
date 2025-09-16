<template>
  <div class="flex items-center cursor-pointer h-full" @click="goSupport">
    <Icon icon="ant-design:question-circle-filled" :size="20" color="#409EFF" />
    <div class="font-bold text-sm text-dark-900">{{ t('layout.header.question') }}</div>
  </div>
</template>

<script setup lang="ts">
  import { Icon } from '/@/components/Icon/index';
  import { useGo } from '/@/hooks/web/usePage';
  import { useI18n } from '/@/hooks/web/useI18n';
  const { t } = useI18n();
  const go = useGo();

  const goSupport = () => {
    go('/system/support');
  };
</script>
<style scoped></style>
