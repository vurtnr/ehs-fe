<template>
  <div>
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'approveInfo'">
          {{ record.approveInfo == 'end' ? '--' : record.approveInfo }}
        </template>
        <template v-if="column.key === 'stat'">
          <div>
            <span :class="STAGER_ENUM[record.stat]" class="rounded-[2px] inline-block p-1">
              {{ statePre['s' + record.stat] }}
            </span>
          </div>
        </template>
        <template v-if="column.key === 'reportType'">
          <span>事故/事件初报</span>
        </template>
        <!-- 提交快报，编辑，关闭基地ehs负责人可操作 审批完成之前 -->
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: t('查看'),
                onClick: jumpAccidentDetails.bind(null, record),
              },
              {
                label: t('提交快报'),
                ifShow:
                  (record.stat === 1 || record.stat === 0) &&
                  useStore.getUserInfo.orgVos.length > 0 &&
                  useStore.getUserInfo.orgVos.map((org) => org.baseId).includes(+record.baseId),
                onClick: handleEdit.bind(null, record),
              },
              {
                label: t('编辑'),
                ifShow:
                  record.stat === 1 &&
                  useStore.getUserInfo.empno === record.createInfo.split('-')[1],
                onClick: editPreReport.bind(null, record),
              },
              {
                label: t('关闭'),
                ifShow:
                  (record.stat === 1 || record.stat === 0) &&
                  useStore.getUserInfo.orgVos.length > 0 &&
                  useStore.getUserInfo.orgVos.map((org) => org.baseId).includes(+record.baseId),
                onClick: closeReportModal.bind(null, record),
              },
            ]"
          />
        </template>
      </template>
      <template #toolbar>
        <a-button type="primary" @click="openReportModal()">
          {{ t('+上报事故/事件初报') }}
        </a-button>
        <a-button
          type="primary"
          :loading="isLoading"
          ghost
          @click="handleExport"
          v-if="useStore.getUserInfo.ehsFlag === true"
        >
          {{ t('导出数据') }}
        </a-button>
      </template>
    </BasicTable>
    <PreReportModal
      @register="registerModalPre"
      destroyOnClose
      @load-data="reload"
      @close-modal="closeModal"
    />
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
  import { ref, watch, unref, nextTick, createVNode } from 'vue';
  import Drawer from '../accidentReport/component/Drawer.vue';
  import { useAccidentReportData } from '../accidentReport/hooks/useAccidentReportList';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { usePreReportList } from './hooks/usePreReportList';
  import PreReportModal from './component/PreReportModal.vue';
  import { useI18n } from '/@/hooks/web/useI18n';
  import { statePre, STAGER_ENUM } from '../type';
  import { router } from '/@/router';
  import { useUserStore } from '/@/store/modules/user';
  import { useReportStore } from '/@/views/modules/accidentManage/accidentReport/store/report';
  import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
  import { Modal } from 'ant-design-vue';
  const { t } = useI18n();
  const useStore = useUserStore();
  const {
    registerTable,
    reload,
    isLoading,
    registerModalPre,
    closeModal,
    openReportModal,
    closeReportModal,
    jumpAccidentDetails,
    handleExport,
    editPreReport,
  } = usePreReportList();
  const { reportDrawer, closeCustomerDrawer, openReportDrawer } = useAccidentReportData();
  const params = ref<Record<string, string>>({});
  const editType = ref<string>('prereport');
  const flag = ref<boolean>(true);
  function closeDrawerForCustomer() {
    closeCustomerDrawer();
    reload();
    flag.value = false;
    flag.value = true;
  }
  const handleEdit = async (params) => {
    if (params.stat === 0) {
      Modal.confirm({
        title: () => '存在未完成的草稿',
        icon: () => createVNode(ExclamationCircleOutlined),
        content: () => createVNode('div', { style: 'color:red;' }, '是否跳转到草稿列表进行修改？'),
        onOk() {
          router.push({
            path: '/accidentManage/draft',
          });
        },
        onCancel() {
          console.log('Cancel');
        },
        class: 'test',
      });
      return false;
    }
    params.value = unref(params);
    //上报事故事件初报
    openReportDrawer(true, {
      type: 1,
      title: '上报事故/事件快报',
      // reportId: params.id,
      id: null,
      editType: editType.value,
    });
    const useAccReportStore = useReportStore();
    nextTick(async () => {
      await useAccReportStore.setAllDict();
    });
    await useAccReportStore.setInitialize(params.id);
  };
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
