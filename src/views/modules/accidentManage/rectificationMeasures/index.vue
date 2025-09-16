<template>
  <div id="danger">
    <BasicTable @register="registerTable">
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'stat'">
          <div>
            <span
              v-if="record.stat"
              :class="STAGER_ENUM[record.stat]"
              class="rounded-[2px] inline-block p-1"
            >
              {{ stateR['s' + record.stat] }}
            </span>
          </div>
        </template>
        <template v-if="column.key === 'action'">
          <TableAction
            :actions="[
              {
                label: t('查看'),
                onClick: openDrawerHandle.bind(null, record),
              },
              {
                label: record.btnText,
                ifShow: record.btnText !== '',
                onClick: openModalHandle.bind(null, record),
              },
            ]"
          />
        </template>
      </template>
      <template #toolbar> </template>
    </BasicTable>
    <RectificationModal
      @register="registerModal"
      destroyOnClose
      @load-data="reload"
      @close-modal="closeModal"
    />
    <DetailsDrawer
      @register="registerDrawer"
      @load-data="reload"
      @close-drawer="closeDrawer"
      ref="drawerRef"
    />
  </div>
</template>

<script lang="ts" setup>
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useRectificationList } from './hooks/useRectificationList';
  import RectificationModal from './component/RectificationModal.vue';
  import DetailsDrawer from './component/DetailsDrawer.vue';
  import { useI18n } from '/@/hooks/web/useI18n';
  import { stateR, STAGER_ENUM } from '../type';
  import { onMounted, watch, ref } from 'vue';
  import { useRoute } from 'vue-router';
  import { router } from '/@/router';
  const { t } = useI18n();
  const route = useRoute();
  const {
    registerTable,
    reload,
    registerModal,
    closeModal,
    closeDrawer,
    openModalHandle,
    registerDrawer,
    openDrawerHandle,
    openDrawer,
  } = useRectificationList();
  onMounted(() => {
    if (route.query.id) {
      openDrawer(true, { id: String(route.query.id) });
    }
  });
  const drawerRef = ref();
  const loadDrawer = () => {
    if (drawerRef.value) {
      closeDrawer();
    }
  };
  watch(
    () => router.currentRoute.value,
    () => {
      loadDrawer();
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
