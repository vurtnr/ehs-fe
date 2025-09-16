<template>
  <div ref="drawer">
    <BasicDrawer
      @register="register"
      :title="'详情'"
      :isDetail="true"
      width="700px"
      v-bind="$attrs"
      :closable="false"
    >
      <template #titleToolbar>
        <div
          v-if="
            (dataInfo?.stat === 1 || dataInfo?.stat === 3) &&
            useStore.getUserInfo.empno === dataInfo?.oprInfos.split('-')[1]
          "
          @click="openModalHandleInfo(dataInfo, '完成')"
          class="inline-block rounded-[2px] p-2 text-[#fff] cursor-pointer hover:opacity-80 text-[14px] bg-[#008bd6fe]"
          >完成整改</div
        >
        <div
          v-if="
            dataInfo?.stat === 2 &&
            useStore.getUserInfo.empno === dataInfo?.createInfo.split('-')[1]
          "
          @click="openModalHandleInfo(dataInfo, '验收')"
          class="inline-block rounded-[2px] p-2 text-[#fff] cursor-pointer hover:opacity-80 text-[14px] bg-[#008bd6fe]"
          >验收</div
        >
      </template>
      <div><DetailsInfo :data="dataInfo" /></div
    ></BasicDrawer>
    <RectificationModal
      @register="registerModal"
      destroyOnClose
      @load-data="reload"
      @close-modal="closeModal"
    />
  </div>
</template>
<script setup lang="ts">
  import RectificationModal from '../component/RectificationModal.vue';
  import { useDetailsDrawer } from '../hooks/useDetailsDrawer';
  import DetailsInfo from './DetailsInfo.vue';
  const { register, BasicDrawer, dataInfo } = useDetailsDrawer();
  import { useUserStore } from '/@/store/modules/user';
  const useStore = useUserStore();
  import { useRectificationList } from '../hooks/useRectificationList';
  const { openModalHandle, registerModal, closeModal } = useRectificationList();
  const emit = defineEmits(['load-data', 'close-drawer']);
  const reload = () => {
    emit('load-data');
  };
  const openModalHandleInfo = (dataInfo, _btnText) => {
    emit('close-drawer');
    const params = dataInfo;
    params.btnText = _btnText;
    openModalHandle(params);
  };
</script>
