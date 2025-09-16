<template>
  <div>
    <Title :title="'事故/事件描述'" />
    <BasicForm @register="registerDetail" :preserve="false" class="uploadForm">
      <template #levelEnum="{ model, field }">
        <RadioGroup v-model:value="model[field]" class="w-full">
          <a-row class="w-full grid grid-cols-6">
            <a-col v-for="(item, k) in level" :key="k" class="my-1 col-span-1">
              <Radio :value="item.value" @focus="handleTag(k, 'levelOther')"
                >{{ item.label }}
              </Radio>
              <Input
                v-show="levelShow && k == level.length - 1"
                v-model:value="levelOther"
                class="others"
                :maxlength="50"
                @change="handleText('levelOther', levelOther)"
              />
            </a-col>
          </a-row>
        </RadioGroup>
      </template>
      <template #atypeEnums="{ model, field }">
        <CheckboxGroup v-model:value="model[field]" class="w-full">
          <a-row class="w-full grid grid-cols-6">
            <a-col v-for="(item, k) in accType" :key="k" class="my-1 col-span-1">
              <Checkbox v-model:value="item.value" @change="handleTag(k, 'atypeOther')">{{
                item.label
              }}</Checkbox>
              <Input
                v-show="atypeShow && k == accType.length - 1"
                v-model:value="atypeOther"
                class="others"
                :maxlength="50"
                @change="handleText('atypeOther', atypeOther)"
              />
            </a-col>
          </a-row>
        </CheckboxGroup>
      </template>
      <template #soltes>
        <People ref="PeopleRef" />
      </template>
      <template #imgList="{ model, field }">
        <a-upload
          v-model:file-list="model[field]"
          name="image"
          :headers="header"
          :action="uploadUrl"
          list-type="picture-card"
          :before-upload="beforeUpload"
          @preview="handlePreview"
          @change="handleChange"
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
        </Modal>
        <span>图片上传格式仅支持JPEG/JPG/PNG，大小不超过3M，最多5张；</span>
      </template>
    </BasicForm>
  </div>
</template>
<script setup lang="ts">
  import Title from './title.vue';
  import { BasicForm } from '/@/components/Form/index';
  import { useDescription } from '../hooks/description';
  import People from './people.vue';
  import { CheckboxGroup, Checkbox, Input, RadioGroup, Radio } from 'ant-design-vue';
  import { ref } from 'vue';
  import type { UploadFile, UploadProps, UploadChangeParam } from 'ant-design-vue';
  import { useGlobSetting } from '/@/hooks/setting';
  import { useUserStore } from '/@/store/modules/user';
  import { useMessage } from '/@/hooks/web/useMessage';
  const PeopleRef = ref();
  const {
    registerDetail,
    handleTag,
    handleText,
    level,
    accType,
    levelShow,
    atypeShow,
    levelOther,
    atypeOther,
    getFieldsValue: getFieldsValueData,
    validateFields,
    updateSchema,
    validate: validateData,
    resetFields,
    clearValidate,
    fileList,
    imgIds,
  } = useDescription();
  const getFieldsValue = () => {
    let list = getFieldsValueData();
    // let imgIds = (list.imgList || []).map((item) => {
    //   return item.response.data;
    // });
    list.imgIds = imgIds.value;
    // list.atypeEnums = atypeEnum.value;
    delete list.imgList;
    console.log('事件描述', list);
    return list;
  };
  const validate = async () => {
    try {
      await validateData();
      console.log('事件描述验证通过');
    } catch {
      console.log('事件描述验证失败');
    }
  };

  const userStore = useUserStore();
  const { createMessage } = useMessage();
  const previewVisible = ref<boolean>(false);
  const previewImage = ref<string>('');
  const previewTitle = ref<string>('');
  const header = ref<Record<string, any>>({
    authorization: userStore.getToken,
  });
  const { uploadUrl, globalLocation } = useGlobSetting();
  const beforeUpload: UploadProps['beforeUpload'] = (file) => {
    const isJpgOrPng =
      file.type === 'image/jpeg' || file.type === 'image/png' || file.type === 'image/jpg';
    if (!isJpgOrPng) {
      createMessage.error('图片上传格式仅支持JPEG/PNG/JPG');
    }
    const isLt3M = file.size / 1024 / 1024 <= 3;
    if (!isLt3M) {
      createMessage.error('图片大小不超过3M');
    }
    return isJpgOrPng && isLt3M;
  };
  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = (await getBase64(file.originFileObj)) as string;
    }
    previewImage.value = file.url || file.preview;
    previewVisible.value = true;
    previewTitle.value = file.name || file.url.substring(file.url.lastIndexOf('/') + 1);
  };
  function getBase64(file: File) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }
  const handleChange = (info: UploadChangeParam) => {
    if (!info.file.status) {
      fileList.value = fileList.value
        .filter((f: UploadFile) => f.uid !== info.file.uid)
        .map((f: UploadFile) => f);
      return;
    }
    if (info.file.status === 'uploading') {
      return;
    }
    if (info.file.status === 'done') {
      imgIds.value.push(info.file.response.data);
      console.log(imgIds.value, 'xxxxxzzzzzz');
      // setFileList({ imgList: imgIds.value });
      return;
    }
    if (info.file.status === 'removed') {
      // let index = ref<number>();
      console.log(info.file, imgIds.value, 'imgIds.valueimgIds.valueimgIds.value');
      // index.value = imgIds.value.indexOf(info.file.response.data);
      // 要删除的值
      let valueToDelete = info.file.response.data;
      // 获取所有键的数组
      let keys = Object.keys(imgIds.value);
      // 过滤出不包含指定值的键
      let keysToKeep = keys.filter((key) => imgIds.value[key] !== valueToDelete);
      // 删除包含指定值的键
      keysToKeep.forEach((key) => {
        delete imgIds.value[key];
      });
      return;
    }
  };
  const setFileList = (url: string) => {
    if (url) {
      fileList.value.push({
        uid: url,
        name: '缩略图',
        status: 'done',
        url: globalLocation + url,
      });
    }
  };
  const handleCancel = () => {
    previewVisible.value = false;
    previewTitle.value = '';
  };
  defineExpose({
    getFieldsValue,
    validateFields,
    updateSchema,
    validate,
    resetFields,
    clearValidate,
  });
</script>
<style lang="less" scope>
  .others {
    width: 150px !important;
  }
</style>
