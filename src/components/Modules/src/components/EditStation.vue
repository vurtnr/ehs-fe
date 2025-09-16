<template>
  <BasicForm @register="register">
    <template #pca>
      <SelectArea ref="pca" />
    </template>
    <template #longlat="{ model }">
      <div class="w-full grid grid-cols-2 gap-4">
        <div class="col-span-1">
          <InputNumber v-model:value="model['lng']" class="w-full">
            <template #addonAfter>
              <Select v-model:value="longitude" style="width: 80px">
                <SelectOption value="°E">°E</SelectOption>
                <SelectOption value="°W">°W</SelectOption>
              </Select>
            </template>
          </InputNumber>
        </div>
        <div class="col-span-1">
          <InputNumber v-model:value="model['lat']" class="w-full">
            <template #addonAfter>
              <Select v-model:value="latitude" style="width: 80px">
                <SelectOption value="°N">°N</SelectOption>
                <SelectOption value="°S">°S</SelectOption>
              </Select>
            </template>
          </InputNumber>
        </div>
      </div>
    </template>
    <template #image>
      <a-upload
        v-model:file-list="fileList"
        name="image"
        list-type="picture-card"
        :headers="header"
        :action="uploadUrl"
        @change="handleChange"
        @preview="handlePreview"
        @remove="handleRemove"
        :beforeUpload="beforeUploadPic"
        accept=".png, .jpg, .gif"
      >
        <div v-if="fileList?.length === 0">
          <loading-outlined v-if="loading" />
          <plus-outlined v-else />
          <div style="margin-top: 8px">Upload</div>
        </div>
      </a-upload>
      <Modal :visible="previewVisible" :title="previewTitle" :footer="null" @cancel="handleCancel">
        <img alt="example" style="width: 100%" :src="previewImage" />
      </Modal>
    </template>
  </BasicForm>
</template>

<script setup lang="ts">
  import { PlusOutlined, LoadingOutlined } from '@ant-design/icons-vue';
  import SelectArea from './SelectArea.vue';
  import { BasicForm } from '/@/components/Form/index';
  import { Modal, InputNumber, Select, SelectOption } from 'ant-design-vue';
  import { useEditStation } from '../hook/useEditStation';

  const {
    uploadUrl,
    register,
    header,
    handleChange,
    handlePreview,
    handleRemove,
    handleCancel,
    fileList,
    loading,
    previewVisible,
    previewTitle,
    previewImage,
    getFieldsValue,
    setFieldsValue,
    beforeUploadPic,
    longitude,
    latitude,
    pca,
    validate,
    setFileList,
  } = useEditStation();

  defineExpose({
    getFormData,
    setFormData,
  });

  /**
   * 获取form表单的📄
   */
  async function getFormData() {
    try {
      await validate();
      return {
        ...getFieldsValue(),
        ...pca.value.getProvinceCityArea(),
        lng: getFieldsValue()['lng'] ? getFieldsValue()['lng'] + ' ' + longitude.value : '',
        lat: getFieldsValue()['lat'] ? getFieldsValue()['lat'] + ' ' + latitude.value : '',
      };
    } catch (e) {
      return Promise.reject(e);
    }
  }

  /**
   *
   * @param params 表单绑定值
   * 赋值form
   */
  function setFormData(params: Station) {
    const lng = params.lng!.split(' ');
    const lat = params.lat!.split(' ');
    const { province, city, area, picPath, regionCode } = params;
    pca.value.setProvinceCityArea({ province, city, area, regionCode });
    params.lng = lng[0];
    params.lat = lat[0];
    longitude.value = lng[1];
    latitude.value = lat[1];
    setFileList(picPath as string);
    setFieldsValue(params);
  }
</script>
<style scoped></style>
