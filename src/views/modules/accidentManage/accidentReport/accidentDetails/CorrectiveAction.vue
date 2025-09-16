<template>
  <div>
    <Table :dataSource="props.data" size="small" :pagination="false" :columns="columns">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'index'">
          {{ record.index + 1 }}
        </template>
        <template v-if="column.key === 'stat'">
          {{ stateR['s' + record.stat] }}
        </template>
        <template v-if="column.key === 'action'">
          <a @click="jumpRectification(record.id)" v-if="record.stat !== 0">查看</a>
          <span v-else>--</span>
        </template>
      </template>
    </Table>
  </div>
</template>
<script setup lang="ts">
  import { ref } from 'vue';
  import { Table } from 'ant-design-vue';
  import { router } from '/@/router';
  import { stateR } from '../../type';
  const jumpRectification = (_id) => {
    router.push({
      path: '/accidentManage/measure',
      query: {
        id: _id || 'undefined',
      },
    });
  };
  const props = defineProps({
    data: Array,
  });
  const columns = ref([
    {
      title: '序号',
      dataIndex: 'index',
      key: 'index',
    },
    {
      title: '措施名称',
      dataIndex: 'correctTitle',
      key: 'correctTitle',
    },
    {
      title: '责任人',
      dataIndex: 'oprInfos',
      key: 'oprInfos',
    },
    {
      title: '计划完成时间',
      dataIndex: 'planTime',
      key: 'planTime',
    },
    {
      title: '完成情况',
      dataIndex: 'stat',
      key: 'stat',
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
