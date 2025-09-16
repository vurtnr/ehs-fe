<template>
  <div class="h-auto w-full p-4" v-loading="reportLoading" loading-tip="数据加载中">
    <BasicForm @register="registerForm">
      <template #entry1>
        <div class="flex items-center text-lg h-6 w-full">
          <div class="h-full w-2 bg-blue-400"></div>
          <div class="font-medium ml-4">事故/事件基本信息</div>
        </div>
      </template>
      <template #personManager class="tables">
        <Card title="当事人列表">
          <!-- class="fixed-width-table" -->
          <BasicTable @register="registerTable" :scroll="{ x: 1400, y: 300 }">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'partyInfo' && record.type !== 1 && record.type">
                <Input
                  v-model:value="record['partyInfo']"
                  :maxlength="50"
                  show-count
                  style="width: 100%"
              /></template>
              <template v-if="column.key === 'action'">
                <TableAction :actions="createActions(record, 1)" />
              </template>
            </template>
          </BasicTable>
          <a-button block class="mt-5" type="dashed" @click="handleAdd"> 新增当事人</a-button>
        </Card>
      </template>
      <template #entry2>
        <div class="flex items-center text-lg h-6 w-full">
          <div class="h-full w-2 bg-blue-400"></div>
          <div class="font-medium ml-4">事故/事件描述</div>
        </div>
      </template>
      <template #aeclassic="{ model, field }">
        <RadioGroup v-model:value="model[field]" class="w-full" @change="changeAccLevel">
          <a-row class="w-full grid grid-cols-4">
            <a-col v-for="(item, k) in level" :key="k" class="my-1 col-span-1 flex items-center">
              <Radio :value="item.value"
                >{{ item.label
                }}<Input
                  v-if="
                    item.value == level[level.length - 1].value &&
                    getFieldsValue()[field] === item.value
                  "
                  v-model:value="model['levelOther']"
                  :maxlength="50"
                  show-count
                  style="width: 20rem; margin-left: 1rem"
                />
              </Radio>
            </a-col>
          </a-row>
        </RadioGroup>
      </template>
      <template #influence="{ model, field }">
        <RadioGroup v-model:value="model[field]" class="w-full" @change="changeInfluence">
          <a-row class="w-full grid grid-cols-4">
            <a-col
              v-for="(item, k) in influence"
              :key="k"
              class="my-1 col-span-1 flex items-center"
            >
              <Radio :value="item.value">{{ item.label }}</Radio>
            </a-col>
          </a-row>
        </RadioGroup>
      </template>
      <template #atypeEnums="{ model, field }">
        <CheckboxGroup v-model:value="model[field]" class="w-full" @change="changeAccType">
          <a-row class="w-full grid grid-cols-4">
            <a-col v-for="(item, k) in acc_type" :key="k" class="my-1 col-span-1 flex items-center">
              <Checkbox v-model:value="item.value">{{ item.label }}</Checkbox>
              <Input
                v-show="
                  item.value === acc_type[acc_type.length - 1].value &&
                  (needToShow || (model[field] || []).includes(acc_type[acc_type.length - 1].value))
                "
                v-model:value="model['atypeOther']"
                :rules="[{ required: true, message: '请输入内容', max: 50 }]"
                style="width: 20rem"
                show-count
                :maxlength="50"
              />
            </a-col>
          </a-row>
        </CheckboxGroup>
      </template>
      <template #lossEnums="{ model, field }">
        <CheckboxGroup
          v-model:value="model[field]"
          class="w-full"
          @change="changeLossClassification"
        >
          <a-row class="w-full grid grid-cols-4">
            <a-col v-for="(item, k) in loss" :key="k" class="my-1 col-span-1 flex items-center">
              <Checkbox v-model:value="item.value">{{ item.label }}</Checkbox>
              <Input
                v-show="item.value === loss[loss.length - 1].value && lossToShow"
                v-model:value="model['lossOther']"
                :rules="[{ required: true, message: '请输入内容', max: 50 }]"
                style="width: 20rem"
                show-count
                :maxlength="50"
              />
            </a-col>
          </a-row>
        </CheckboxGroup>
      </template>
      <!-- <template #personInjury>
          <Card title="人身伤害描述" class="!mt-5">
            <BasicTable @register="registerInjuryTable" />
          </Card>
        </template> -->
      <template #lossMoneyEnums="{ model, field }">
        <Card>
          <template #title>
            <div class="flex items-center h-full">
              <span class="text-red-600">*</span>
              <span class="font-semibold">财产损失分级</span>
            </div>
          </template>
          <RadioGroup :options="ccssList" v-model:value="model[field]"></RadioGroup>
        </Card>
      </template>
      <template #economyLoss="{ model, field }">
        <Card>
          <template #title>
            <div class="flex items-center h-full">
              <span class="text-red-600">*</span>
              <span class="font-semibold">直接经济损失</span>
            </div>
          </template>
          <InputTextArea v-model:value="model[field]" show-count :maxlength="1000" />
        </Card>
      </template>
      <template #lossEnvEnums="{ model, field }">
        <Card>
          <template #title>
            <div class="flex items-center h-full">
              <span class="text-red-600">*</span>
              <span class="font-semibold">环境污染分级</span>
            </div>
          </template>
          <RadioGroup :options="hjwrList" v-model:value="model[field]"></RadioGroup>
        </Card>
      </template>
      <template #impactDesc="{ model, field }">
        <Card>
          <template #title>
            <div class="flex items-center h-full">
              <span class="text-red-600">*</span>
              <span class="font-semibold">环境污染情况及造成的影响描述</span>
            </div>
          </template>

          <InputTextArea v-model:value="model[field]" show-count :maxlength="1000" />
        </Card>
      </template>
      <template #imgList>
        <a-upload
          v-model:file-list="imgList"
          name="image"
          :headers="header"
          :action="uploadUrl"
          list-type="picture-card"
          :accept="`image/jpeg,image/png,image/jpg`"
          :maxCount="5"
          :before-upload="beforeUploadImage"
          @change="handleChangeImage"
          @preview="handlePreview"
        >
          <div v-if="imgList.length < 5">
            <LoadingOutlined v-if="loading" />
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
          <img style="width: 100%" :src="previewImage" />
        </Modal>
        <span class="text-gray-400">图片上传格式仅支持JPEG/JPG/PNG,大小不超过3M,最多5张;</span>
      </template>
      <template #video>
        <a-upload
          v-model:file-list="videoList"
          name="file"
          :headers="header"
          :action="VITE_GLOB_API_URL + '/system/common/uploadVideo'"
          list-type="picture-card"
          :maxCount="1"
          @change="handleChangeVideo"
          :data="{ name: videoName }"
          accept="video/*"
          :before-upload="beforeUploadVideo"
        >
          <div>
            <plus-outlined v-if="!video" />
            <div style="margin-top: 8px" v-if="!video">上传</div>
            <video
              style="width: 100px; height: 100px"
              controls
              v-if="video"
              :src="VITE_GLOB_LOCATION + video"
            >
            </video>
          </div>
        </a-upload>
        <span class="text-gray-400">视频格式支持mp4, 视频时长最多3分钟,大小不超过100M;</span>
      </template>
      <template #entry3>
        <div class="flex items-center text-lg h-6 w-full">
          <div class="h-full w-2 bg-blue-400"></div>
          <div class="font-medium ml-4">事故/事件原因分析</div>
        </div>
      </template>
      <!-- //新增 -->
      <template #analysis="{ model, field }">
        <RadioGroup
          v-model:value="model[field]"
          class="w-full"
          @change="changeAnalysis(model[field])"
          @click="handleAnalysis"
        >
          <a-row class="w-full grid grid-cols-4">
            <a-col v-for="(item, k) in analysis" :key="k" class="my-1 col-span-1 flex items-center">
              <Radio v-model:value="item.value">{{ item.label }} </Radio>
              <Input
                v-show="item.value === analysis[analysis.length - 1].value && analysisOther"
                v-model:value="model['analysisOther']"
                :rules="[{ required: true, message: '请输入内容', max: 50 }]"
                style="width: 20rem"
                show-count
                :maxlength="50"
              />
            </a-col>
          </a-row>
        </RadioGroup>
      </template>
      <template #unsafeActEnums="{ model, field }">
        <CheckboxGroup v-model:value="model[field]" class="w-full">
          <!-- @change="changeUnsafe(model[field], unsafe_acc_type, 'unsafeActEnums', 'unsafeActOther')" -->
          <a-row class="w-full grid grid-cols-4">
            <a-col
              v-for="(item, k) in unsafe_acc_type"
              :key="k"
              class="my-1 col-span-1 flex items-center"
            >
              <Checkbox v-model:value="item.value">{{ item.label }} </Checkbox>
              <Input
                v-show="
                  item.value === unsafe_acc_type[unsafe_acc_type.length - 1].value &&
                  (unsafeActOther ||
                    (model[field] || []).includes(
                      unsafe_acc_type[unsafe_acc_type.length - 1].value,
                    ))
                "
                v-model:value="model['unsafeActOther']"
                :rules="[{ required: true, message: '请输入内容', max: 50 }]"
                style="width: 20rem"
                show-count
                :maxlength="50"
              />
            </a-col>
          </a-row>
        </CheckboxGroup>
      </template>
      <template #unsafeEnvEnums="{ model, field }">
        <CheckboxGroup v-model:value="model[field]" class="w-full">
          <!-- @change="changeUnsafe(model[field], unsafe_env_type, 'unsafeEnvEnums', 'unsafeEnvOther')" -->
          <a-row class="w-full grid grid-cols-4">
            <a-col
              v-for="(item, k) in unsafe_env_type"
              :key="k"
              class="my-1 col-span-1 flex items-center"
            >
              <Checkbox v-model:value="item.value">{{ item.label }} </Checkbox>
              <Input
                v-show="
                  item.value === unsafe_env_type[unsafe_env_type.length - 1].value &&
                  (unsafeEnvOther ||
                    (model[field] || []).includes(
                      unsafe_env_type[unsafe_env_type.length - 1].value,
                    ))
                "
                v-model:value="model['unsafeEnvOther']"
                :rules="[{ required: true, message: '请输入内容', max: 50 }]"
                style="width: 20rem"
                show-count
                :maxlength="50"
              />
            </a-col>
          </a-row>
        </CheckboxGroup>
      </template>
      <template #managerFlawEnums="{ model, field }">
        <CheckboxGroup v-model:value="model[field]" class="w-full">
          <!-- @change="changeUnsafe(model[field], manager_flaw, 'managerFlawEnums', 'managerFlawOther')" -->
          <a-row class="w-full grid grid-cols-4">
            <a-col
              v-for="(item, k) in manager_flaw"
              :key="k"
              class="my-1 col-span-1 flex items-center"
            >
              <Checkbox v-model:value="item.value">{{ item.label }} </Checkbox>
              <Input
                v-show="
                  item.value === manager_flaw[manager_flaw.length - 1].value &&
                  (managerFlawOther ||
                    (model[field] || []).includes(manager_flaw[manager_flaw.length - 1].value))
                "
                v-model:value="model['managerFlawOther']"
                :rules="[{ required: true, message: '请输入内容', max: 50 }]"
                style="width: 20rem"
                show-count
                :maxlength="50"
              />
            </a-col>
          </a-row>
        </CheckboxGroup>
      </template>
      <template #entry4>
        <div class="flex items-center text-lg h-6 w-full">
          <div class="h-full w-2 bg-blue-400"></div>
          <div class="font-medium ml-4">
            <span class="text-[#ff4d4f]">*</span>
            纠正预防措施</div
          >
        </div>
      </template>
      <template #protectiveMeasure>
        <div class="w-full">
          <BasicTable @register="registerMeasureTable">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'action'">
                <TableAction :actions="createActions(record, 2)" />
              </template>
            </template>
          </BasicTable>
          <Button block class="mt-5" type="dashed" @click="handleAddMeasure">
            <template #icon>
              <PlusOutlined />
            </template>
            新增
          </Button>
        </div>
      </template>
      <template #entry5>
        <div class="flex items-center text-lg h-6 w-full">
          <div class="h-full w-2 bg-blue-400"></div>
          <div class="font-medium ml-4">添加附件</div>
        </div>
      </template>
      <template #fileList>
        <a-upload
          v-model:file-list="fileList"
          name="file"
          :before-upload="beforeUploadFile"
          @change="handleChangeFile"
          accept=".jpg,.png,.doc,.docx,.pdf,.xlsx,.mp4"
          class="uploades"
        >
          <a-button>
            <UploadOutlined />
            上传文件
          </a-button>
        </a-upload>
        <span class="text-gray-400 ml-5"
          >支持扩展名：.jpg .png .doc .docx .pdf .xls .xlsx .mp4,单个文件不能超过100M</span
        >
      </template>
      <template #fileTable>
        <BasicTable @register="registerFileTable">
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'action'">
              <TableAction :actions="createFileActions(record)" />
            </template>
          </template>
        </BasicTable>
      </template>
    </BasicForm>
  </div>
  <ReportModal
    @register="registerModal"
    @submit="submit"
    :report-type="props.reportType"
    :add-type="props.addType"
  />
</template>
<script lang="ts" setup>
  import ReportModal from './Modal.vue';
  import { BasicForm } from '/@/components/Form';
  import { useCreateReport } from '../hooks/useCreateReport';
  import { BasicTable, TableAction } from '/@/components/Table';
  import {
    Card,
    Radio,
    Input,
    RadioGroup,
    CheckboxGroup,
    Checkbox,
    Button,
    Modal,
  } from 'ant-design-vue';
  import { PlusOutlined, UploadOutlined, LoadingOutlined } from '@ant-design/icons-vue';
  import { useReportStore } from '../store/report';
  import { computed, watch, nextTick, unref } from 'vue';
  import { useUserStore } from '/@/store/modules/user';
  const reportStore = useReportStore();
  const level = computed(() => reportStore.getLevel);
  const influence = computed(() => reportStore.getInfluence);
  const acc_type = computed(() => reportStore.getAccType);
  const loss = computed(() => reportStore.getLoss);
  const unsafe_acc_type = computed(() => reportStore.getUnsafeAct);
  const unsafe_env_type = computed(() => reportStore.getUnsafeEnv);
  const manager_flaw = computed(() => reportStore.getManagerFlaw);
  const analysis = computed(() => reportStore.getAnalysis);
  const no = computed(() => reportStore.getNo);
  const hjwrList = computed(() => reportStore.getLossEnv)
  const ccssList = computed(() => reportStore.getLossMoney)
  // const corpNameList = ref<string[]>();
  const InputTextArea = Input.TextArea;
  const props = defineProps({
    reportType: { type: Number },
    reportId: { type: Number },
    addType: { type: Number },
    editType: { type: String },
  });
  const emits = defineEmits(['close-drawer', 'reload']);

  function closeDrawer() {
    emits('close-drawer');
  }
  watch(
    () => ({
      id: props.reportId,
      editType: props.editType,
      no: unref(no),
      addType: props.addType,
    }),
    async (newValues, _) => {
      console.log(newValues,999);
      
      if (newValues.id) {
        await nextTick();
        loadReportSource(newValues.id!, newValues.no, newValues.editType);
      }else{
        await nextTick();
        loadBu()
      }
    },
    {
      immediate: true,
      deep: true,
    },
  );
  const {
    registerForm,
    registerTable,
    handleAdd,
    createActions,
    getFieldsValue,
    changeAccLevel,
    changeAccType,
    changeUnsafe,
    needToShow,
    lossToShow,
    header,
    uploadUrl,
    fileList,
    imgList,
    videoList,
    loading,
    registerMeasureTable,
    handleAddMeasure,
    registerFileTable,
    createFileActions,
    changeLossClassification,
    changeInfluence,
    beforeUploadImage,
    registerModal,
    submit,
    handleSubmitReport,
    handleChangeImage,
    beforeUploadVideo,
    handleChangeVideo,
    beforeUploadFile,
    handleChangeFile,
    loadReportSource,
    loadBu,
    videoName,
    video,
    reportLoading,
    VITE_GLOB_API_URL,
    VITE_GLOB_LOCATION,
    unsafeActOther,
    unsafeEnvOther,
    managerFlawOther,
    handleCancel,
    handlePreview,
    previewVisible,
    previewTitle,
    previewImage,
    analysisOther,
    changeAnalysis,
    handleAnalysis,
    getCorp,
  } = useCreateReport(props.reportType!, closeDrawer, props.addType);
  defineExpose({
    handleSubmitReport,
  });
</script>
<style>
  .uploades .ant-upload-list {
    display: none;
  }
  .table-container {
    max-width: 100% !important; /* 根据需要调整 */
    overflow-x: auto !important; /* 允许横向滚动 */
  }

  .fixed-width-table {
    min-width: 1400px !important; /* 设置固定宽度，根据实际列宽调整 */
  }
  .ant-card-body {
    width: 88vw !important;
  }
</style>
