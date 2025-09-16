<template>
  <div>
    <div class="m-4 mb-0">
      <a-card :bordered="false">
        <div class="flex">
          <div class="w-60 pr-2">
            <a-input
              v-model:value="redeemCode"
              :placeholder="t('giftExchange.search.verification')"
            />
          </div>
          <a-button color="primary" @click="exchangeGift">{{
            t('giftExchange.search.exchangeGift')
          }}</a-button>
          <a-button type="link" @click="handleHelp">{{
            t('giftExchange.search.help')
          }}</a-button>
        </div>
      </a-card>
    </div>
    <BasicTable @register="registerTable">
      <template #toolbar>
        <a-button type="primary" :loading="loading" @click="handleExport"
          >{{ t('giftExchange.table.handleExport') }}
        </a-button>
      </template>
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'stateName'">
          <Tag :color="getColor(record.state)">
            {{ record.stateName }}
          </Tag>
        </template>
      </template>
    </BasicTable>
    <Modal @register="registerModal" :giftData="giftData" @reload="reload" />
  </div>
</template>
<script lang="ts" setup>
  import { BasicTable } from '/@/components/Table';
  import { useGiftExchange } from './hook';
  import { Tag } from 'ant-design-vue';
  import Modal from './Modal.vue';
  const {
    loading,
    redeemCode,
    giftData,
    registerTable,
    handleExport,
    registerModal,
    exchangeGift,
    t,
    reload,
    handleHelp,
    getColor
  } = useGiftExchange();
</script>
<style>
  .ant-card-body {
    padding: none;
  }
</style>
