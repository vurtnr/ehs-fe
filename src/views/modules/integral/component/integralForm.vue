<template>
    <div class="">
      <div class="pl-14" style="color: gray" v-if="action === 'batchUpload' && uploadBtnTips">
        <div> 注意：</div>
        <div>1、填写导入模板时，请准确填写员工工号、积分数量、发放理由，如信息不准确，系统不予导入。</div>
        <div>2、已经存在系统的员工信息则直接积分加减，不存在系统的员工信息不予以导入。</div>
        <div>3、为了防止Excel自动省略员工工号的前导零，请在使用导入模板时将用户工号列的单元格格式设置为“文本”。</div>
      </div>
      <div
        class="flex mt-5"
        :style="{
          height: action === 'upload' ? '300px' : 'auto',
        }"
      >
        <BasicForm
          @register="registerStepTwo"
          :preserve="false"
          class="uploadForm"
          v-if="uploadBtnTips"
        >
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
                  导入文件
                </a-button>
              </a-upload>
              <a class="block" @click="downloadDanger">下载导入模板</a>
            </div>
            <p class="mt-5">支持扩展名：xls, xlsx, 单个文件大小不超过3M</p>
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
            >{{ t('equipment.button.save') }}</Button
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
  import { Button, Space, Result, Table } from 'ant-design-vue';
  import { BasicForm } from '/@/components/Form/index';
  import { useIntegralForm } from '../hooks/useIntegralForm';
  import { propTypes } from '/@/utils/propTypes';
  import { useI18n } from '/@/hooks/web/useI18n';
  const emit = defineEmits(['close-modal', 'close-and-load']);
  const { t } = useI18n();

  const props = defineProps({
    id: propTypes.number.def(0),
    orgId:propTypes.number.def(0),
    action: propTypes.string.def('reject'),
  });
  const {
    registerStepTwo,
    handleSubmit,
    loading,
    fileListupLoad,
    beforeFileUpload,
    uploadSumbit,
    uploadBtnTips,
    columns,
    downloadDanger,
    reportBatchInfo,
    downloadError,
    upLoadChange,
  } = useIntegralForm(props.action, props.id,props.orgId, emit);
  const handleClose = () => {
    emit('close-and-load');
  };
  const handleCloseModal = () => {
    emit('close-modal');
  };
</script>
<style scoped>
  .uploadForm {
    display: flex;
  }
</style>
../hooks/useIntegralForm
