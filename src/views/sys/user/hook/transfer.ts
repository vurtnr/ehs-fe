import { t } from '../data';
import { ref, nextTick } from 'vue';
import { selectDeviceOrgWithPage } from '../service';

export const useTransfer = () => {
  // 穿梭框左边
  const leftTableColumns = [
    {
      dataIndex: 'baseName',
      title: t('user.powerStation.stationName'),
      key: 'baseName',
    },
  ];
  // 穿梭框右边
  const rightTableColumns = [
    {
      dataIndex: 'baseName',
      title: t('user.powerStation.stationName'),
      key: 'baseName',
    },
    {
      dataIndex: 'pca',
      title: t('user.powerStation.zoning'),
      key: 'pca',
    },
  ];
  const leftColumns = ref<Array<Record<string, string>>>(leftTableColumns);
  const rightColumns = ref<Array<Record<string, string>>>(rightTableColumns);
  const baseStationList = ref<Array<Record<string, any>>>([]);
  const targetKeys = ref<string[]>();
  const disabled = ref<boolean>(false);

  const onChange = (nextTargetKeys: string[]) => {
    console.log('nextTargetKeys', nextTargetKeys);
  };

  const handleSearch = (dir: string, value: string) => {
    console.log('search:', dir, value);
  };
  const getRowSelection = ({
    selectedKeys,
    onItemSelectAll,
    onItemSelect,
  }: Record<string, any>) => {
    return {
      onSelectAll(selected: boolean, selectedRows: Record<string, string | boolean>[]) {
        const treeSelectedKeys = selectedRows
          .filter((item) => !item.disabled)
          .map(({ key }) => key);
        onItemSelectAll(treeSelectedKeys, selected);
      },
      onSelect({ key }: Record<string, string>, selected: boolean) {
        onItemSelect(key, selected);
      },
      selectedRowKeys: selectedKeys,
    };
  };
  // 搜素筛选
  const filterFunc = (inputValue: string, item: { baseName: string }) => {
    return item.baseName.indexOf(inputValue as string) > -1;
  };

  // 初始化数据

  const initTransferData = async () => {
    await nextTick();
    const res = await selectDeviceOrgWithPage();
    baseStationList.value = res.records;
    targetKeys.value = baseStationList.value.map((item) => item.id);
  };

  return {
    leftColumns,
    rightColumns,
    onChange,
    handleSearch,
    getRowSelection,
    filterFunc,
    baseStationList,
    targetKeys,
    disabled,
    initTransferData,
  };
};
