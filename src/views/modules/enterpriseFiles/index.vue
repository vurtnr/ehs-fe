<template>
  <div class="h-full">
    <BasicTable @register="registerTable">
      <template #tableTitle>
        <Button type="primary" @click="openAddModal" v-auth="['system:enterprise:add']">
          <template #icon>
            <PlusOutlined />
          </template>
          添加企业
        </Button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'statusName'">
          <Tag :color="record.status === '0' ? 'success' : 'error'">
            {{ record.statusName }}
          </Tag>
        </template>
        <template v-if="column.key === 'action'">
          <TableAction :actions="[
            {
                auth: ['system:enterprise:update'],
                icon: 'clarity:note-edit-line',
                tooltip: t('sysRole.confirmInfo.Edit'),
                onClick: handleEdit.bind(null, record),
              },
              {
                auth: ['system:enterprise:status'],
                icon: 'ant-design:stop-outlined',
                tooltip: Number(record?.status)
                  ? t('sysRole.confirmInfo.startUsing')
                  : t('sysRole.confirmInfo.disabled'),
                color: 'warning',
                onClick: handleDisable.bind(null, record),
              },
              {
                auth: ['system:enterprise:delete'],
                icon: 'ant-design:delete-outlined',
                tooltip: t('sysRole.confirmInfo.delete'),
                color: 'error',
                onClick: handleDelete.bind(null, record),
              },
          ]" />
        </template>
      </template>
    </BasicTable>
    <AddEnterModal @register="registerModal" @reloadTable="reload"></AddEnterModal>
  </div>
</template>
<script setup lang='ts'>
import { BasicTable,TableAction } from '/@/components/Table';
import {Button,Tag} from 'ant-design-vue'
import {PlusOutlined} from '@ant-design/icons-vue'
import { useIndex } from './hooks'
import {useModalIndex} from './hooks/addModal'
import AddEnterModal from './component/addEnterModal.vue'
import { useI18n } from '/@/hooks/web/useI18n';
const { registerTable, handleDelete,handleDisable ,reload} = useIndex()
const {openAddModal,registerModal,handleEdit} = useModalIndex()
const { t } = useI18n();
</script>
<style scoped lang='less'>
:deep(.ant-table-title > div){
  display: flex;
  justify-content: flex-end;
}
</style>
