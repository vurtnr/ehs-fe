<template>
  <Transfer
    v-model:target-keys="targetKeys"
    :data-source="baseStationList"
    :disabled="disabled"
    :titles="[t('user.powerStation.selected'), t('user.powerStation.unselected')]"
    :show-search="true"
    :filter-option="filterFunc"
    :rowKey="(record) => record.id"
    @change="onChange"
    @search="handleSearch"
  >
    <template #children="{ direction, filteredItems, selectedKeys, onItemSelectAll, onItemSelect }">
      <Table
        :row-selection="
          getRowSelection({
            selectedKeys,
            onItemSelectAll,
            onItemSelect,
          })
        "
        :pagination="false"
        :columns="direction === 'left' ? leftColumns : rightColumns"
        :data-source="filteredItems"
        size="small"
        :custom-row="
          ({ key }) => ({
            onClick: () => {
              onItemSelect(key, !selectedKeys.includes(key));
            },
          })
        "
      >
        <template #bodyCell="{ column, record }">
          <template v-if="column.key === 'pca'">
            <span class="font-bold">{{ record.province + record.city + record.area }}</span>
          </template>
        </template>
      </Table>
    </template>
  </Transfer>
</template>

<script setup lang="ts">
  import { Transfer, Table } from 'ant-design-vue';
  import { nextTick } from 'vue';
  import { onMountedOrActivated } from '/@/hooks/core/onMountedOrActivated';
  import { propTypes } from '/@/utils/propTypes';
  import { t } from '../data';
  import { useTransfer } from '../hook/transfer';

  const props = defineProps({
    stationData: propTypes.array.def([]),
  });

  onMountedOrActivated(() => {
    initTransferData();
  });

  async function getInitSelected() {
    await nextTick();
    if (props.stationData) {
      targetKeys.value = targetKeys.value?.filter(
        (item) => props.stationData.findIndex((el) => el === item) === -1,
      );
    }
  }

  const {
    leftColumns,
    initTransferData,
    rightColumns,
    targetKeys,
    disabled,
    baseStationList,
    filterFunc,
    onChange,
    handleSearch,
    getRowSelection,
  } = useTransfer();

  defineExpose({
    targetKeys,
    baseStationList,
    getInitSelected,
  });
</script>
<style scoped></style>
