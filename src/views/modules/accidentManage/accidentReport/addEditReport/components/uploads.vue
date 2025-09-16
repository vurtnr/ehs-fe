<template>
  <div class="pb-20">
    <Title :title="'添加附件'" />
    <div class="w-11/12 mx-auto">
      <a-upload
        v-model:file-list="fileListupLoad"
        name="file"
        action="/system/common/uploadAttachment"
        :before-upload="beforeFileUpload"
        @change="upLoadChange"
        accept=".jpg,.png,.doc,.docx,.pdf,.xlsx"
        :loading="loading"
      >
        <a-button>
          <upload-outlined></upload-outlined>
          上传文件
        </a-button>
        <p class="text-[#999] text-sm my-5"
          >支持拓展名:.jpg.png.doc.docx.pdf.xlsx,单个文件不能超过100MB</p
        >
        <ul class="list-none w-[542%] text-left my-5">
          <li class="bg-[#ddd] text-base w-full inline-flex leading-10 h-10 px-5">
            <div class="w-1/2 flex">附件名称</div>
            <div class="w-1/2 flex">操作</div>
          </li>
        </ul>
        <template #itemRender="{ file }">
          <a-space>
            <ul class="list-none w-[95%] text-left uploadFiles divide-y">
              <li class="h-8 leading-8 w-full px-5">
                <div class="h-10 w-1/2 inline-block leading-10">
                  <span :style="file.status === 'error' ? 'color: red' : ''">{{ file.name }}</span>
                </div>
                <div class="h-10 w-1/2 inline-block leading-10">
                  <a href="javascript:;" @click="download(file)" class="mx-2">下载</a>
                  <a href="javascript:;" @click="del(file)" class="mx-2">删除</a>
                </div>
              </li>
            </ul>
          </a-space>
        </template>
      </a-upload>
    </div>
  </div>
</template>
<script lang="ts" setup>
  import Title from './title.vue';
  import { ref, watchEffect } from 'vue';
  import { UploadOutlined } from '@ant-design/icons-vue';
  import type { UploadChangeParam, UploadProps } from 'ant-design-vue';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { reportBatch } from '../services';
  import { useAccidentStore } from '../store/index';
  import { USER_INFO_KEY, APP_LOCAL_CACHE_KEY } from '/@/enums/cacheEnum';
  import { createLocalStorage } from '/@/utils/cache';

  const ls = createLocalStorage();
  const store = useAccidentStore();
  const { createMessage } = useMessage();
  const loading = ref<boolean>(false);
  const filesList = ref([]);
  // 文件上传
  const fileListupLoad = ref<UploadProps['fileList']>([]); // 隐患批量上报文件信息
  interface ReportBatchObj {
    fail?: Number;
    importResults?: Array<object>;
    success?: Number;
  }
  async function upLoadChange() {
    if (!fileListupLoad.value?.length) {
      createMessage.error('请上传文件');
      return;
    }
    const formData = new FormData();
    formData.append('accId', store.getId || 0);
    fileListupLoad.value?.forEach((file: any) => {
      formData.append('file', file.originFileObj);
    });
    loading.value = true;
    // let lsData = ls.get(APP_LOCAL_CACHE_KEY)[USER_INFO_KEY];
    reportBatch(formData).then((res: ReportBatchObj) => {
      filesList.value.push(res);
      store.setFilesList(filesList.value);
      // filesList.value.push({url:res,title: fileListupLoad.value[-1].name,createInfo:lsData.value.realname + '-' + lsData.value.empno + '-' + lsData.value.tenantName });
      if (typeof res == 'boolean') {
        loading.value = false;
        createMessage.error('文件上传失败！');
        return;
      }
      createMessage.success('上传成功');
    });
  }
  function del(data) {
    let index;
    fileListupLoad.value?.map((item, k) => {
      if (item.name == data.name) {
        index = k;
      }
    });
    fileListupLoad.value?.splice(index, 1);
    filesList.value?.splice(index, 1);
    store.setFilesList(filesList.value);
    console.log(fileListupLoad.value, 'datassssssssss', filesList.value);
  }
  function download(data) {
    let index;
    fileListupLoad.value?.map((item, k) => {
      if (item.name == data.name) {
        index = k;
      }
    });
    window.open(filesList.value[index]);
  }
  // 文件上传前校验
  const beforeFileUpload: UploadProps['beforeUpload'] = (file_: any) => {
    // ts写法
    const file = file_;
    // 获取文件后缀如docs,rar,zip等
    const fileType = file?.name.split('.');
    const fileDate = fileType.slice(-1);
    // 将从父组件拿到的accept类型转为数组，类似['.docs','.rar','.zip']
    const docsArr = ['.jpg', '.png', '.doc', '.docx', '.pdf', '.xlsx'];
    if (!docsArr?.includes(`.${fileDate[0]}`)) {
      createMessage.error(`仅支持文件格式：${docsArr}格式附件!`);
      return false;
    }
    if (file.size / 1024 / 1024 > 100) {
      createMessage.error('文件大小不能超过100兆');
      return false;
    }
    return false;
  };
  watchEffect(() => {
    let data: Record<string, any> = store.getDraftData;
    if (Object.keys(data).length != 0 && store.getAddType != 1) {
      //附件赋值
    }
  });
</script>
<style>
  .uploadFiles {
    list-style: none;
    float: left;
    margin-bottom: 0 !important;
  }
  .uploadFiles li {
    width: 100%;
  }
</style>
