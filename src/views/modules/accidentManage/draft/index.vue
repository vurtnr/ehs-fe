<template>
  <div id="danger">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'stat'">
          <div>
            <span class="w-[6px] h-[6px] inline-block bg-[#D7D7D7] rounded-full"></span>
            创建
          </div>
        </template>
        <template v-if="column.key === 'reportType'">
          <div>
            <!-- 根据状态判断1为事故/事件快报 其它为完整报告 汪凯说的 -->
            {{ record.stat === 1 ? '事故/事件快报' : '完整报告' }}
          </div>
        </template>
        <template v-if="column.key === 'atypeEnum'">
          {{ record.atypeEnumsText }}
        </template>
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: t('编辑'),
                onClick: handleEdit.bind(null, record),
              },
              {
                label: t('删除'),
                popConfirm: {
                  title: '是否确认删除？',
                  confirm: handleDelete.bind(null, record),
                },
              },
            ]"
          />
        </template>
      </template>
      <template #toolbar> </template>
    </BasicTable>
    <Drawer
      @register="reportDrawer"
      @close="closeDrawerForCustomer"
      :report-type="params.stat"
      :report-id="params.id"
      :key="params.stat"
      v-if="flag"
    />
  </div>
</template>

<script lang="ts" setup>
  import Drawer from '../accidentReport/component/Drawer.vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useDraftList } from './hooks/useDraftList';
  import { useI18n } from '/@/hooks/web/useI18n';
  import { useAccidentReportData } from '../accidentReport/hooks/useAccidentReportList';
  import { ref, unref, onMounted, nextTick, watch } from 'vue';
  import { useReportStore } from '../accidentReport/store/report';
  import { router } from '/@/router';

  const useAccReportStore = useReportStore();
  const { t } = useI18n();
  const { registerTable, handleDelete, reloads } = useDraftList();
  const { reportDrawer, closeCustomerDrawer, openReportDrawer } = useAccidentReportData();
  const params = ref<Record<string, string>>({});
  const editType = ref<string>('draft');
  const flag = ref<boolean>(true);
  function closeDrawerForCustomer() {
    closeCustomerDrawer();
    reloads();
    flag.value = false;
    flag.value = true;
  }
  const handleEdit = async (params) => {
    params.value = unref(params);
    useAccReportStore.setAddtype(params.stat);
    //草稿编辑
    openReportDrawer(true, {
      type: params.stat,
      title: '编辑草稿',
      reportId: params.id,
      editType: editType.value,
    });
  };
  onMounted(() => {
    nextTick(async () => {
      await useAccReportStore.setAllDict();
    });
  });
  watch(
    () => router.currentRoute.value,
    async () => {
      nextTick(() => {
        closeDrawerForCustomer();
      });
    },
    {
      immediate: true,
      deep: true,
    },
  );
</script>
<style scoped lang="less">
  :deep(.ant-table-cell:empty:after, .ant-table-cell span:empty:after) {
    content: '--';
  }
</style>
