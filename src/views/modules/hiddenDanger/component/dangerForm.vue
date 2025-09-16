<template>
  <div class="m-5">
    <div class="pl-14" style="color: gray" v-if="action === 'batchUpload' && uploadBtnTips">
      <div> 注意：</div>
      <div
        >1、填写导入模板时，请确保隐患基地、隐患厂区、隐患车间的名称与组织结构中的名称设置一致，否则系统不予导入</div
      >
      <div>2、隐患基地、隐患厂区、隐患车间的级联关系错误的数据，系统不予导入</div>
    </div>
    <div
      class="flex mt-5"
      :style="{
        height: action === 'assign' ? '300px' : 'auto',
      }"
    >
      <BasicForm
        @register="registerStepTwo"
        :preserve="false"
        class="uploadForm"
        v-if="uploadBtnTips"
      >
        <template #isClose="{ model }">
          <RadioGroup v-model:value="model['shutDown']">
            <div class="flex mt-[5px]">
              <a-radio value="0"
                >驳回修改<span class="ml-[35px] text-gray-400"
                  >上报人可以修改后重新提交</span
                ></a-radio
              >
            </div>
            <div class="flex">
              <a-radio value="1"
                >驳回并关闭<span class="ml-[20px] text-gray-400"
                  >彻底关闭隐患，后续不能进行任何操作</span
                ></a-radio
              >
            </div>
          </RadioGroup>
        </template>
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
            @remove="handleDelete"
          >
            <!-- 限制上传图片数量 -->
            <!-- <div v-if="fileList.length < 2"> -->
            <div v-if="fileList.length < 6">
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
            <img v-if="isImg" alt="example" style="width: 100%" :src="previewImage" />
            <video v-if="!isImg" alt="example" style="width: 100%" :src="previewVideo"></video>
          </Modal>
          <!-- <p>最多上传2张图片，每张大小不超过3M，格式限制：JPEG/PNG/JPG，视频大小限制在20M以内，格式限制：MP4</p> -->
          <p>最多上传6张图片，每张大小不超过3M，格式限制：JPEG/PNG/JPG</p>
        </template>
        <template #upload>
          <div class="flex items-center">
            <a-upload
              v-model:file-list="fileListupLoad"
              class="w-sm"
              :max-count="1"
              :before-upload="beforeFileUpload"
              @change="upLoadChange"
            >
              <a-button>
                <upload-outlined />
                上传文件
              </a-button>
            </a-upload>
            <a class="block" @click="downloadDanger">下载导入模板</a>
          </div>
          <p class="mt-5">仅支持模板文件，大小不超过3M</p>
        </template>
        <template #people2="{ model }">
          <a-input-number
            v-model:value="model['incentivePoints']"
            placeholder="请输入积分数量"
            style="width: auto"
          ></a-input-number>
        </template>
        <template #label="{}"> </template>
        <template #people="{ model }">
          <a-input-number
            v-model:value="model['assigneePoints']"
            placeholder="请输入积分数量"
            style="width: auto"
            v-if="!show"
            class="ml-3"
          ></a-input-number>
        </template>
        <template #closeTips="{}">
          <div class="ml-10"
            >关闭后隐患将从相关人员的待我处理列表中消失，且此操作将对数据统计产生影响。</div
          >
        </template>
        <template #ccRecipient="{ model }">
          <Checkbox v-model:checked="model['ccRecipient']" name="ccRecipient" @change="handleCheckbox"
            >抄送上级主管</Checkbox
          >
        </template>
      </BasicForm>
      <div v-else class="w-full">
        <Result
          status="success"
          title="导入完毕"
          :sub-title="`导入成功：${reportBatchInfo?.success || 0} 条数据  导入失败：${
            reportBatchInfo?.fail || 0
          } 条数据`"
        >
          <template #extra v-if="reportBatchInfo?.fail">
            <a @click="downloadError">下载导入结果</a>
          </template>
        </Result>
        <Table
          :dataSource="reportBatchInfo?.importResults"
          :columns="columns"
          :pagination="false"
          v-if="reportBatchInfo?.fail"
        />
      </div>
    </div>
    <div> </div>
    <div class="w-full flex justify-end absolute right-10 bottom-5px z-1">
      <Space>
        <Button @click="handleCloseModal" v-show="uploadBtnTips">{{
          t('equipment.button.cancel')
        }}</Button>
        <Button
          type="primary"
          v-show="action !== 'batchUpload'"
          @click="handleSubmit"
          :loading="loading"
          >{{ t('equipment.button.ok') }}</Button
        >
        <Button
          type="primary"
          v-show="action === 'batchUpload'"
          @click="uploadBtnTips ? uploadSumbit() : handleClose()"
          :loading="loading"
          >{{ t('确定') }}</Button
        >
      </Space>
    </div>
  </div>
</template>

<script setup lang="ts">
  import { UploadOutlined } from '@ant-design/icons-vue';
  import { Button, Space, Modal, Result, Table, RadioGroup, Checkbox } from 'ant-design-vue';
  import { BasicForm } from '/@/components/Form/index';
  import { useDangerForm } from '../hooks/useDangerForm';
  import { propTypes } from '/@/utils/propTypes';
  import { useI18n } from '/@/hooks/web/useI18n';
  const emit = defineEmits(['close-modal', 'close-and-load']);
  const { t } = useI18n();

  const props = defineProps({
    id: propTypes.number.def(0),
    action: propTypes.string.def('reject'),
    state: propTypes.number.def(0),
    time: propTypes.string.def(''),
    res: propTypes.object.def({}),
    buId: propTypes.number.def(0),
  });
  const {
    registerStepTwo,
    handleSubmit,
    loading,
    fileList,
    header,
    uploadUrl,
    beforeUpload,
    handlePreview,
    handleChange,
    previewImage,
    previewVideo,
    previewVisible,
    previewTitle,
    handleCancel,
    fileListupLoad,
    beforeFileUpload,
    uploadSumbit,
    uploadBtnTips,
    columns,
    downloadDanger,
    reportBatchInfo,
    downloadError,
    upLoadChange,
    show,
    isImg,
    handleDelete,
    edit,
    handleCheckbox,
  } = useDangerForm(props.action, props.id, emit, props.state, props.time, props.res,props.buId);
  const handleClose = () => {
    emit('close-and-load');
  };
  const handleCloseModal = () => {
    emit('close-modal');
    edit.value = false;
  };
</script>
<style scoped>
  .uploadForm {
    display: flex;
  }
</style>
