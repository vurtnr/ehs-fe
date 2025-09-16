<template>
  <div>
    <BasicForm @register="registerForm">
      <template #upload>
        <Upload @set-file-value="setFileValue" />
      </template>
      <template #select-opr>
        <div>
          <Select
            :value="selectValue"
            placeholder="请选择完成人"
            class="w-full min-w-60"
            @search="fetchUser"
            show-search
            :filter-option="false"
            @change="(val) => handleChange(val)"
            @blur="() => blurHandle()"
          >
            <SelectOption v-for="(item, k) in peopleOption" :key="k" :value="item.value">{{
              item.label
            }}</SelectOption>
          </Select>
        </div>
      </template>
    </BasicForm>
    <div
      class="absolute bottom-0 py-2 pr-2 left-0 w-full text-right border-top-[1px] border-light-[#f5f5f5]"
    >
      <Space>
        <Button @click="cancel">取消</Button>
        <Button type="primary" @click="handleSubmit">确认</Button>
      </Space>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { BasicForm } from '/@/components/Form';
  import { Space, Button, Select, SelectOption } from 'ant-design-vue';
  import { useCompleteForm } from '../hooks/useCompleteForm';
  import Upload from '../component/Upload.vue';
  import { onMounted } from 'vue';
  import dayjs from 'dayjs';
  const emit = defineEmits(['close-and-load']);
  const props = defineProps({
    data: Object,
  });
  const {
    cancel,
    handleSubmit,
    registerForm,
    setFieldsValue,
    setFileValue,
    blurHandle,
    fetchUser,
    handleChange,
    peopleOption,
    selectValue,
  } = useCompleteForm(emit, props);
  onMounted(() => {
    selectValue.value = props.data?.oprInfos;
    const currentTime = dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss');
    setFieldsValue({ oprInfo: props.data?.oprInfos, oprTime: currentTime });
  });
</script>
