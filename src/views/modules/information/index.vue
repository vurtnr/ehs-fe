<template>
  <div>
    <BasicTable
      @register="registerTable"
      :rowSelection="{ type: 'checkbox', selectedRowKeys: checkedKeys, onChange: onSelectChange }"
    >
      <template #toolbar>
        <a-button type="primary" danger @click="handleDelete"> 删除 </a-button>
        <a-button type="primary" @click="cancelAllPublish"> 取消发布 </a-button>
        <a-button type="primary" @click="allPublish"> 发布 </a-button>
        <a-button type="primary" @click="handleNEW"> 新建 </a-button>
      </template>
      <template #conversionDate="{ model }">
        <RangePicker
          v-model:value="model['conversionDate']"
          valueFormat="YYYY-MM-DD"
          @change="changeTime"
        ></RangePicker>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: '发布',
                tooltip: '发布',
                ifShow: record.infoState !== 1,
                onClick: publish.bind(null, record),
              },
              {
                label: '取消发布',
                tooltip: '取消发布',
                ifShow: record.infoState === 1,
                onClick: publish.bind(null, record),
              },
              {
                label: '编辑',
                icon: 'material-symbols:edit',
                tooltip: '编辑',
                onClick: handleEdit.bind(null, record),
              },
              {
                label: '获取链接',
                icon: 'ant-design:api-outlined',
                tooltip: '获取链接',
                onClick: getLinks.bind(null, record),
              },
              {
                label: '删除',
                tooltip: '删除',
                onClick: Delete.bind(null, record),
              },
            ]"
          />
        </template>
        <template v-else-if="column.key === 'coverImgId'">
          <img class="w-35 h-25 m-auto" :src="globalLocation + record.coverImgId" alt="" />
        </template>
      </template>
    </BasicTable>
    <Modal
      @register="registerModal"
      @closeModal="closeModal"
      @allPublishData="allPublishData"
      :maskClosable="false"
      ref="childRef"
    />
  </div>
</template>
<script lang="ts" setup>
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useInformation } from './hook';
  import { RangePicker } from 'ant-design-vue';
  import { useGlobSetting } from '/@/hooks/setting';
  import Modal from './Modal.vue';
  const { globalLocation } = useGlobSetting();
  const changeTime = (val) => {
    console.log(val);
  };
  const {
    checkedKeys,
    childRef,
    registerTable,
    publish,
    cancelAllPublish,
    allPublish,
    handleNEW,
    handleEdit,
    getLinks,
    onSelectChange,
    registerModal,
    closeModal,
    allPublishData,
    handleDelete,
    Delete,
  } = useInformation();
</script>
