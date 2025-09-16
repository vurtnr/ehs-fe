<template>
  <div>
    <Table :columns="columns" :data-source="list" :pagination="false">
      <template #sex="{ column, record }">
        <div>
          <Select
            :value="record[column.dataIndex]"
            @change="(val) => handleChange(val, record, column.dataIndex)"
            class="w-full"
          >
            <SelectOption value="1">男</SelectOption>
            <SelectOption value="2">女</SelectOption>
          </Select>
        </div>
      </template>
      <template #partyPhone="{ column, record }">
        {{ record[column.dataIndex] }}
      </template>
      <template #employer="{ column, record }">
        <div>
          <a-input
            :value="record[column.dataIndex]"
            @change="(e) => handleChange(e.target.value, record, column.dataIndex)"
            :rules="[{ required: true, message: '请输入雇佣方', maxLength: 50 }]"
          />
        </div>
      </template>
      <template #injuredEnums="{ column, record }">
        <Select
          :value="record[column.dataIndex]"
          mode="multiple"
          @change="(val) => handleChange(val, record, column.dataIndex)"
          :rules="[{ required: true, message: '请选择人体受伤部位' }]"
          class="w-full"
        >
          <SelectOption v-for="(item, k) in injured" :key="k" :value="item.value">{{
            item.label
          }}</SelectOption>
        </Select>
      </template>
      <template #injureDesc="{ column, record }">
        <Input
          :value="record[column.dataIndex]"
          @change="(e) => handleChange(e.target.value, record, column.dataIndex)"
          :rules="[{ required: true, message: '请输入内容', max: 50 }]"
        />
      </template>
    </Table>
  </div>
</template>
<script lang="ts" setup>
  import { Select, SelectOption, Input, Table } from 'ant-design-vue';
  import { ref, watch, nextTick, watchEffect } from 'vue';
  import { useAccidentStore } from '../store/index';
  import { Items } from '../datas';
  const store = useAccidentStore();
  let injured = ref<Items[]>([]);
  //处理枚举数据
  const filterData = (val: Record<string, Record<number, string>>, name: string) => {
    let item = Object.values(val[name]);
    let data: Items[] = item.map((item, k) => {
      return {
        label: item,
        value: k.toString(),
      };
    });
    return data;
  };
  watch(
    () => ({
      accdict: store.getAccDict,
      people: store.getPeoples,
    }),
    (newValues, _) => {
      if (newValues.accdict.injured) {
        injured.value = filterData(newValues.accdict, 'injured'); //不安全行为
        // if (Object.keys(store.getDraftData).length == 0) {
        list.value = newValues.people.map((item) => {
          return {
            partyPhone: item.partyPhone,
            partyInfo: item.partyInfo,
            partyId: item.emplid,
            isInjured: 1,
            sex: item.sex?.toString() || '',
            injuredEnums: item.injuredEnums?.map(String) || [],
            injureDesc: item.injureDesc || '',
            employer: item.employer || '',
          };
        });
        // }
        console.log('Old values:', list.value);
      }
    },
    {
      deep: true, // 开启深度监听
      immediate: false,
    },
  );
  // const edit = (key: string) => {
  //     editableData[key] = cloneDeep(dataSource.value.filter(item => key === item.key)[0]);
  //   };
  //   const save = (key: string) => {
  //     Object.assign(dataSource.value.filter(item => key === item.key)[0], editableData[key]);
  //     delete editableData[key];
  //   };

  const columns = [
    {
      title: '姓名',
      dataIndex: 'partyInfo',
      key: 'partyInfo',
      slots: { customRender: 'partyInfo' },
    },
    { title: '性别', dataIndex: 'sex', key: 'sex', slots: { customRender: 'sex' } },
    {
      title: '联系方式',
      dataIndex: 'partyPhone',
      key: 'partyPhone',
      slots: { customRender: 'partyPhone' },
    },
    {
      title: '雇佣方',
      dataIndex: 'employer',
      key: 'employer',
      slots: { customRender: 'employer' },
    },
    {
      title: '受伤人体部位',
      dataIndex: 'injuredEnums',
      key: 'injuredEnums',
      slots: { customRender: 'injuredEnums' },
    },
    {
      title: '人员伤情描述',
      dataIndex: 'injureDesc',
      key: 'injureDesc',
      slots: { customRender: 'injureDesc' },
    },
  ];

  const list: any = ref([]);
  const handleChange = (value, record, dataIndex) => {
    nextTick(() => {
      list.value = list.value.map((item) => {
        if (item.partyInfo == record.partyInfo) {
          item[dataIndex] = value;
        }
        return item;
      });
      store.setPeopleList(list.value);
    });

    watchEffect(() => {
      let data: Record<string, any> = store.getDraftData;
      if (Object.keys(data).length != 0 && store.getAddType != 1) {
        nextTick(() => {
          store.setPeopleList(data.parties);
          // let val = data.parties.map((item) => {
          //   return {
          //     partyInfo: item.partyInfo,
          //     partyPhone: item.partyPhone,
          //     emplid: item.emplid,
          //   };
          // });
          console.log(list.value, 'aaaaaaaaaqqqqqqqqqqqqqqq');
        });
      }
    });
  };
</script>
<style lang="less" scoped></style>
