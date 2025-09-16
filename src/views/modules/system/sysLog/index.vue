<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" :loading="downLoading" @click="handleExport">
          {{ t('sysLog.table.download') }}
        </a-button>
      </template>
    </BasicTable>
  </div>
</template>
<script lang="ts" setup>
  import { BasicTable } from '/@/components/Table';
  import { useSysLogTable } from './hook';
  import { t } from './data';
  const { downLoading, registerTable, handleExport } = useSysLogTable();
</script>
