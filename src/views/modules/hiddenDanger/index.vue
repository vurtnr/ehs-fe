<template>
  <div id="danger">
    <div class="tabs">
      <div class="tab" v-for="(value,key) in tabsData" @click="currentTab = key" :key="key" :class="currentTab==key?'active':''">
        {{ key }}
        <Tooltip>
          <template #title>
            <span>{{ value }}</span>
          </template>
          <InfoCircleOutlined v-if="key != '全部'" />
        </Tooltip> 
      </div>
    </div>
    <BasicTable @register="registerTable" >
      <!-- <BasicTable
      @register="registerTable"
      :rowSelection="{ type: 'checkbox', selectedRowKeys: checkedKeys, onChange: onSelectChange }"
    > -->
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'state'">
          <Tag :color="getColor(record.state)">
            {{ state['s' + record.state] }}
          </Tag>
        </template>
        <template v-if="column.key === 'action'">
          <!-- <template #actions="{ column, record }"> -->
          <TableAction
            :actions="[
              {
                label: t('查看'),
                onClick: handleClick.bind(null, record.hiddenDangerNo, 'look'),
              },
              {
                label: record.state === 1 ? t('驳回') : t('退回'),
                onClick: handleClick.bind(null, record.id, 'reject', record.state),
                disabled:
                  !(record.button.indexOf('4') != -1) && !(record.button.indexOf('5') != -1),
              },
              {
                label: t('指派'),
                onClick: handleClick.bind(
                  null,
                  record.id,
                  'assign',
                  record.state,
                  record.createTime,
                  undefined,
                  record.bu
                ),
                disabled:
                  !(record.button.indexOf('1') != -1) &&
                  !(record.button.indexOf('6') != -1) &&
                  !(record.button.indexOf('8') != -1),
              },
              {
                label: t('完成'),
                onClick: handleClick.bind(
                  null,
                  record.id,
                  'complete',
                  record.state,
                  record.assignATime,
                ),
                disabled: !(record.button.indexOf('2') != -1),
              },
              {
                label: t('验证'),
                onClick: handleClick.bind(
                  null,
                  record.id,
                  'test',
                  record.state,
                  record.completeTime,
                ),
                disabled: !(record.button.indexOf('3') != -1),
              },
            ]"
            :dropDownActions="[
              {
                label: t('关闭'),
                // color: 'error',
                onClick: handleClick.bind(null, record.id, 'close'),
                disabled: !(record.state != 8 && record.button.indexOf('10') != -1),
              },
              {
                label: t('编辑'),
                onClick: handleClick.bind(
                  null,
                  record.id,
                  'upload',
                  undefined,
                  undefined,
                  record.hiddenDangerNo,
                ),
                disabled:
                  (record.informant != empno ||
                  record.state != 1) &&
                  record.button.indexOf('7') == -1 && record.button.indexOf('9') == -1,
              },
            ]"
          />
        </template>
      </template>
      <template #toolbar>
        <a-button type="primary" @click="uploadModal('upload')">{{ t('上报隐患') }}</a-button>
        <a-button type="primary" @click="uploadModal('batchUpload')">{{
          t('批量上报隐患')
        }}</a-button>
        <a-button type="primary" ghost @click="myJob">{{ t('待我处理') }}</a-button>
        <!-- <a-button type="primary" @click="handleClick('joker', 'reject')">{{ t('驳回') }}</a-button> -->
        <!-- <a-button type="primary" @click="handleClick('joker', 'assign')">{{ t('指派') }}</a-button> -->
        <!-- <a-button type="primary" @click="handleClick('joker', 'complete')">{{ t('完成') }}</a-button> -->
        <!-- <a-button type="primary" @click="handleClick('joker', 'test')">{{ t('验证') }}</a-button> -->
        <a-button type="primary" @click="overdue">{{ t('逾期隐患') }}</a-button>
        <a-button type="primary" ghost @click="handleExport">{{ t('导出') }}</a-button>
        <!-- <a-button type="primary" danger @click="handleClick('', 'del')">{{ t('删除') }}</a-button> -->
      </template>
    </BasicTable>
    <DangerModal
      @register="registerModal"
      destroyOnClose
      @load-data="reload"
      @loadDrawer="loadDrawer"
    />
    <dangerDrawer @register="registerDrawer" @handle-click="handleClick" ref="drawerRef" />
  </div>
</template>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue';
  import { useRoute } from 'vue-router';
  import { Tag,Tooltip } from 'ant-design-vue';
  import DangerModal from './component/dangerModal.vue';
  import dangerDrawer from './component/dangerDrawer.vue';
  import { BasicTable, TableAction } from '/@/components/Table';
  import { useListData } from './hooks/useList';
  import {tabsData} from './data'
  import { InfoCircleOutlined } from '@ant-design/icons-vue'
  // import { selectDeviceParent } from './services';
  import { useI18n } from '/@/hooks/web/useI18n';
  import { state } from './tableData';
  import { useUserStore } from '/@/store/modules/user';
  const userStore = useUserStore();
  const empno = ref<string>('');
  

  const route = useRoute();
  onMounted(() => {
    // selectDeviceParent();
    empno.value = userStore.getUserInfo.empno;

    if (
      route.params.hiddenDangerNo &&
      route.params.hiddenDangerNo !== '' &&
      route.params.hiddenDangerNo !== ':hiddenDangerNo'
    ) {
      openDrawer(true, String(route.params.hiddenDangerNo));
    }
  });
  const { t } = useI18n();
  const drawerRef = ref();
  const loadDrawer = () => {
    drawerRef.value.loadDrawer();
  };
  const {
    registerTable,
    registerModal,
    handleClick,
    // checkedKeys,
    // onSelectChange,
    reload,
    registerDrawer,
    openDrawer,
    myJob,
    uploadModal,
    handleExport,
    getColor,
    overdue,
    currentTab
  } = useListData();
</script>
<style scoped>
.tabs{
  margin: 16px 16px 0;
  padding: 10px;
  display: flex;
  background-color: #fff;
  .tab{
    padding: 3px 10px;
  }
  .tab:hover{
    color: rgb(64,169,255);
    cursor: pointer;
  }
  .active{
    border-bottom: 2px solid rgb(18, 138, 243);
  }
}
</style>
