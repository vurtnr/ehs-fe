<template>
  <div class="bg-white m-2 p-4">
    <!-- 标题 -->
    <div class="flex gap-6 items-center">
      <div class="text-[20px]" v-if="reportTypeSelectValue === '0'">{{
        preReportDetailsData?.name || '--'
      }}</div>
      <div class="text-[20px]" v-else>{{ dataInfo?.name || '--' }}</div>
      <div class="text-[#008bd6fe] bg-[#e8fbfffe] px-1" v-if="reportTypeSelectValue === '0'">事故/事件初报</div>
      <div class="text-[#ff7d00fe] bg-[#fff7e8fe] px-1" v-if="reportTypeSelectValue === '1'">事故/事件快报</div>
      <div class="text-[#008bd6fe] bg-[#e8fbfffe] px-1" v-if="reportTypeSelectValue === '2'">完整报告</div>
      <!-- <div v-if="reportTypeSelectValue === '0'">
        <span
          :class="STAGE_ENUM[preReportDetailsData?.stat]"
          class="w-[6px] h-[6px] inline-block rounded-full"
        ></span>
        {{ statePre['s' + preReportDetailsData?.stat] }}
      </div>
      <div v-else>
        <span
          v-if="dataInfo?.stat"
          :class="STAGE_ENUM[dataInfo?.stat]"
          class="w-[6px] h-[6px] inline-block rounded-full"
        ></span>
        {{ state['s' + dataInfo?.stat] }}
      </div> -->
    </div>
    <!-- 操作按钮 -->
    <div class="flex items-center gap-4 mt-3">
      <div v-if="reportTypeSelectValue === '0'">事故/事件编号：{{ preReportDetailsData?.accNo || '--' }}</div>
      <div v-else>事故/事件编号：{{ dataInfo?.no || '--' }}</div>
      <div v-if="reportTypeSelectValue === '0'">创建人：{{ preReportDetailsData?.createInfo || '--' }}</div>
      <div v-else>创建人：{{ dataInfo?.createInfo || '--' }}</div>
      <div v-if="reportTypeSelectValue === '0'">上报时间：{{ preReportDetailsData?.createTime || '--' }}</div>
      <div v-else>上报时间：{{ dataInfo?.createTime || '--' }}</div>
      <div class="ml-auto flex gap-4 items-center">
        <Dropdown v-if="reportTypeSelectValue !== '0' && useStore.getUserInfo.ehsFlag === true">
          <template #overlay>
            <Menu @click="reportDetailsClick">
              <MenuItem key="1">pdf</MenuItem>
              <MenuItem key="2">word</MenuItem>
            </Menu>
          </template>
          <Button type="primary">
            <VerticalAlignBottomOutlined />
            导出报告详情
            <DownOutlined />
          </Button>
        </Dropdown>
        <Button type="primary" v-if="
          dataInfo?.stat === 2 &&
          dataInfo?.approveInfo &&
          reportTypeSelectValue === '2' &&
          loginEmpno === dataInfo?.approveInfo.split('-')[1]
        " @click="openModalHandleInfo(dataInfo, '审批')">
          <template #icon>
            <AuditOutlined />
          </template>
          审批
        </Button>
        <Button type="primary" @click="openExportReportDrawer(dataInfo)"
          v-if="reportTypeSelectValue === '1' && useStore.getUserInfo.ehsFlag === true">
          <template #icon>
            <VerticalAlignBottomOutlined />
          </template>
          生成事故/事件简报
        </Button>
        <Button type="primary" @click="openExportReportDrawer(dataInfo)"
          v-if="reportTypeSelectValue === '2' && useStore.getUserInfo.ehsFlag === true">
          <template #icon>
            <VerticalAlignBottomOutlined />
          </template>
          生成事故/事件简报
        </Button>
        <Button type="primary" v-if="
          preReportDetailsData &&
          (preReportDetailsData.stat === 1 || preReportDetailsData.stat === 0) &&
          reportTypeSelectValue === '0' &&
          useStore.getUserInfo.orgVos.length > 0 &&
          useStore.getUserInfo.orgVos
            .map((org) => org.baseId)
            .includes(+preReportDetailsData.baseId)
        " @click="openCloseModalInfo(preReportDetailsData)">
          关闭
        </Button>
        <Button type="primary" v-if="
          preReportDetailsData &&
          (preReportDetailsData.stat === 1 || preReportDetailsData.stat === 0) &&
          reportTypeSelectValue === '0' &&
          useStore.getUserInfo.orgVos.length > 0 &&
          useStore.getUserInfo.orgVos
            .map((org) => org.baseId)
            .includes(+preReportDetailsData.baseId)
        " @click="handleEdit(preReportDetailsData)">
          提交快报
        </Button>
        <div v-if="reportId ? dataSource?.stat >= 1 : dataSource?.stat > 1">
          <div id="custom-container"></div>
          <Select ref="select" :getPopupContainer="getPopupContainer" v-model:value="reportTypeSelectValue"
            style="width: 160px" @change="handleChange">
            <SelectOption value="0" v-if="reportId">事故/事件初报</SelectOption>
            <SelectOption value="1" v-if="dataSource?.stat >= 1 && quickShort">事故/事件快报</SelectOption>
            <SelectOption value="2" v-if="dataSource?.stat > 1">完整报告</SelectOption>
          </Select>
        </div>
      </div>
    </div>
    <div v-show="reportTypeSelectValue === '0'">
      <PreReportDetails :data="preReportDetailsData" />
    </div>
    <div v-show="reportTypeSelectValue !== '0'">
      <!-- 事故/事件基本信息 -->
      <div class="mt-6">
        <div class="flex gap-4 my-4 items-center">
          <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
          <div class="text-[16px] font-bold">事故/事件基本信息</div>
        </div>
        <Descriptions size="small" bordered :column="4" :labelStyle="{ width: '180px' }">
          <DescriptionsItem label="事业部" :span="2">{{
            dataInfo?.buName || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="制造基地" :span="2">{{
            dataInfo?.baseName || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="企业名称" :span="2">{{
            dataInfo?.corpName || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="厂区" :span="2">{{
            dataInfo?.factName || '--'
          }}</DescriptionsItem>
          <!-- <DescriptionsItem label="车间" :span="2">{{ dataInfo?.wshpName || '--' }}</DescriptionsItem> -->
          <DescriptionsItem label="部门/单位" :span="2">{{
            dataInfo?.departmentName || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="具体事发地点" :span="2">{{
            dataInfo?.occurAddress || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="事故/事件发生日期" :span="2">{{
            dataInfo?.occurDate || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="事故/事件发生时间" :span="2">{{
            dataInfo?.occurtime || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="当事人" :span="4">
            <Parties :data="dataInfo?.party" v-if="dataInfo?.party.length > 0" />
            <span v-else>--</span>
          </DescriptionsItem>
          <DescriptionsItem label="目击者" :span="2">
            {{ dataInfo?.witnessInfo || '--' }}
          </DescriptionsItem>
          <DescriptionsItem label="目击者联系方式" :span="2">{{
            dataInfo?.witnessPhone || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="调查组组长" v-if="dataInfo?.stat !== 1" :span="4">{{
            dataInfo?.invest || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="调查组成员" v-if="dataInfo?.stat !== 1" :span="4">{{
            dataInfo?.invests || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="损失工时" v-if="dataInfo?.stat !== 1" :span="4">
            {{ dataInfo?.lostTime }}h
          </DescriptionsItem>
        </Descriptions>
      </div>
      <!-- 事故/事件描述 -->
      <div class="mt-6">
        <div class="flex gap-4 my-4 items-center">
          <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
          <div class="text-[16px] font-bold">事故/事件描述</div>
        </div>
        <div>
          <Descriptions size="small" bordered :column="4" :labelStyle="{ width: '180px' }">
            <DescriptionsItem label="事故/事件分类" :span="2">{{
              dataInfo?.levelEnum || '--'
            }}</DescriptionsItem>
            <DescriptionsItem label="后果影响分类" :span="2">{{
              dataInfo?.influenceEnum || '--'
            }}</DescriptionsItem>
            <DescriptionsItem label="事故/事件类型" :span="2">{{
              dataInfo?.atypeEnum || '--'
            }}</DescriptionsItem>
            <DescriptionsItem label="损失分类" :span="2">{{
              dataInfo?.lossEnum || '--'
            }}</DescriptionsItem>

            <DescriptionsItem label="财产损失分级"  v-if="dataInfo?.stat !== 1 && dataInfo?.lossMoneyEnum2" :span="2">{{
              dataInfo?.lossMoneyEnum2 || '--'
            }}</DescriptionsItem>
            <DescriptionsItem label="环境污染分级"  v-if="dataInfo?.stat !== 1 && dataInfo?.lossEnvEnum2" :span="2">{{
              dataInfo?.lossEnvEnum2 || '--'
            }}</DescriptionsItem>

            <DescriptionsItem label="人员伤情描述"  v-if="dataInfo?.stat !== 1" :span="4">
              <PersonnelInjuryDescription :data="dataInfo?.partyDesc" :injuredType="dataInfo?.injuredType" />
            </DescriptionsItem>
            <DescriptionsItem v-if="dataInfo?.stat !== 1" label="直接经济损失" :span="4">{{ dataInfo?.economyLoss || '--' }}
            </DescriptionsItem>
            <DescriptionsItem v-if="dataInfo?.stat !== 1" label="环境污染情况及造成的影响描述" :span="4">
              {{ dataInfo?.impactDesc || '--' }}</DescriptionsItem>
            <DescriptionsItem label="事故/事件描述" :span="4">{{
              dataInfo?.eventDesc || '--'
            }}</DescriptionsItem>
            <DescriptionsItem label="事故/事件照片" :span="4">
              <div class="flex gap-2" v-if="dataInfo?.imgIds.length > 0">
                <ImagePreviewGroup>
                  <Image class="border-1 border-dashed border-light-[#ddd] rounded-[5px] p-1 pr-1" :width="100"
                    v-for="(item, index) in dataInfo?.imgIds" :key="index" :src="apiBase + '/' + item" />
                </ImagePreviewGroup>
              </div>
              <span v-else>--</span>
            </DescriptionsItem>
            <DescriptionsItem label="事故/事件现场视频" :span="4">
              <div class="flex gap-2" v-if="dataInfo?.video">
                <video width="100" height="100" controls>
                  <source :src="apiBase + '/' + dataInfo?.video" type="video/mp4" />
                </video>
              </div>
              <span v-else>--</span>
            </DescriptionsItem>
            <DescriptionsItem label="现场处置和控制措施" :span="4">{{
              dataInfo?.accidentCorrect || '--'
            }}</DescriptionsItem>
            <DescriptionsItem label="事故/事件原因" v-if="dataInfo?.stat === 1" :span="4">{{
              dataInfo?.accidentCause || '--'
            }}</DescriptionsItem>
          </Descriptions>
        </div>
      </div>
      <!-- 事故/事件原因分析 -->
      <div class="mt-6" v-if="dataInfo?.stat !== 1">
        <div class="flex gap-4 my-4 items-center">
          <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
          <div class="text-[16px] font-bold">事故/事件原因分析</div>
        </div>
        <Descriptions size="small" bordered :column="4" :labelStyle="{ width: '180px' }">
          <DescriptionsItem label="事故/事件原因分析方法" :span="4">
            {{ dataInfo?.analy || '--' }}
          </DescriptionsItem>
          <DescriptionsItem label="直接原因" :span="4">{{
            dataInfo?.directCause || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="间接原因(根本原因)" :span="4">{{
            dataInfo?.indirectCause || '--'
          }}</DescriptionsItem>
        </Descriptions>
        <div class="flex gap-2 my-4 items-center">
          <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
          <div class="text-[16px] font-bold">事故/事件原因类别</div>
        </div>
        <Descriptions size="small" bordered :column="4" :labelStyle="{ width: '180px' }">
          <DescriptionsItem label="不安全行为" :span="4">{{
            dataInfo?.unsafeActEnum || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="不安全的状态/环境" :span="4">{{
            dataInfo?.unsafeEnvEnum || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="管理和系统缺陷" :span="4">{{
            dataInfo?.managerFlawEnum || '--'
          }}</DescriptionsItem>
        </Descriptions>
        <div class="flex gap-2 my-4 items-center">
          <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
          <div class="text-[16px] font-bold">事故/事件原因类别具体分析和描述</div>
        </div>
        <Descriptions size="small" bordered :column="4" :labelStyle="{ width: '180px' }">
          <DescriptionsItem label="不安全行为" :span="4">{{
            dataInfo?.unsafeActDesc || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="不安全的状态/环境" :span="4">{{
            dataInfo?.unsafeEnvDesc || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="管理和系统缺陷" :span="4">{{
            dataInfo?.managerFlawDesc || '--'
          }}</DescriptionsItem>
          <DescriptionsItem label="其他类别" :span="4">{{
            dataInfo?.causeOther || '--'
          }}</DescriptionsItem>
        </Descriptions>
      </div>
      <!-- 纠正预防措施 -->
      <div class="mt-6" v-if="dataInfo?.stat !== 1">
        <div class="flex gap-4 my-4 items-center">
          <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
          <div class="text-[16px] font-bold">纠正预防措施</div>
        </div>
        <CorrectiveAction :data="dataInfo?.correct" />
      </div>
      <!-- 附件 -->
      <div class="mt-6">
        <div class="flex gap-4 my-4 items-center">
          <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
          <div class="text-[16px] font-bold">附件</div>
        </div>
        <Attachment :data="dataInfo?.attachment" />
      </div>
    </div>
    <!-- 损工详情 -->
    <div class="mt-6" v-if="dataInfo?.stat !== 1 && dataSource?.levelEnum === 4">
      <div class="flex gap-4 my-4 items-center">
        <div class="w-[4px] h-[18px] bg-[#40a9ff]"></div>
        <div class="text-[16px] font-bold">损失工时</div>
      </div>
      <LoseTime />
    </div>
    <AccidentReportModal @register="registerModal" destroyOnClose @load-data="reload" @close-modal="closeModal" />
    <PreReportModal @register="registerModalPre" destroyOnClose @load-data="reload" @close-modal="closeModal" />
    <ExportReportDrawer key="ExportReportDrawer" @register="registerExportReportDrawer"
      @close-drawer="closeExportReportDrawer" ref="drawerRef" />
    <Drawer @register="reportDrawer" @close="closeDrawerForCustomer" :report-type="paramsDrawer.stat"
      :report-id="paramsDrawer.id" key="reportDrawer" v-show="flag" />
  </div>
</template>
<script setup lang="ts">
import ExportReportDrawer from './ExportReportDrawer.vue';
import { VerticalAlignBottomOutlined } from '@ant-design/icons-vue';
import { useAccidentReportData } from '../hooks/useAccidentReportList';
import { usePreReportList } from '../../accidentPreReport/hooks/usePreReportList';
import AccidentReportModal from '../component/AccidentReportModal.vue';
import PreReportModal from '../../accidentPreReport/component/PreReportModal.vue';
import PreReportDetails from './PreReportDetails.vue';
import Drawer from '../../accidentReport/component/Drawer.vue';
import { ref, unref, nextTick, createVNode, watch,computed } from 'vue';
import { ExclamationCircleOutlined } from '@ant-design/icons-vue';
import { Modal } from 'ant-design-vue';
import {
  Button,
  Select,
  SelectOption,
  Descriptions,
  DescriptionsItem,
  ImagePreviewGroup,
  Image,
  Dropdown,
  Menu,
  MenuItem,
} from 'ant-design-vue';
import { AuditOutlined, DownOutlined } from '@ant-design/icons-vue';
import CorrectiveAction from './CorrectiveAction.vue';
import LoseTime from './LoseTime.vue';
import PersonnelInjuryDescription from './PersonnelInjuryDescription.vue';
import Attachment from './Attachment.vue';
import Parties from './Parties.vue';
import { useAccidentDetails } from '../hooks/useAccidentDetails';
// import { state, statePre, STAGE_ENUM } from '../../type';
import { useUserStore } from '/@/store/modules/user';
import { useReportStore } from '../store/report';
import { router } from '/@/router';
const { reportDrawer, closeCustomerDrawer, openReportDrawer } = useAccidentReportData();
const paramsDrawer = ref<Record<string, string>>({});
const editType = ref<string>('prereport');
const flag = ref<boolean>(true);
function closeDrawerForCustomer() {
  closeCustomerDrawer();
  reload();
  flag.value = false;
  flag.value = true;
}
// 初始化弹出框
const {
  handleChange,
  dataInfo,
  dataSource,
  reportTypeSelectValue,
  preReportDetailsData,
  reportId,
  init,
  quickShort,
  registerExportReportDrawer,
  closeExportReportDrawer,
  openExportReportDrawer,
  reportDetailsClick,
} = useAccidentDetails();
const useStore = useUserStore();
const loginEmpno = ref(useStore.getUserInfo.empno);
const apiBase = ref(import.meta.env.VITE_GLOB_LOCATION);
const { registerModal, openModalHandle } = useAccidentReportData();
const { registerModalPre, closeReportModal } = usePreReportList();
const openModalHandleInfo = (_dataInfo, _btnText) => {
  const params = _dataInfo;
  params.btnText = _btnText;
  openModalHandle(params);
};

const getPopupContainer = () => {
  return document.getElementById('custom-container');
};
const openCloseModalInfo = (_dataInfo) => {
  const params = _dataInfo;
  closeReportModal(params);
};
const reload = () => {
  init();
};

const closeModal = () => {
  console.log('closeModal');
};
const handleEdit = async (params) => {
  if (params.stat === 0) {
    Modal.confirm({
      title: () => '存在未完成的草稿',
      icon: () => createVNode(ExclamationCircleOutlined),
      content: () => createVNode('div', { style: 'color:red;' }, '是否跳转到草稿列表进行修改？'),
      onOk() {
        router.push({
          path: '/accidentManage/draft',
        });
      },
      onCancel() {
        console.log('Cancel');
      },
      class: 'test',
    });
    return false;
  }
  paramsDrawer.value = unref(params);
  //上报事故事件初报
  await openReportDrawer(true, {
    type: 1,
    title: '上报事故/事件快报',
    // reportId: params.id,
    id: null,
    editType: editType.value,
  });
  await nextTick();
  const store = useReportStore();
  store.setAllDict();
  store.setInitialize(Number(params.id));
};

const drawerRef = ref();
const loadDrawer = () => {
  if (drawerRef.value) {
    closeExportReportDrawer();
  }
};
watch(
  () => router.currentRoute.value,
  async () => {
    loadDrawer();
  },
  {
    immediate: true,
    deep: true,
  },
);
</script>
