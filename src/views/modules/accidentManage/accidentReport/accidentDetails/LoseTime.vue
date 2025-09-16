<template>
  <div>
    <Table :dataSource="data" size="small" :pagination="false" :columns="columns">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'rangTime'">
          {{ record.startDate }} ~ {{ record.endDate }}
        </template>
        <template v-if="column.key === 'action'">
          <a @click="openModalHandle(record)">编辑</a>
          <Popconfirm
            title="确定删除这条数据?"
            ok-text="确定"
            cancel-text="取消"
            @confirm="deleteInfo(record.id)"
          >
            <a class="ml-2">删除</a>
          </Popconfirm>
        </template>
      </template>
    </Table>
    <AccidentReportModal
      @register="registerModal"
      destroyOnClose
      @load-data="reloadInfo"
      @close-modal="closeModal"
    />
  </div>
</template>
<script setup lang="ts">
  import { ref, onMounted } from 'vue';
  import { Table, Popconfirm } from 'ant-design-vue';
  import { useRoute } from 'vue-router';
  import { lostTimeQuery, lostTimeDelete } from '../services/index';
  import { useAccidentReportData } from './../hooks/useAccidentReportList';
  import AccidentReportModal from './../component/AccidentReportModal.vue';
  import { useMessage } from '/@/hooks/web/useMessage';
  const { createMessage } = useMessage();
  const { reload, registerModal, closeModal, openModal } = useAccidentReportData();
  const reloadInfo = () => {
    reload();
    init();
  };

  const deleteInfo = async (_id) => {
    await lostTimeDelete({ id: _id });
    createMessage.success('资讯记录删除成功！');
    init();
  };

  onMounted(async () => {
    init();
  });

  const route = useRoute();
  let id = ref();
  let data = ref();
  const init = async () => {
    id.value = route.query.id;
    data.value = await lostTimeQuery({ accBaseId: +id.value });
  };
  const openModalHandle = (params) => {
    params.btnText2 === '填报损失工时';
    params.btnType = 'ReportLostWorkingHours';
    openModal(true, {
      ...params,
      componentName: 'ReportLostWorkingHours',
    });
  };
  const columns = ref([
    {
      title: '损失时间范围',
      dataIndex: 'rangTime',
      key: 'rangTime',
    },
    {
      title: '损失工时(小时)',
      dataIndex: 'lostTime',
      key: 'lostTime',
    },
    {
      title: '更新人',
      dataIndex: 'updateInfo',
      key: 'updateInfo',
    },
    {
      title: '更新时间',
      dataIndex: 'updateTime',
      key: 'updateTime',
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
