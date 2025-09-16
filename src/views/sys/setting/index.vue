<template>
  <PageWrapper :title="t('setting.form.title')" contentBackground contentClass="p-4">
    <BasicForm @register="register">
      <template #image>
        <a-upload
          v-model:file-list="fileList"
          name="image"
          list-type="picture-card"
          :headers="header"
          :action="uploadUrl"
          @change="handleChange"
          @preview="handlePreview"
          :before-upload="beforeUpload"
        >
          <div v-if="fileList?.length === 0">
            <loading-outlined v-if="loading" />
            <plus-outlined v-else />
            <div style="margin-top: 8px">Upload</div>
          </div>
        </a-upload>
        <Modal
          :visible="previewVisible"
          :title="previewTitle"
          :footer="null"
          @cancel="handleCancel"
        >
          <img alt="example" style="width: 100%" :src="previewImage" />
        </Modal>
      </template>
      <template #phone>
        <ChoseCountry
          @change-code="handleChangeCountry"
          @change-phone="handleChangePhone"
          ref="phoneModule"
        />
      </template>
    </BasicForm>
  </PageWrapper>
</template>

<script setup lang="ts">
  import { BasicForm } from '/@/components/Form/index';
  import { PageWrapper } from '/@/components/Page';
  import { Modal } from 'ant-design-vue';
  import { ChoseCountry } from '/@/components/Modules';
  import { useSystemSetting } from './hook';
  const {
    fileList,
    loading,
    uploadUrl,
    header,
    register,
    handleChange,
    handlePreview,
    handleCancel,
    previewVisible,
    previewImage,
    previewTitle,
    clearValidate,
    setFieldsValue,
    phoneModule,
    t,
    beforeUpload,
  } = useSystemSetting();
  // const phoneModule = ref();
  const handleChangeCountry = (value) => {
    setFieldsValue({ phoneLocationCode: value });
    value && clearValidate('leaderPhone');
  };
  const handleChangePhone = (e) => {
    setFieldsValue({ leaderPhone: e.target.value });
    e.target.value && clearValidate('leaderPhone');
  };
</script>
<style scoped></style>
