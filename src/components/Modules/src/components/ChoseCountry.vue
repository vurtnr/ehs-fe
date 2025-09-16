<template>
  <Space class="phoneModule">
    <Select
      v-model:value="country"
      style="width: 110px"
      :placeholder="t('component.modules.country')"
      option-label-prop="children"
      :disabled="forbidden"
      @change="handleChangeLocationCode"
    >
      <SelectOption value="86" label="China">
        <div class="flex items-center">
          <img :src="China" alt="china" width="20" height="20" />
          &nbsp;&nbsp;+86
        </div>
      </SelectOption>
      <SelectOption value="974" label="Qatar">
        <div class="flex items-center">
          <img :src="Qatar" alt="china" width="20" height="20" />
          &nbsp;&nbsp;+974
        </div>
      </SelectOption>
    </Select>
    <Input
      v-model:value="phone"
      :disabled="forbidden"
      :placeholder="t('component.modules.phone')"
      @change="handleChangePhone"
    />
  </Space>
</template>

<script setup lang="ts">
  import { Select, SelectOption, Input, Space } from 'ant-design-vue';
  import China from '/@/assets/images/flag/cn.png';
  import Qatar from '/@/assets/images/flag/qatar.png';
  import { useI18n } from '/@/hooks/web/useI18n';
  import { ref } from 'vue';

  const country = ref<string>('86');
  const phone = ref<string>('');
  const { t } = useI18n();

  const emit = defineEmits(['changeCode', 'changePhone']);
  defineProps({
    forbidden: {
      type: Boolean,
    },
  });
  function handleChangeLocationCode(value) {
    emit('changeCode', value);
  }

  function handleChangePhone(e) {
    emit('changePhone', e);
  }

  function handleSetCountryAndPhone(locationCode, phoneCall) {
    country.value = locationCode;
    phone.value = phoneCall;
  }

  function handleGetPhoneLocationCode() {
    return [country.value, phone.value];
  }

  defineExpose({
    handleSetCountryAndPhone,
    handleGetPhoneLocationCode,
  });
</script>
<style lang="less" scoped>
  .phoneModule {
    width: 100%;
    :deep(.ant-space-item) {
      &:nth-child(2) {
        width: 100%;
      }
    }
  }
</style>
