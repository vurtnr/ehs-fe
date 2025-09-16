<template>
  <div class="w-full">
    <Title :title="'纠正预防措施'" />
    <div class="w-11/12 mx-auto">
      <Table :columns="columns" :data-source="list" :pagination="false">
        <template #correctTitle="{ column, record }">
          <div>
            <Input
              :value="record[column.dataIndex]"
              @change="(e) => handleChange(e.target.value, record, column.dataIndex)"
              :rules="[{ required: true, message: '请输入整改措施', maxLength: 5 }]"
            />
          </div>
        </template>
        <template #oprId="{ column, record }">
          <div>
            <Select
              :value="record[column.dataIndex]"
              :rules="[{ required: true, message: '请选择责任人' }]"
              class="w-full min-w-60"
              @search="fetchUser"
              show-search
              :filter-option="false"
              @change="(val) => handleChange(val, record, column.dataIndex)"
            >
              <SelectOption v-for="(item, k) in peopleOption" :key="k" :value="item.value">{{
                item.label
              }}</SelectOption>
            </Select>
          </div>
        </template>
        <template #planTime="{ column, record }">
          <Time :value="record[column.dataIndex]" mode="date" />
          <div>
            <DatePicker
              :value="record[column.dataIndex]"
              class="w-full"
              mode="date"
              valueFormat="YYYY-MM-DD"
              @onUpdate="changeTime"
              @change="(val) => handleChange(val, record, column.dataIndex)"
            />
          </div>
        </template>
        <template #del="{ index }">
          <div>
            <Button type="text" danger @click="dete(index)" class="text-red-600">删除</Button>
          </div>
        </template>
      </Table>
      <Button type="dashed" block @click="add" class="text-[#1890ff]">+ 新增</Button>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import Title from './title.vue';
  import { Select, SelectOption, Input, Table, Button, DatePicker } from 'ant-design-vue';
  import { useCorrective } from '../hooks/corrective';
  const { fetchUser, add, dete, changeTime, handleChange, columns, list , peopleOption } = useCorrective();
  defineExpose({
    list
  })
</script>
<style lang="less" scoped></style>
