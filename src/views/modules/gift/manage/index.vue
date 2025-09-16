<template>
  <div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" @click="handleNEW">
          {{ t('giftManage.table.New') }}
        </a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: t('giftManage.table.check'),
                tooltip: t('giftManage.table.check'),
                onClick: handleCheck.bind(0, record),
              },
              {
                label: t('giftManage.table.edit'),
                icon: 'material-symbols:edit',
                tooltip: t('giftManage.table.edit'),
                onClick: handleEdit.bind(1, record),
              },

              {
                label: t('giftManage.table.soldOut'),
                tooltip: t('giftManage.table.soldOut'),
                onClick: handLesoldOut.bind(null, record),
                ifShow: record.state == 0,
              },
              {
                label: t('giftManage.table.add'),
                tooltip: t('giftManage.table.add'),
                onClick: handLesoldOut.bind(null, record),
                ifShow: record.state == 1,
              },
              {
                label: t('giftManage.table.del'),
                icon: 'ic:outline-delete-outline',
                tooltip: t('giftManage.table.del'),
                popConfirm: {
                  title: '是否确认删除？',
                  confirm: handleDelete.bind(null, record),
                },
              },
            ]"
          />
        </template>
        <template v-else-if="column.key === 'stateName'">
          <Tag :color="getColor(record.state)">
            {{ record.stateName }}
          </Tag>
        </template>
        <template v-else-if="column.key === 'imgIds'">
          <img
            class="w-35 h-25 m-auto"
            :src="!!record.imgIds ? globalLocation + record.imgIds : noImg"
          />
        </template>
      </template>
    </BasicTable>
    <Modal
      @register="registerModal"
      @closeModal="closeModal"
      @allPublishData="allPublishData"
      ref="childRef"
    />
  </div>
</template>
<script lang="ts" setup>
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useGiftManger } from './hook';
  import { useGlobSetting } from '/@/hooks/setting';
  import { Tag } from 'ant-design-vue';
  import noImg from '/@/assets/images/NoPicture.png';  
  import Modal from './Modal.vue';
  const { globalLocation } = useGlobSetting();

  const {
    childRef,
    registerTable,
    handleNEW,
    registerModal,
    handleCheck,
    handleEdit,
    handLesoldOut,
    handleDelete,
    closeModal,
    allPublishData,
    t,
    getColor,
  } = useGiftManger();
</script>
