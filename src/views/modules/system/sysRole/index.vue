<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button
          v-auth="['system:sysRole:addRole']"
          @click="handleCreatManageAccount"
          >{{ t('sysRole.table.manageAccount') }}</a-button
        >
        <a-button
          v-auth="['system:sysRole:addRole']"
          type="primary"
          @click="handleCreate"
          preIcon="ant-design:plus-outlined"
          >{{ t('sysRole.table.add') }}</a-button
        >
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'dataScope'">
          <Tag color="processing">
            {{ formatDictValue(sysDataScopeOptions, record.dataScope) }}
          </Tag>
        </template>
        <template v-if="column.key === 'status'">
          <Tag :color="record.status === '0' ? 'success' : 'error'">
            {{ formatDictValue(sysStatusOptions, record.status) }}
          </Tag>
        </template>
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                auth: ['system:sysRole:updateSysRole'],
                icon: 'clarity:note-edit-line',
                tooltip: t('sysRole.confirmInfo.Edit'),
                onClick: handleEdit.bind(null, record),
              },
              {
                auth: ['system:sysRole:disableRole'],
                icon: 'ant-design:stop-outlined',
                tooltip: Number(record?.status)
                  ? t('sysRole.confirmInfo.startUsing')
                  : t('sysRole.confirmInfo.disabled'),
                color: 'warning',
                onClick: handleDisable.bind(null, record),
              },
              {
                auth: ['system:sysRole:removeRole'],
                icon: 'ant-design:delete-outlined',
                tooltip: t('sysRole.confirmInfo.delete'),
                color: 'error',
                onClick: handleDelete.bind(null, record),
              },
              {
                label:t('sysRole.confirmInfo.detail'),
                tooltip:t('sysRole.confirmInfo.detail'),
                onClick:handleDetail.bind(null, record),
              },
              {
                label:t('sysRole.confirmInfo.manageAccount'),
                tooltip:t('sysRole.confirmInfo.manageAccount'),
                onClick:handleCreatManageAccount.bind(null, record,'true'),
              }
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <FormModal @register="registerModal" @success="handleSuccess" />
    <ManageModal @register="registerManageAccountModal" @success="handleSuccess" ref="roleManageModel"/>
  </div>
</template>
<script lang="ts" setup>
  import { Tag } from 'ant-design-vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import FormModal from './FormModal.vue';
  import ManageModal from './components/ManageModal.vue'
  import { useRoleTable } from './hook/index';
  import { t } from './data';
  import { formatDictValue } from '/@/utils';
  const {
    registerModal,
    registerManageAccountModal,
    registerTable,
    handleCreate,
    handleCreatManageAccount,
    handleEdit,
    handleDelete,
    handleDisable,
    handleSuccess,
    handleDetail,
    sysDataScopeOptions,
    sysStatusOptions,
  } = useRoleTable();
</script>
<style>
  .ant-space-item {
    width: 100%;
  }
</style>
