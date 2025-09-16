<template>
  <div>
    <Table
      :dataSource="props.data"
      size="small"
      :locale="{ emptyText: '--' }"
      :pagination="false"
      :columns="columns"
    />
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import { Table } from 'ant-design-vue';
  const props = defineProps({
    data: Array,
  });

  const columns = ref([
    {
      title: '当事人',
      dataIndex: 'partyInfo',
      key: 'partyInfo',
    },
    {
      title: '联系方式',
      dataIndex: 'partyPhone',
      key: 'partyPhone',
    },
    {
      title: '雇佣方',
      dataIndex: 'employer',
      key: 'employer',
    },
  ]);
</script>
<style scoped lang="less">
  :deep(.ant-table-cell:empty:after, .ant-table-cell span:empty:after) {
    content: '--';
  }
</style>
