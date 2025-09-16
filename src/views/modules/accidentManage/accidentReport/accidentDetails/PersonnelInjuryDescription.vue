<template>
  <div>
    <Table
      :dataSource="props.data"
      v-if="props.data.length > 0"
      size="small"
      :pagination="false"
      :columns="columns"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'sex'">
          <!-- 0未知 1男 2女 -->
          {{ sexComputed(record.sex) }}
        </template>
        <template v-if="column.key === 'injuredEnums'">
          {{ record.injuredEnum }}
        </template>
        <template v-if="column.key === 'type'">
          {{ typeFilter(record.type) }}
        </template>
      </template>
    </Table>
    <span v-else>--</span>
  </div>
</template>
<script setup lang="ts">
  import { computed, ref } from 'vue';
  import { Table } from 'ant-design-vue';
  const props = defineProps({
    data: {
      type: Array,
      default: () => [],
    },
    injuredType: Object,
  });

  const sexComputed = computed(() => (sex) => {
    let arr = {
      0: '未知',
      1: '男',
      2: '女',
    };
    return arr[sex] || '--';
  });

  const typeFilter = computed(() => (type) => {
    let arr = {
      1: '天合员工',
      2: '劳务外包',
      3: '供应商',
      4: '其他',
    };
    return arr[type] || '--';
  });

  const columns = ref([
    {
      title: '当事人类别',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '当事人',
      dataIndex: 'partyInfo',
      key: 'partyInfo',
    },
    {
      title: '性别',
      dataIndex: 'sex',
      key: 'sex',
    },
    {
      title: '手机号',
      dataIndex: 'partyPhone',
      key: 'partyPhone',
    },
    {
      title: '雇佣方',
      dataIndex: 'employer',
      key: 'employer',
    },
    {
      title: '受伤人体部位',
      dataIndex: 'injuredEnums',
      key: 'injuredEnums',
    },
    {
      title: '人员伤情描述',
      dataIndex: 'injureDesc',
      key: 'injureDesc',
    },
  ]);
</script>
<style scoped lang="less">
  :deep(.ant-table-cell:empty:after, .ant-table-cell span:empty:after) {
    content: '--';
  }
</style>
