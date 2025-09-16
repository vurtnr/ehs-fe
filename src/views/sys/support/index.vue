<template>
  <PageWrapper :title="t('sys.support.title')" contentBackground contentClass="p-4">
    <div class="w-full grid grid-cols-2 gap-4">
      <div class="col-span-1">
        <BasicForm @register="register">
          <template #phone>
            <ChoseCountry
              @change-code="handleChangeCountry"
              @change-phone="handleChangePhone"
              ref="country"
            />
          </template>
          <template #image>
            <a-upload
              v-model:file-list="fileList"
              name="image"
              :headers="header"
              :action="uploadUrl"
              list-type="picture-card"
              :before-upload="beforeUpload"
              @change="handleChange"
              @preview="handlePreview"
            >
              <div v-if="fileList.length < 6">
                <PlusOutlined />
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
        </BasicForm>
      </div>
    </div>
  </PageWrapper>
</template>

<script setup lang="ts">
  import { PlusOutlined } from '@ant-design/icons-vue';
  import { PageWrapper } from '/@/components/Page';
  import { BasicForm } from '/@/components/Form/index';
  import { Modal } from 'ant-design-vue';
  import { ChoseCountry } from '/@/components/Modules';
  import { useSupport } from './hook';
  import { useI18n } from '../../../hooks/web/useI18n';

  const { t } = useI18n();

  const {
    fileList,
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
    country,
    beforeUpload,
  } = useSupport();

  const handleChangeCountry = (value) => {
    setFieldsValue({ phoneLocationCode: value });
    value && clearValidate('phone');
  };
  const handleChangePhone = (e) => {
    setFieldsValue({ phone: e.target.value });

    e.target.value && clearValidate('phone');
  };
</script>
<style scoped></style>
