<template>
  <div class="flex items-center">
    <div class="h-[30px] w-[30px] flex items-center">
      <img :src="`${globalLocation}${deptInfo.logo}`" class="max-w-[100%] max-h-[100%]" alt="" />
    </div>
    <div class="font-bold text-dark-900 text-sm ml-1">{{ deptInfo.deptFullname }}</div>
  </div>
</template>
<script setup lang="ts">
  import { useGlobSetting } from '/@/hooks/setting';
  import { useUserStore } from '/@/store/modules/user';
  import { computed } from 'vue';

  const userStore = useUserStore();
  const deptInfo = computed(() => userStore.getDeptInfo);
  const { globalLocation } = useGlobSetting();
</script>
<style scoped></style>
