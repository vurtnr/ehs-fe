import { onMounted, ref,computed } from 'vue';
import { useRoute } from 'vue-router';
import { useDrawer } from '/@/components/Drawer';
import {
  queryReportById,
  queryByType,
  queryPreReportByCode,
  exportAccBase,
} from '../services/index';
import { downloadByData } from '/@/utils/file/download';
import dayjs from 'dayjs';
import { useUserStore } from '/@/store/modules/user';
import { useReportStore } from '../store/report';
export function useAccidentDetails() {
  const userStore = useUserStore();
  // 初始化抽屉
  const [
    registerExportReportDrawer,
    { openDrawer: openExportReport, closeDrawer: closeExportReportDrawer },
  ] = useDrawer();
  const store = useReportStore();
  const hjwrList =  computed(() => store.getLossEnv)
  const ccssList =  computed(() => store.getLossMoney)
  const route = useRoute();
  const dataInfo = ref();
  const dataSource = ref();
  let reportType: any = {};
  const tempData = ref();
  const stat = ref();
  const type = ref();
  const quickShort = ref();
  const reportTypeSelectValue = ref();
  const preReportDetailsData = ref();
  const reportId = ref(''); //初报id 如果有说明有初报 如果为空字符串说明没有初报
  onMounted(async () => {
    if (
      Number(route.query.tenantId) &&
      Number(route.query.tenantId) !== userStore.getUserInfo.tenantId
    ) {
      await userStore.changeTenant(Number(route.query.tenantId));
      location.reload();
    } else {
      init();
    }
  });
  const init = async () => {
    const id: any = route.query.id;
    const no: any = route.query.no;
    stat.value = route.query.stat;
    reportId.value = String(route.query.reportId);
    type.value = route.query.type;
    //事故初报详情
    if (reportId.value) {
      preReportDetailsData.value = await queryPreReportByCode({ id: +reportId.value });
    }
    //事故快报 完整报告详情
    if (id) {
      dataSource.value = await queryReportById({ id: id, no: no });
      quickShort.value = dataSource.value.quickShot;
      if (quickShort.value) {
        quickShort.value = { ...JSON.parse(dataSource.value.quickShot) };
        quickShort.value.buName = dataSource.value.buName
        if ((dataSource.value.attachment ?? []).length > 0) {
          (quickShort.value.attachment ?? []).map((item) => {
            item.createDate = dataSource.value.attachment[0].createDate;
          });
        }
        quickShort.value.departmentName = dataSource.value.departmentName;
        quickShort.value.no = dataSource.value.no;
        quickShort.value.id = dataSource.value.id;
        quickShort.value.createInfo = dataSource.value.createInfo;
      }
      tempData.value = { ...dataSource.value };
      if (type.value === '1') {
        formatData(quickShort.value);
      } else if (type.value === '2') {
        formatData(tempData.value);
      } else {
      }
    }
    // 刚进入页面的时候，reportTypeSelectValue值反显
    reportTypeSelectValue.value = type.value;
  };
  const handleChange = async (_val) => {
    tempData.value = {};
    if (_val === '1') {
      formatData(quickShort.value);
    } else if (_val === '2') {
      formatData(dataSource.value);
    } else {
    }
  };
  const formatData = async (_tempData) => {
    tempData.value = {};
    tempData.value = { ..._tempData };
    reportType = await queryByType({ type: 0 });
    if (tempData.value.levelEnum === 9) {
      if (tempData.value.levelOther) {
        tempData.value.levelEnum =
          reportType.level[tempData.value.levelEnum] + '-' + tempData.value.levelOther;
      } else {
        tempData.value.levelEnum = reportType.level[tempData.value.levelEnum];
      }
    } else {
      tempData.value.levelEnum = reportType.level[tempData.value.levelEnum] || '--';
    }
    tempData.value.influenceEnum = reportType.influence[tempData.value.influenceEnum] || '--';
    tempData.value.atypeEnum = ''; //事故/事件类型
    tempData.value.lossEnum = ''; //损失分类
    tempData.value.unsafeActEnum = ''; //不安全行为
    tempData.value.unsafeEnvEnum = ''; //不安全环境状态
    tempData.value.managerFlawEnum = ''; //管理和系统缺陷
    tempData.value.analy = ''; //事故/事件原因分析方法
    tempData.value.invest = ''; //调查组长
    tempData.value.invests = ''; //调查组成员
    if (tempData.value.analysis) {
      if (tempData.value.analysis === 5) {
        if (tempData.value.analysisOther) {
          tempData.value.analy +=
            reportType.analysis[tempData.value.analysis] + '-' + tempData.value.analysisOther;
        } else {
          tempData.value.analy = reportType.analysis[tempData.value.analysis];
        }
      } else {
        tempData.value.analy = reportType.analysis[tempData.value.analysis];
      }
    }
    if (tempData.value.atypeEnums?.length > 0) {
      const arr: Array<string> = [];
      tempData.value.atypeEnums.map((_item, _index) => {
        if (_item === 12) {
          if (tempData.value.atypeOther) {
            arr[_index] = reportType.acc_type[_item] + '-' + tempData.value.atypeOther;
          } else {
            arr[_index] = reportType.acc_type[_item];
          }
        } else {
          arr[_index] = reportType.acc_type[_item];
        }
      });
      tempData.value.atypeEnum = arr.join('，');
    }
    if (tempData.value.lossEnums?.length > 0) {
      const arr: Array<string> = [];
      tempData.value.lossEnums.map((_item, _index) => {
        if (_item === 3) {
          if (tempData.value.lossOther) {
            arr[_index] = reportType.loss[_item] + '-' + tempData.value.lossOther;
          } else {
            arr[_index] = reportType.loss[_item];
          }
        } else {
          arr[_index] = reportType.loss[_item];
        }
      });
      tempData.value.lossEnum = arr.join('，');
    }

    if (tempData.value.unsafeActEnums?.length > 0) {
      const arr: Array<string> = [];
      tempData.value.unsafeActEnums.map((_item, _index) => {
        if (_item === 11) {
          if (tempData.value.unsafeActOther) {
            arr[_index] = reportType.unsafe_act[_item] + '-' + tempData.value.unsafeActOther;
          } else {
            arr[_index] = reportType.unsafe_act[_item];
          }
        } else {
          arr[_index] = reportType.unsafe_act[_item];
        }
      });
      tempData.value.unsafeActEnum = arr.join('，');
    }
    if (tempData.value.unsafeEnvEnums?.length > 0) {
      const arr: Array<string> = [];
      tempData.value.unsafeEnvEnums.map((_item, _index) => {
        if (_item === 12) {
          if (tempData.value.unsafeEnvOther) {
            arr[_index] = reportType.unsafe_env[_item] + '-' + tempData.value.unsafeEnvOther;
          } else {
            arr[_index] = reportType.unsafe_env[_item];
          }
        } else {
          arr[_index] = reportType.unsafe_env[_item];
        }
      });
      tempData.value.unsafeEnvEnum = arr.join('，');
    }
    if (tempData.value.managerFlawEnums?.length > 0) {
      const arr: Array<string> = [];
      tempData.value.managerFlawEnums.map((_item, _index) => {
        if (_item === 7) {
          if (tempData.value.managerFlawOther) {
            arr[_index] = reportType.manager_flaw[_item] + '-' + tempData.value.managerFlawOther;
          } else {
            arr[_index] = reportType.manager_flaw[_item];
          }
        } else {
          arr[_index] = reportType.manager_flaw[_item];
        }
      });
      tempData.value.managerFlawEnum = arr.join('，');
    }
    if (tempData.value.correct?.length > 0) {
      tempData.value.correct.map((item, index) => {
        item.index = index;
      });
    }
    if (tempData.value.investInfo?.length > 0) {
      tempData.value.invest = tempData.value.investInfo.join('，');
    }
    if (tempData.value.investInfos?.length > 0) {
      tempData.value.invests = tempData.value.investInfos.join('，');
    }
    if (tempData.value.party && tempData.value.party.length > 0) {
      //人员伤情描述数据处理
      tempData.value.partyDesc = tempData.value.party.filter((item) => {
        return item.isInjured === 1;
      });
    }
    if (tempData.value.partyDesc?.length > 0) {
      tempData.value.partyDesc.map((item) => {
        item.injuredEnum = [];
        if (item.injuredEnums?.length > 0) {
          item.injuredEnums.map((_item, _index) => {
            item.injuredEnum[_index] = reportType.injured[_item];
          });
        }
        item.injuredEnum = item.injuredEnum.join('，');
      });
    }

    if (tempData.value.correct && tempData.value.correct.length > 0) {
      tempData.value.correctId = tempData.value.correct.map((item) => item.id);
    }
    if (tempData.value.occurTime) {
      tempData.value.occurDate = tempData.value.occurTime.split(' ')[0];
      tempData.value.occurtime = tempData.value.occurTime.split(' ')[1];
    } else {
      tempData.value.occurDate = '--';
      tempData.value.occurtime = '--';
    }
    tempData.value.injuredType = reportType.injured;

    let hjwrRes = hjwrList.value.find(item=>item.value == tempData.value.lossEnvEnum)
    let moneyRes = ccssList.value.find(item=>item.value == tempData.value.lossMoneyEnum)

    tempData.value.lossEnvEnum2 = hjwrRes?hjwrRes.label:''
    tempData.value.lossMoneyEnum2 = moneyRes?moneyRes.label:''
    dataInfo.value = { ...tempData.value };
    console.log(dataInfo.value,tempData.value,ccssList.value,hjwrList.value,90);
   
  };
  const openExportReportDrawer = (params) => {
    params.title = reportTypeSelectValue.value === '1' ? '生成事故/事件简报' : '生成事故/事件简报';
    openExportReport(true, params);
    console.log(params,'xxxzzzzz');
  };
  const reportDetailsClick = async (e) => {
    const data = dataInfo.value;
    console.log(data,'data');
    const params = {
      exportFormat: e.key === '1' ? 'pdf' : 'doc',
      exportType: reportTypeSelectValue.value,
      id: dataSource.value.id,
      no: dataSource.value.no,
      accBaseExportPdfDTO: {
        name: data.name,
        no: data.no,
        deptName: data.deptName,
        baseName: data.baseName,
        corpName: data.corpName,
        factName: data.factName,
        wshpName: data.wshpName,
        partyDept: data.departmentName,
        occurAddress: data.occurAddress,
        occurDate: data.occurDate,
        occurTime: data.occurtime,
        party: data.party,
        witnessInfo: data.witnessInfo,
        witnessPhone: data.witnessPhone,
        investInfo: data.investInfo,
        investInfos: data.investInfos,
        levelEnum: data.levelEnum,
        influenceEnum: data.influenceEnum,
        atypeEnums: data.atypeEnum,
        lossEnums: data.lossEnum,
        isInjured: '',
        economyLoss: data.economyLoss,
        impactDesc: data.impactDesc,
        eventDesc: data.eventDesc,
        imgIds: data.imgIds.length > 0 ? data.imgIds : [],
        video: data.video,
        accidentCorrect: data.accidentCorrect,
        accidentCause: data.accidentCause,
        analysis: data.analy,
        directCause: data.directCause,
        indirectCause: data.indirectCause,
        unsafeActEnum: data.unsafeActEnum,
        unsafeEnvEnum: data.unsafeEnvEnum,
        managerFlawEnum: data.managerFlawEnum,
        unsafeActDesc: data.unsafeActDesc,
        unsafeEnvDesc: data.unsafeEnvDesc,
        managerFlawDesc: data.managerFlawDesc,
        causeOther: data.causeOther,
        correct: data.correct,
      },
    };
    if(dataSource.value.levelEnum == 4){
      params.accBaseExportPdfDTO.lostTime = tempData.value.lostTime || 0//损失工时
    }
    const blob = await exportAccBase(params);
    const reportType = reportTypeSelectValue.value === '1' ? '快报' : '完整报告';
    const suffix = e.key === '1' ? 'pdf' : 'doc';
    const mime = e.key === '1' ? 'application/pdf' : 'application/msword';
    const fileName =
      dataInfo.value.name +
      '_' +
      '事故事件' +
      reportType +
      '_' +
      dayjs().format('YYYY-MM-DD HH-mm-ss') +
      '.' +
      suffix;
    downloadByData(blob, fileName, mime);
  };
  return {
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
  };
}
