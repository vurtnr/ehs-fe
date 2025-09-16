<template>
  <div class="w-full h-full">
    <BasicDrawer
      v-bind="$attrs"
      @register="registerDrawer"
      :closable="false"
      :title="drawerTitle"
      :isDetail="true"
      @close="closeInfo"
      destroyOnClose
      :showFooter="true"
      forceRender
    >
      <template #footer>
        <div class="w-full h-full flex items-center justify-center gap-5">
          <a-button type="primary" @click="handleSubmitReport(true)"
            >{{ buttonMap.get(busType) }}
          </a-button>
          <a-button @click="handleSubmitReport(false)" v-if="!draftNo">保存草稿</a-button>
          <a-button danger @click="showTipsModal">取消</a-button>
        </div>
      </template>
      <CreateReport
        :report-type="busType"
        :report-id="reportId"
        :add-type="addType"
        :edit-type="editType"
        :key="busType"
        ref="child"
        @close-drawer="handleCancelDrawer"
      />
    </BasicDrawer>
    <!-- <ModalTips
      @register="registerTipsModal"
      @close-drawer="closeTipModal"
      :key="new Date().getTime()"
    /> -->
    <Modal
      v-bind="$attrs"
      :visible="isShow"
      destroyOnClose
      title="关闭提示"
      :min-height="100"
      :closable="false"
      :maskClosable="false"
      :canFullscreen="false"
      @cancel="isShow = false"
      @ok="closeTipModal"
    >
      <div class="w-full h-full flex items-center justify-center text-red-500">
        <div class="py-10">
          <ExclamationCircleOutlined />
          <span class="font-semibold px-4">您的数据尚未保存，是否确定离开？</span>
        </div>
      </div>
    </Modal>
  </div>
</template>
<script lang="ts" setup>
  import CreateReport from './CreateReport.vue';
  import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
  // import ModalTips from './ModalTips.vue';
  import { BasicDrawer, useDrawerInner } from '/@/components/Drawer';
  import { useCreateReport } from '../hooks/useCreateReport';
  // import { useModal } from '/@/components/Modal';
  import { Modal } from 'ant-design-vue';
  import { ref } from 'vue';

  // const [registerTipsModal, { openModal, closeModal }] = useModal();
  const child = ref();
  const drawerTitle = ref<string>();
  const busType = ref<number>(1);
  const reportId = ref<number>();
  const addType = ref<number>(1);
  const editType = ref<string>();
  const draftNo = ref<boolean>(false);
  const isShow = ref<boolean>(false);
  const [registerDrawer] = useDrawerInner(async (data) => {
    drawerTitle.value = data.title;
    busType.value = data.type;
    reportId.value = data.reportId;
    addType.value = data.addType;
    editType.value = data.editType;
    draftNo.value = data.draftNo;
  });

  // 不重置会导致每次打开抽屉会传两次数据过去导致编辑时调用两边草稿接口
  const closeInfo = () => {
    reportId.value = undefined;
    editType.value = '';
  };

  async function handleSubmitReport(type: boolean) {
    await child.value.handleSubmitReport(type);
  }

  function showTipsModal() {
    // openModal();
    isShow.value = true;
  }

  function closeTipModal() {
    // closeModal();
    isShow.value = false;
    handleCancelDrawer();
  }

  const emits = defineEmits(['close', 'reload']);

  function handleCancelDrawer() {
    closeInfo();
    emits('close');
  }

  const { buttonMap } = useCreateReport(busType.value);
</script>
<style lang="less"></style>
