<template>
  <BasicModal
    @register="registerModal"
    v-bind="$attrs"
    title="上架新品"
    width="800px"
    :canFullscreen="false"
    okText="保存"
    @ok="handleSubmit"
    @cancel="cancel"
    :showOkBtn="!isUpdate"
  >
    <BasicForm @register="register">
      <template #image>
        <a-upload
          v-model:file-list="fileList"
          name="image"
          :headers="header"
          :action="uploadUrl"
          list-type="picture-card"
          :before-upload="beforeUpload"
          @preview="handlePreview"
          @change="handleChange"
          :disabled="isUpdate"
        >
          <div v-if="fileList.length < 5">
            <plus-outlined />
            <div style="margin-top: 8px">上传</div>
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
        <span>图片支持jpg/jpeg/png格式,建议图片尺寸比例1:1,图片大小不超过3M</span> <br />
        <span>第一张图为礼品封面</span>
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang="ts">
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { ref } from 'vue';
  import { useInformationModal } from './hook/modal';
  import { BasicForm } from '/@/components/Form/index';
  import { PlusOutlined } from '@ant-design/icons-vue';
  import { Modal } from 'ant-design-vue';
  const isUpdate = ref<boolean>(false); //判断是否禁用
  const [registerModal, { setModalProps }] = useModalInner((data) => {
    setModalProps({ title: data.title });
    isUpdate.value = data.isUpdate;
  });
  const emit = defineEmits(['closeModal']);
  const {
    fileList,
    uploadUrl,
    header,
    previewVisible,
    previewImage,
    previewTitle,
    handleSubmit,
    register,
    handlePreview,
    handleCancel,
    beforeUpload,
    handleChange,
    getGiftOneData,
    resetFieldFrom,
    cancel,
  } = useInformationModal(emit, isUpdate);
  defineExpose({
    getGiftOneData,
    resetFieldFrom,
  });
</script>
