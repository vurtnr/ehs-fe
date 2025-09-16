<template>
  <PageWrapper dense contentFullHeight contentClass="flex">
    <BasicTable @register="registerTable">
      <template #toolbar>
        <!-- <a-button type="primary" v-auth="['system:user:addUser']" @click="handleAdd">{{
          t('user.table.add')
        }}</a-button> -->
        <!-- <a-button
          type="primary"
          v-auth="['system:sysUser:addSysUserBatch']"
          @click="handleBatchAdd"
          >{{ t('user.table.batchAdd') }}</a-button
        > -->
        <!-- <a-button
          type="primary"
          v-auth="['system:user:exportUser']"
          @click="handleExport"
          :loading="loading"
          >{{ t('user.table.export') }}</a-button
        > -->
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'realname'">
          {{ record.realname }}
          <Tag color="processing" v-if="record.id === isSelf">
            {{ t('user.table.self') }}
          </Tag>
        </template>
        <template v-if="column.key === 'sex'">
          <Tag color="processing" v-if="record.sex === '1'">
            {{ formatDictValue(sysSexOptions, record.sex) }}
          </Tag>
          <Tag color="error" v-if="record.sex === '2'">
            {{ formatDictValue(sysSexOptions, record.sex) }}
          </Tag>
          <Tag color="default" v-if="record.sex === '3'">
            {{ formatDictValue(sysSexOptions, record.sex) }}
          </Tag>
        </template>
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                auth: ['system:user:updateUser'],
                label: t('user.table.edit'),
                icon: 'material-symbols:edit',
                onClick: handleEdit.bind(null, record),
                disabled: record.roleCode === 'root' && record.id !== isSelf,
              },
              // {
              //   auth: ['system:user:forbidUser'],
              //   label: record.status === '0' ? t('user.table.disabled') : t('user.table.enable'),
              //   icon:
              //     record.status === '0'
              //       ? 'material-symbols:disabled-by-default-outline'
              //       : 'ant-design:check-square-outlined',
              //   onClick: handleDisable.bind(null, record),
              // },
              // {
              //   // auth: ['system:sysUser:removeSysUser'],
              //   label: t('user.table.del'),
              //   icon: 'ic:outline-delete-outline',
              //   onClick: handleDelete.bind(null, record),
              //   disabled: record.id === isSelf,
              // },
              // {
              //   // auth: ['system:sysUser:resetPassword'],
              //   label: t('user.table.resetPaw'),
              //   icon: 'system-uicons:reset-alt',
              //   onClick: handleResetPassword.bind(null, record),
              // },
            ]"
          />
        </template>
      </template>
    </BasicTable>
    <Modal @register="registerModal" @load-data="reload" />
  </PageWrapper>
</template>
<script setup lang="ts">
  import { onBeforeMount, ref } from 'vue';
  import { Tag } from 'ant-design-vue';
  import { PageWrapper } from '/@/components/Page';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useUserManger } from './hook';
  import Modal from './components/Modal.vue';
  import { formatDictValue } from '/@/utils';
  import { selectDictModelWithList } from '/@/api/common';
  import { t } from './data';
  const sysSexOptions = ref([]);
  const isSelf = ref('');
  onBeforeMount(async () => {
    sysSexOptions.value = await selectDictModelWithList({ dictCode: 'sys_sex' });
    isSelf.value = userStore.getUserInfo.userId as string;
  });
  const {
    registerTable,
    handleAdd,
    handleDelete,
    handleDisable,
    handleBatchAdd,
    handleEdit,
    handleExport,
    handleResetPassword,
    registerModal,
    reload,
    userStore,
    loading,
  } = useUserManger();
</script>
<style scoped>
  :deep(.table-striped) td {
    background-color: #ddd;
  }
  :deep(.vben-basic-table-action) {
    flex-wrap: wrap;
  }
</style>
