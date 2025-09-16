<template>
  <div class="bg-white w-full h-full p-5">
    <!-- 事故名称 -->
    <AccdentName ref="AccdentNameRef" />
    <!-- 事故/事件基本信息 -->
    <BasicInformation ref="BasicInformationRef" />
    <!-- 事故/事件描述 -->
    <Description ref="DescriptionRef" />
    <!-- 完整快报-事故/事件原因分析 -->
    <Analysis ref="AnalysisRef" v-if="store.getAddType != 1" />
    <!--完整报告-纠正措施 -->
    <Corrective ref="CorrectiveRef" v-if="store.getAddType != 1" />
    <!-- 添加附件 -->
    <Uploads ref="UploadsRef" />
    <!-- 提交、保存草稿 -->
    <Affix
      :offset-botton="10"
      class="w-[calc(100%+20px)] mx-auto fixed bottom-0 left-[-20px] py-5 pl-[47%] bg-white"
      style="box-shadow: 0 0 10px 3px rgba(0, 0, 0, 0.5)"
    >
      <Button type="primary" @click="handleSubmit">确认提交</Button>
      <Button class="mx-5" @click="handleOk">保存草稿</Button>
      <Button danger @click="handleCancel">取消</Button>
    </Affix>
    <Modal ref="ModalRef" @submit="handlePush" :dataForm="dataForm" />
  </div>
</template>
<script setup lang="ts">
  import AccdentName from './components/index.vue';
  import Uploads from './components/uploads.vue';
  import BasicInformation from './components/basicInformation.vue';
  import Description from './components/description.vue';
  import Analysis from './components/analysis.vue';
  import Corrective from './components/corrective.vue';
  import Modal from './components/modal.vue';
  import { Affix, Button } from 'ant-design-vue';
  import { useRouter } from 'vue-router';
  import { onBeforeMount, unref, ref } from 'vue';
  import { useAccidentStore } from './store/index';
  import { createLocalStorage } from '/@/utils/cache';
  import { USER_INFO_KEY, APP_LOCAL_CACHE_KEY } from '/@/enums/cacheEnum';
  import dayjs from 'dayjs';
  import { getSaveDraft } from './services';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { getSaveAccidentReport } from './services';
  const { createMessage } = useMessage();
  const ls = createLocalStorage();
  const router = useRouter();
  const { currentRoute } = router;
  const route = unref(currentRoute);
  const store = useAccidentStore();
  const AccdentNameRef = ref();
  const BasicInformationRef = ref();
  const DescriptionRef = ref();
  const AnalysisRef = ref();
  const CorrectiveRef = ref();
  const UploadsRef = ref();
  const ModalRef = ref();
  const pushType = ref<boolean>(true);
  const subCategory = ref<boolean>(true);
  const dataForm = ref();
  let formDatas = ref();
  onBeforeMount(() => {
    clearData();
    store.setDraftData({});
    store.setPeopleList([
      {
        partyInfo: '',
        partyPhone: '',
        emplid: '',
      },
    ]);
    store.setPeoples([
      {
        partyInfo: '',
        partyPhone: '',
        emplid: '',
      },
    ]);
    store.setAddType(Number(route.query.stat));
    store.setAccDict();
    if (route.query.no && route.query.id) {
      let data = {
        no: route.query.no,
        id: route.query.id,
      };
      store.setDraftData(data);
    }
  });
  function arePropertiesNotEmpty(arr) {
    return arr.every(
      (obj) => !Object.values(obj).some((v) => v === null || v === undefined || v === ''),
    );
  }
  // 提交数据格式
  const dataFilter = async (type: number) => {
    let data: Record<string, any> = {};
    let lsData = ls.get(APP_LOCAL_CACHE_KEY)[USER_INFO_KEY];
    let log = {
      oprId: lsData.value.empno,
      oprInfo: lsData.value.realname + '-' + lsData.value.empno + '-' + lsData.value.tenantName,
      oprTime: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      oprType: type,
    };
    try {
      await AccdentNameRef.value.validate();
      await BasicInformationRef.value.validate();
      await DescriptionRef.value.validate();
      let accdentData = AccdentNameRef.value.getFieldsValue();
      let basicData = BasicInformationRef.value.getFieldsValue();
      let descriptData = DescriptionRef.value.getFieldsValue();
      data = { ...accdentData, ...basicData, ...descriptData };
      console.log(basicData, 'basicData');
      data.deptName = lsData.value.tenantName;
      data.deptId = lsData.value.tenantId;
      let num = Object.values(data.peoplaList).length / 2;
      let listes = Array.from({ length: num }, (_, index) => index);
      if (!descriptData.lossEnums.includes('0')) {
        data.party = listes.map((_, k) => {
          return {
            partyId: '',
            partyInfo: basicData.peoplaList[`name_${k + 1}`],
            partyPhone: basicData.peoplaList[`phone_${k + 1}`],
            isInjured: 0,
          };
        });
      } else {
        data.party = store.getPeopleList;
        let pass = arePropertiesNotEmpty(data.party);
        console.log(data.party, 'data.party');
        if (!pass && type == 1) {
          createMessage.warning('人身伤害描叙必须全部填写');
          return;
        }
      }
      if (type != 1) {
        // 完整报告
        await AnalysisRef.value.validate();
        let analysisData = AnalysisRef.value.getFieldsValue();
        analysisData.unsafeActEnums = analysisData.unsafeActEnums.map(Number);
        analysisData.unsafeEnvEnums = analysisData.unsafeEnvEnums.map(Number);
        analysisData.managerFlawEnums = analysisData.managerFlawEnums.map(Number);
        data = Object.assign(data, analysisData);
        data.correct = store.getCorrect;
        data.attachment = store.getFilesList;
        data.name = data.names;
        delete data.names;
      }
    } catch {
      console.log('表单校验失败');
      pushType.value = false;
      return false
    }
    data.stat = type;
    delete data.peoplaList;
    let investIds = data.investInfos;
    let investInfos = data.investIds;
    data.investIds = investIds;
    data.investInfos = investInfos;
    pushType.value = true;
    data.quickShot = JSON.stringify(data);
    data.log = log;
    if (!subCategory.value && type != 1) {
      // 提交草稿
      delete data.log;
    }
    formDatas.value = data;
    console.log(data, '测试表单');
    return data;
  };
  // 提交表单
  const handleSubmit = async () => {
    subCategory.value = true;
    let data = await dataFilter(store.getAddType);
    if (!pushType.value) {
      return;
    }
    ModalRef.value.visible = true;
    // store.setFormData(data!);
    let list = store.getAccDict.level;
    dataForm.value = {
      name: data?.name,
      atypeEnums: list[data?.atypeEnums],
      eventDesc: data?.eventDesc,
    };
  };
  //保存草稿
  const handleOk = async () => {
    subCategory.value = false;
    let data = await dataFilter(store.getAddType);
    if (!pushType.value) {
      return;
    }
    await getSaveDraft(data);
    createMessage.success('操作成功');
    store.setDraftData({});
    router.push('/accidentManage/draft');
  };
  //提交
  const handlePush = async (value) => {
    let data = await dataFilter(store.getAddType);
    let params = { ...value, ...data };
    await getSaveAccidentReport(params);
    createMessage.success('操作成功');
    store.setDraftData({});
    router.push('/accidentManage/accidentReport');
  };
  //取消
  const handleCancel = () => {
    clearData();
    router.push('/accidentManage/accidentReport');
  };
  const clearData = () => {
    store.setDraftData({});
    store.setAddType(0);
    store.setPeoples([]);
    store.setPeopleList([]);
    store.setCorrect([]);
    store.setFilesList([]);
    store.setFormData([]);
    // AccdentNameRef.value.resetFields();
    // // AccdentNameRef.value.clearValidate();
    // BasicInformationRef.value.resetFields();
    // // BasicInformationRef.value.clearValidate();
    // DescriptionRef.value.resetFields();
    // DescriptionRef.value.clearValidate();
  };
</script>
