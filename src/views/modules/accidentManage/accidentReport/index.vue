<template>
  <div id="danger">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'approveInfo'">
          <Tooltip :title="approveInfo(record)" placement="top">
            {{ approveInfo(record) }}
          </Tooltip>
        </template>
        <template v-if="column.key === 'stat'">
          <div>
            <span
              v-if="record.stat"
              :class="STAGE_ENUM[record.stat]"
              class="w-[6px] h-[6px] inline-block rounded-full"
            ></span>
            {{ state['s' + record.stat] }}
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
                label: t('查看'),
                onClick: jumpDetails.bind(null, record),
              },
              {
                label: record.btnText,
                ifShow: record.btnText !== '',
                onClick: openModalHandle.bind(null, record),
              },
              {
                label: record.btnText2,
                ifShow:
                  (record.btnText2 == '填报损失工时' && filterData(record.baseName)) ||
                  record.btnText2 == '加签',
                // ifShow: record.btnText2 !== '',
                onClick: openModalHandle2.bind(null, record),
              },
              {
                label: t('日志'),
                onClick: openDrawerHandle.bind(null, record),
              },
            ]"
          />
        </template>
      </template>
      <template #toolbar>
        <a-button
          type="primary"
          v-if="useStore.getUserInfo.orgVos.length > 0"
          @click="addReportForType(1, '事故/事件快报', 1)"
        >
          {{ t('+事故/事件快报') }}
        </a-button>
        <a-button
          type="primary"
          v-if="useStore.getUserInfo.orgVos.length > 0"
          @click="addReportForType(2, '事故/事件完整报告', 2)"
        >
          {{ t('+事故/事件完整报告') }}
        </a-button>
        <a-button
          type="primary"
          :loading="isLoading"
          v-if="useStore.getUserInfo.ehsFlag === true"
          ghost
          @click="handleExport"
        >
          {{ t('导出数据') }}
        </a-button>
        <a-button type="primary" @click="jumpDraft" ghost>草稿({{ count }})</a-button>
      </template>
    </BasicTable>
    <AccidentReportModal
      @register="registerModal"
      destroyOnClose
      @load-data="reload"
      @close-modal="closeModal"
    />
    <AccidentReportDrawer @register="registerDrawer" @close-drawer="closeDrawer" ref="drawerRef" />
    <CustomerDrawer
      v-if="flag"
      @register="reportDrawer"
      @close="closeDrawerForCustomer"
      :report-type="reportType"
      forceRender
    />
    <!-- :add-type="addType" -->
    <!-- :edit-type="editType" -->
  </div>
</template>
<script lang="ts" setup>
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useAccidentReportData } from './hooks/useAccidentReportList';
  import AccidentReportModal from './component/AccidentReportModal.vue';
  import AccidentReportDrawer from './component/AccidentReportDrawer.vue';
  import { useI18n } from '/@/hooks/web/useI18n';
  import { state, STAGE_ENUM } from '../type';
  import { router } from '/@/router';
  import { countDraft } from './services';
  import CustomerDrawer from './component/Drawer.vue';
  import { nextTick, onMounted, ref, watch, computed } from 'vue';
  import { useReportStore } from './store/report';
  import { useUserStore } from '/@/store/modules/user';
  import { Tooltip } from 'ant-design-vue';
  const useStore = useUserStore();
  const useAccReportStore = useReportStore();
  const userInfo = computed(() => useStore.getUserInfo).value.orgVos;
  const { t } = useI18n();
  const flag = ref<boolean>(true);
  const reportType = ref<number>(1);
  const addType = ref<number>(1);
  const editType = ref<string>('report');
  function addReportForType(type: number, name: string, add: number) {
    reportType.value = type;
    addType.value = add;
    useAccReportStore.setAddtype(add);
    openReportDrawer(true, {
      type,
      title: name,
      id: null,
      addType: add,
      editType: editType.value,
    });
  }
  async function closeDrawerForCustomer() {
    closeCustomerDrawer();
    reload();
    count.value = await countDraft({});
    flag.value = false;
    flag.value = true;
  }
  function filterData(data) {
    const isShow = userInfo.some((item) => item.base == data);
    return isShow;
  }
  onMounted(() => {
    nextTick(async () => {
      await useAccReportStore.setAllDict();
    });
  });
  const approveInfo = (record: any) => {
    //事故事件调查、审批不通过 显示创建人
    //审批通过 显示当前处理人
    //措施整改、整改验收 显示整改处理人
    if (record.stat === 1 || record.stat === 3) {
      return record.createInfo;
    } else if (record.stat === 2) {
      return record.approveInfo;
    } else if (record.stat === 4 || record.stat === 5) {
      return record.correctProcessorInfos.join(',');
    } else {
      return '--';
    }
  };
  const {
    registerTable,
    reload,
    registerModal,
    closeModal,
    openModalHandle,
    openModalHandle2,
    registerDrawer,
    openDrawerHandle,
    jumpDetails,
    jumpDraft,
    closeDrawer,
    count,
    isLoading,
    reportDrawer,
    openReportDrawer,
    closeCustomerDrawer,
    handleExport,
  } = useAccidentReportData();
  const drawerRef = ref();
  const loadDrawer = () => {
    if (drawerRef.value) {
      closeDrawer();
    }
  };
  watch(
    () => router.currentRoute.value,
    async () => {
      loadDrawer();
      if (router.currentRoute.value.name === 'AccidentReport') {
        count.value = await countDraft({});
      }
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
