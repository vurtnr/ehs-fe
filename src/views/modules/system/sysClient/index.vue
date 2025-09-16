<template>
  <PageWrapper :title="'Banner设置'" contentBackground contentClass="p-4">
    <div class="w-11/12 m-auto">
      <div class="pt-4 pb-4" v-for="(item, index) in allInfo" :key="index">
        <div class="flex">
          <div type="text" class="pt-6 mr-1 text-red-300" @click="removeBanner(item.id, index)">
            <Icon icon="ant-design:minus-circle-outlined" />
          </div>
          <div class="w-4/5">
            <Divider orientation="left" orientationMargin="0">
              <div class="text-2xl font-bold">
                Banner{{ index + 1 }}
                <!-- <a-input v-model:value="item.name" :bordered="false" size="large" class="text-2xl font-bold"/> -->
              </div>
            </Divider>
          </div>
        </div>
        <div class="flex ml-10 gap-x-4">
          <div class="w-10 pt-1">图片</div>
          <div>
            <a-upload
              v-model:file-list="item.imgId"
              name="image"
              list-type="picture-card"
              :headers="header"
              :action="uploadUrl"
              @change="handleChange(index)"
              @preview="handlePreview"
              :before-upload="beforeUpload"
            >
              <div v-if="item.imgId?.length === 0">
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
            <p style="color: grey"
              >图片支持jpg/jpeg/png格式，建议尺寸724px*240px,图片大小不超过3M</p
            >
          </div>
        </div>
        <div class="flex w-6/12 ml-10 pt-6">
          <span class="w-10 pt-1 mr-4">链接</span>
          <a-input placeholder="请输入" class="w-6/12" v-model:value="item.url" />
          <div type="text" class="text-red-300 ml-4 text-2xl">
            <Icon icon="ant-design:edit-outlined" />
          </div>
        </div>
      </div>
    </div>
    <div class="pt-10 h-1/5">
      <div class="w-2/3 m-auto">
        <a-button type="dashed" class="w-full" @click="addBanner">+新增</a-button>
      </div>
      <div class="mx-auto w-10 pt-6"
        ><a-button type="primary" class="m-auto" @click="submit">提交</a-button></div
      >
    </div>
  </PageWrapper>
</template>
<script lang="ts" setup>
  import { PageWrapper } from '/@/components/Page';

  import { Divider, Modal, UploadProps } from 'ant-design-vue';
  import type { UploadChangeParam } from 'ant-design-vue';
  import {
    selectBanners,
    addOrUpdateBanner,
    removeBannerApi,
  } from '/@/api/modules/setUp/sysClient';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { useUserStore } from '/@/store/modules/user';
  import { Icon } from '/@/components/Icon';
  import { ref, onMounted } from 'vue';
  import { useGlobSetting } from '/@/hooks/setting';
  const userStore = useUserStore();
  const { globalLocation, uploadUrl } = useGlobSetting();
  const { createMessage, createConfirm } = useMessage();

  const header = ref<Record<string, any>>({
    authorization: userStore.getToken,
  });
  const fileList = ref([]);
  const loading = ref<boolean>(false);
  const previewVisible = ref(false);
  const previewImage = ref('');
  const previewTitle = ref('');
  interface banner {
    id?: number;
    imgId: any;
    url: string;
  }
  const allInfo = ref<Array<banner>>();
  onMounted(async () => {
    allInfo.value = await selectBanners().then((res) => {
      res.forEach((item) => {
        const obj = {
          uid: 1,
          url: globalLocation + item.imgId,
        };
        item.imgId = [obj];
        item.url = globalLocation + '/' + item.url;
      });
      return res;
    });
  });
  const handleChange = (index: number, info?: UploadChangeParam) => {
    if (info?.file.status === 'uploading') {
      loading.value = true;
      return;
    }
    if (info?.file.status === 'done') {
      console.log(fileList.value, 11111);
      allInfo[index].imgId.url = info.file.response.data;
    }
    if (info?.file.status === 'removed') {
      loading.value = false;
      allInfo[index].imgId.url = '';
      return;
    }
    if (info?.file.status === 'error') {
      loading.value = false;
      createMessage.error('upload error');
    }
  };
  const handlePreview = async (file: any) => {
    if (!file.url && !file.preview) {
      file.preview = (await getBase64(file.originFileObj)) as string;
    }
    previewImage.value = file.url || file.preview;
    previewVisible.value = true;
    previewTitle.value = file.name || file.url.substring(file.url.lastIndexOf('/') + 1);
  };
  const handleCancel = () => {
    previewVisible.value = false;
    previewTitle.value = '';
  };
  // 图片文件格式转化
  function getBase64(file: File) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }
  const beforeUpload: UploadProps['beforeUpload'] = (file) => {
    const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png';
    if (!isJpgOrPng) {
      createMessage.error('请检查是否为图片格式');
      return;
    }
    const isLt5M = file.size / 1024 / 1024 <= 3;
    if (!isLt5M) {
      createMessage.error('图片大小不能大于3M');
      return;
    }
    return isJpgOrPng && isLt5M;
  };
  function addBanner() {
    if (allInfo.value && allInfo.value?.length >= 5) {
      createMessage.warning('Banner图最多设置为5张');
      return;
    }
    allInfo.value?.push({
      imgId: [],
      url: '',
    });
  }
  function removeBanner(id: number | undefined, index: number) {
    createConfirm({
      iconType: 'warning',
      title: '是否确认删除',
      onOk: () => {
        if (id) {
          const obj = {
            id,
          };
          removeBannerApi(obj);
          allInfo.value?.splice(index, 1);
        } else {
          allInfo.value?.splice(index, 1);
        }
      },
    });
  }
  async function submit() {
    const data = JSON.parse(JSON.stringify(allInfo.value));
    let submitTips = false;
    let warnInfo = '';
    data.forEach((item) => {
      if (!item.imgId.length || item.url === '') {
        submitTips = true;
        warnInfo = '图片与链接地址不能为空';
        return;
      }

      // 判断网址是否符合规范
      const idNum = isNaN(
        item.url.substr(`${globalLocation}/consultDetail/`.length, item.url.length),
      ); // 网址id是否为数字
      const domain =
        item.url.substr(0, `${globalLocation}/consultDetail/`.length) !==
        `${globalLocation}/consultDetail/`; // 域名部分是否一致
      if (idNum || domain) {
        submitTips = true;
        warnInfo = '链接地址不符合规范，可去资讯页面获取链接';
        return;
      }
      let url = '';
      if (typeof item.imgId === 'string') {
        url = item.imgId;
      } else {
        url = item.imgId[0]?.url?.replace(globalLocation, '') || item.imgId[0]?.response.data;
      }
      item.imgId = url;
      item.url = item.url.replace(globalLocation + '/', '');
    });
    if (submitTips) {
      createMessage.error(warnInfo);
      return;
    }

    try {
      await addOrUpdateBanner(data);
      createMessage.success('操作成功');
    } catch {
      // createMessage.error('操作失败');
    }
  }
</script>
