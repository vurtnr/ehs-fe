<template>
  <Space>
    <Label v-if="showLabel">{{ t('component.modules.p_label') }}</Label>
    <Select
      v-model:value="province"
      :options="provinces"
      :placeholder="t('component.modules.province')"
      @change="handleChangeProvince"
    />
    <Label v-if="showLabel">{{ t('component.modules.c_label') }}</Label>
    <Select
      v-model:value="city"
      :options="cities"
      :placeholder="t('component.modules.city')"
      @change="handleChangeCity"
    />
    <Label v-if="showLabel && showArea">{{ t('component.modules.a_label') }}</Label>
    <Select
      v-if="showArea"
      v-model:value="area"
      :placeholder="t('component.modules.area')"
      :options="areas"
      @change="handleChangeArea"
    />
  </Space>
</template>

<script setup lang="ts">
  import { Space, Select } from 'ant-design-vue';
  import { useI18n } from '/@/hooks/web/useI18n';
  import { ref, computed } from 'vue';
  import { propTypes } from '/@/utils/propTypes';
  import AreaData from '/@/utils/area.json';
  import Qatar from '/@/utils/qatar.json';
  import { createLocalStorage } from '/@/utils/cache';
  import { LOCALE_KEY } from '/@/enums/cacheEnum';
  import { onMountedOrActivated } from '/@/hooks/core/onMountedOrActivated';

  const ls = createLocalStorage();

  const local = ls.get(LOCALE_KEY);

  const showArea = computed(() => local?.locale !== 'en');

  interface Option {
    value: string;
    label: string;
    children?: Array<Option>;
  }

  interface SelectParams {
    province: string;
    city: string;
    area: string;
    regionCode: string;
  }

  const { t } = useI18n();

  const provinces = ref<Array<Option>>([]);
  const cities = ref<Array<Option>>([]);
  const areas = ref<Array<Option>>([]);
  const province = ref<string>();
  const city = ref<string>();
  const area = ref<string>();
  const regionCode = ref<Array<string>>([]);
  const regionName = ref<Array<string>>([]);
  const props = defineProps({
    search: propTypes.bool.def(false),
  });

  const showLabel = computed(() => props.search);

  function handleChangeProvince(value, option) {
    if (value) {
      regionCode.value = [];
      regionName.value = [];
      regionCode.value[0] = value;
      regionName.value[0] = option.label;
      city.value = undefined;
      area.value = undefined;
      areas.value = [];
      cities.value = option.children;
    }
  }
  function handleChangeCity(value, option) {
    if (value) {
      regionCode.value[2] = '';
      regionName.value[2] = '';
      regionCode.value[1] = value;
      regionName.value[1] = option.label;
      area.value = undefined;
      areas.value = option.children;
    }
  }
  function handleChangeArea(value, option) {
    if (value) {
      regionCode.value[2] = value;
      regionName.value[2] = option.label;
    }
  }

  function getProvinceCityArea() {
    return {
      regionCode,
      regionName,
    };
  }

  function resetProvinceCityArea() {
    province.value = undefined;
    city.value = undefined;
    area.value = undefined;
  }

  function setProvinceCityArea(params: SelectParams) {
    let regions: string[] = [];
    if (params.regionCode !== '') {
      regions = params.regionCode.split(',');
      regionCode.value = regions;
      if (regions[0]) {
        cities.value = provinces.value.filter(
          (province: Option) => province.value === regions[0],
        )[0].children as Array<Option>;
        province.value = regions[0];
      }
      if (regions[1]) {
        areas.value = cities.value.filter((city: Option) => city.value === regions[1])[0]
          .children as Array<Option>;
        city.value = regions[1];
      }
      if (regions[2]) {
        area.value = regions[2];
      }
    }
    regionName.value[0] = params.province;
    regionName.value[1] = params.city;
    regionName.value[2] = params.area;
  }
  defineExpose({
    getProvinceCityArea,
    setProvinceCityArea,
    resetProvinceCityArea,
  });

  onMountedOrActivated(() => {
    if (local?.locale === 'en') {
      provinces.value = Qatar;
    } else {
      provinces.value = AreaData;
    }
  });
</script>
<style scoped></style>
