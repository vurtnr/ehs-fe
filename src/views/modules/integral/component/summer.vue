<template>
  <BasicTable @register="registerTableSummer">
    <template #toolbar class="float-left">
      <p class="float-left inline-block w-full"
        ><span class="text-red-600">手工发放及扣减的积分不统计在基地的累计发放积分范围内。</span
        ><br />
        累计积分发放：{{ pointsSummary?.totalPoints || 0 }}，累计已兑换礼品数量：{{
          pointsSummary?.giftNumber || 0
        }}，累计已消耗积分：{{ pointsSummary?.consumedPoints || 0 }}</p
      >
    </template>
  </BasicTable>
  <div class="w-full flex pt-2 justify-end absolute right-10 bottom-4px z-1">
    <Space>
      <a-button type="primary" @click="handleClose">{{ t('关闭') }}</a-button>
    </Space>
  </div>
</template>

<script setup lang="ts">
  import { useI18n } from '/@/hooks/web/useI18n';
  import { BasicTable } from '/@/components/Table';
  import { useSummer } from '../hooks/useSummer';
  const { t } = useI18n();
  const emit = defineEmits(['close-modal']);
  const { registerTableSummer, pointsSummary } = useSummer();
  const handleClose = () => {
    emit('close-modal');
  };
</script>
