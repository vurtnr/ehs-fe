<template>
  <div>
    <Table :dataSource="props.data" size="small" :pagination="false" :columns="columns">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <!-- <a>预览</a> -->
          <a @click="download(record.url)">下载</a>
        </template>
      </template>
    </Table>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import { Table } from 'ant-design-vue';
  const apiBase = ref(import.meta.env.VITE_GLOB_LOCATION);
  const download = (_url) => {
    // window.open(apiBase.value + '/' + _url);
    window.open(apiBase.value + _url);
  };

  const props = defineProps({
    data: Array,
  });
  const columns = ref([
    {
      title: '附件名称',
      dataIndex: 'title',
      key: 'title',
      width: '220px',
      ellipsis: true,
    },
    {
      title: '上传日期',
      dataIndex: 'createDate',
      key: 'createDate',
    },
    {
      title: '上传人',
      dataIndex: 'createInfo',
      width: '220px',
      ellipsis: true,
      key: 'createInfo',
    },
    {
      title: '操作',
      key: 'action',
    },
  ]);
</script>
<style scoped lang="less">
  :deep(.ant-table-cell:empty:after, .ant-table-cell span:empty:after) {
    content: '--';
  }
</style>
