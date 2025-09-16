<template>
  <BasicModal
    @register="registerModal"
    v-bind="$attrs"
    width="650px"
    :canFullscreen="false"
    @ok="confirmExchange(giftData.id)"
    :okButtonProps="{ loading: okLoading }"
    @cancel="isHelp ? closeModal : cancel"
  >
    <div v-if="isGift" class="pl-6">
      <div class="flex m-4">
        <div class="mr-30 flex items-center"
          ><span class="font-bold text-xl w-35">{{ t('giftExchange.modal.applicant') }}</span
          ><span>{{ giftData.applicant }}</span></div
        >
        <div class="flex items-center"
          ><span class="font-bold text-xl w-35">{{ t('giftExchange.modal.department') }}</span
          ><span>{{ giftData.deptName }}</span></div
        > 
      </div>
      <div class="flex m-4 m">
        <div class="flex items-center"
          ><span class="font-bold text-xl w-35">{{ t('giftExchange.modal.redeemCode') }}</span
          ><span>{{ giftData.redeemCode }}</span></div
        >
      </div>
      <div class="flex m-4">
        <div class="flex items-center"
          ><span class="font-bold text-xl w-35">{{ t('giftExchange.modal.giftName') }}</span
          ><span>{{ giftData.giftName }}</span></div
        >
      </div>
      <div class="flex m-4">
        <div class="flex items-center"
          ><span class="font-bold text-xl w-35">{{ t('giftExchange.modal.giftPic') }}</span>
          <img class="w-30 h-30" :src="globalLocation + giftData.imgIds" alt="" />
        </div>
      </div>
    </div>
    <div v-if="isHelp">
      <div class="mt-10">
        1
        客户端所有用户兑换的礼品都会进入【礼品兑换】模块中，在页面左上角输入完整的“核销码”后点击“核销礼品”。
      </div>
      <div class="mt-5">2、确认信息后点击“确认”即可为员工核销成功，并发放相应奖品。</div>
      <div class="mt-5">3、列表中员工的“核销状态”更新为“已核销”，即礼品兑换完成</div>
    </div>
  </BasicModal>
</template>
<script setup lang="ts">
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { useGiftExchange } from './hook';
  import { propTypes } from '/@/utils/propTypes';
  import { useGlobSetting } from '/@/hooks/setting';
  import { ref } from 'vue';

  const isHelp = ref(false);
  const isGift = ref(false);
  const [registerModal,{closeModal}] = useModalInner((data) => {
    isHelp.value = data.isHelp;
    isGift.value = data.isGift;
  });
  const emit = defineEmits(['reload'])
  const { t, confirmExchange, cancel, okLoading } = useGiftExchange(closeModal,emit);
  defineProps({
    giftData: propTypes.object.def({}),
    isGift: propTypes.bool.def(false),
    isHelp: propTypes.bool.def(false),
  });

  const { globalLocation } = useGlobSetting();
</script>
