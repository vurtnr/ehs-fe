<template>
  <BasicModal
    @register="registerModal"
    v-bind="$attrs"
    title="新建资讯"
    width="1400px"
    :canFullscreen="false"
    okText="发布"
    @ok="handleSubmit"
    @cancel="cancel"
  >
    <BasicForm @register="register">
      <template #infoContent>
        <TEditor v-model="infoContent" :api-key="apiKey" :init="init" id="textarea" />
      </template>
      <template #coverImgId>
        <a-upload
          v-model:file-list="fileList"
          name="image"
          list-type="picture-card"
          :headers="header"
          :action="uploadUrl"
          @change="handleChange"
          @remove="handleRemove"
          :beforeUpload="beforeUploadPic"
          accept=".png, .jpg, .gif"
        >
          <div v-if="fileList?.length === 0">
            <loading-outlined v-if="loading" />
            <plus-outlined v-else />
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
        <p>图片支持jpg/jpeg/png格式,建议尺寸218px*138px,图片大小不超过3M</p>
      </template>
    </BasicForm>
  </BasicModal>
</template>
<script setup lang="ts">
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { ref, watch } from 'vue';
  import { useInformationModal } from './hook/modal';
  import { useTnymce } from './hook/tinymce';
  import { BasicForm } from '/@/components/Form/index';
  import { PlusOutlined } from '@ant-design/icons-vue';
  import TEditor from '@tinymce/tinymce-vue';
  import { Modal } from 'ant-design-vue';
  import { useGlobSetting } from '/@/hooks/setting';

  const { globalLocation } = useGlobSetting();
  const previewImage = ref(globalLocation);
  const picPath = ref<string>('');
  previewImage.value = (previewImage.value as string) + picPath.value;
  const isUpdate = ref<boolean>(false); //判断编辑新增
  const [registerModal, { setModalProps }] = useModalInner((data) => {
    setModalProps({ title: data.title });
    isUpdate.value = data.isUpdate;
    if (!isUpdate.value) {
      //富文本&封面图片
      infoContent.value = '';
      coverImg.value = '';
    }
  });
  const setInfoContent = (value: string) => {
    infoContent.value = value;
  };
  const emit = defineEmits(['closeModal', 'allPublishData']);
  //富文本ts
  const { apiKey, init, infoContent } = useTnymce();
  //model-ts
  const {
    fileList,
    uploadUrl,
    header,
    previewVisible,
    previewTitle,
    loading,
    coverImg,
    beforeUploadPic,
    handleRemove,
    handleChange,
    handleSubmit,
    register,
    handleCancel,
    getSelectInfoOneData,
    cancel,
    resetFieldFrom,
  } = useInformationModal(emit, infoContent, setInfoContent);
  defineExpose({
    getSelectInfoOneData,
    resetFieldFrom,
  });
  watch(
    () => infoContent.value,
    () => {
      //监控TEditor内容的变化
      console.log(infoContent.value, 'infoContent-watch');
    },
  );
</script>
<style scoped>
  .tinymce-boxz > textarea {
    display: none;
  }
</style>
<style>
  /* 隐藏apikey没有绑定当前域名的提示 */
  .tox-notifications-container .tox-notification--warning {
    display: none !important;
  }

  .tox.tox-tinymce {
    max-width: 100%;
  }

  .tox-statusbar {
    display: none;
  }
  .mce-content-body p img {
    max-width: 30%;
    width: auto;
    height: auto;
  }
</style>
