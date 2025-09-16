<template>
  <div>
    <BasicForm @register="registerForm">
      <template #upload>
        <Upload @set-pic-value="setPicValue" :imgIds="imgIds" />
      </template>
    </BasicForm>
    <div class="absolute bottom-0 py-2 pr-2 left-0 w-full text-right border-top-[1px] border-light-[#f5f5f5]">
      <Space>
        <Button @click="cancel">取消</Button>
        <Button type="primary" @click="handleConfirm">确认</Button>
      </Space>
    </div>
    <Modal v-bind="$attrs" :visible="isShow" destroyOnClose title="信息确认" :min-height="100" :closable="false"
      :maskClosable="false" :canFullscreen="false" @cancel="isShow = false" @ok="handleSubmit">
      <div class="w-full h-full p-4">
        <div>
          <ExclamationCircleOutlined />
          <span class="font-semibold px-4 text-red-500">事故上报后无法撤回，请检查报告信息后确认后提交。</span>
        </div>
        <div class="mt-4">
          <Row>
            <Col :span="5">企业名称</Col>
            <Col :span="19">{{ backShowData.corpName }}</Col>
          </Row>
        </div>
        <div class="mt-1">
          <Row>
            <Col :span="5">制造基地</Col>
            <Col :span="19">{{ backShowData.baseName }}</Col>
          </Row>
        </div>
        <div class="mt-1">
          <Row>
            <Col :span="5">事故/事件描述</Col>
            <Col :span="19">{{ backShowData.eventDesc }}</Col>
          </Row>
        </div>
        <div class="mt-2">
          <BasicForm @register="registerPush" :preserve="false" />
        </div>
      </div>
    </Modal>
  </div>
</template>

<script setup lang="ts">
import { watch, ref, nextTick } from 'vue';
import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
import { Modal, Row, Col } from 'ant-design-vue';
import { BasicForm } from '/@/components/Form';
import { Space, Button } from 'ant-design-vue';
import { usePreReport } from '../hooks/usePreReport';
import Upload from './UploadPic.vue';
import { useUserStore } from '/@/store/modules/user';
import { queryPreReportById } from '../services/index';
import { getOrg } from '../services/index';
const userStore = useUserStore();
const emit = defineEmits(['close-and-load']);
const props = defineProps({
  data: Object,
});
const imgIds = ref([]);
const {
  cancel,
  registerForm,
  handleSubmit,
  handleConfirm,
  setPicValue,
  backShowData,
  isShow,
  setFieldsValue,
  updateSchema,
  registerPush,
} = usePreReport(emit, props);
const editDataInfo = async (val) => {
  if (val.type === 'edit') {
    const res = await queryPreReportById({ id: val.id });
    imgIds.value = res.imgIds || [];
    // console.log(res,898);

    setFieldsValue({
      buId: Number(res.buId),
      corpName: res.corpName,
      name: res.name,
      baseId: +res.baseId,
      eventDesc: res.eventDesc,
      dateTime: res.occurTime.split(' ')[0],
      time: res.occurTime.split(' ')[1],
      imgIds: res.imgIds,
      occurAddress: res.occurAddress,
    });
  } else {
    //新增事故初报  自动带入用户bu
    await nextTick()
    let userInfo = userStore.getUserInfo
    // console.log(userInfo, 890);
    let buObj = userInfo.orgRole.find(item => item.orgType == 1)
    if (buObj) {
      setFieldsValue({ buId: buObj.orgId });
      const baseList = await getOrg({ orgType: 2, orgId: buObj.orgId });
      updateSchema({
        field: 'baseId',
        componentProps: () => {
          return {
            options: baseList.map((i) => ({ label: i.orgName, value: i.id })),
          }
        }
      })
    }
  }
};

watch(
  () => props.data,
  (val) => {
    editDataInfo(val);
  },
  { deep: true, immediate: true },
);
</script>
