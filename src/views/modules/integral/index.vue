<template>
  <div>
    <!-- <BasicTable
      @register="registerTable"
      :rowSelection="{ type: 'checkbox', selectedRowKeys: checkedKeys, onChange: onSelectChange }"
    > -->
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: t('积分日志'),
                onClick: handleClick.bind(null, record.userId,record.orgId, 'log'),
              },
              {
                label: t('发放积分'),
                onClick: handleClick.bind(null, record.userId,record.orgId, 'change'),
              },
            ]"
          />
        </template>
      </template>
      <template #toolbar>
        <a-button type="primary" @click="uploadModal('upload')">{{
          t('指定员工发放积分')
        }}</a-button>
        <a-button type="primary" @click="uploadModal('batchUpload')">{{
          t('批量发放积分')
        }}</a-button>
        <a-button v-if="true" type="primary" ghost @click="uploadModal('summary')">{{
          t('积分汇总')
        }}</a-button>
        <!-- <a-button type="primary" @click="handleExport">{{ t('导出') }}</a-button> -->
      </template>
    </BasicTable>
    <IntegralModal @register="registerModal" destroyOnClose @load-data="reload" />
  </div>
</template>

<script lang="ts" setup>
  import { onMounted } from 'vue';
  import IntegralModal from './component/integralModal.vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useListData } from './hooks/useList';
  // import { selectDeviceParent } from './services';
  import { useI18n } from '/@/hooks/web/useI18n';

  onMounted(() => {
    // selectDeviceParent();
  });
  const { t } = useI18n();
  const {
    registerTable,
    registerModal,
    handleClick,
    // checkedKeys,
    // onSelectChange,
    reload,
    uploadModal,
    // handleExport
  } = useListData();
</script>
<style scoped></style>
