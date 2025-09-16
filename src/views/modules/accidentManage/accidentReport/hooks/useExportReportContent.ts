import { ref, reactive, toRaw, onMounted } from 'vue';
import { exportAccBaseShot } from '../services/index';
import { downloadByData } from '/@/utils/file/download';
import { useMessage } from '/@/hooks/web/useMessage';
import dayjs from 'dayjs';
export function useExportReportContent(props) {
  const formRef = ref();
  const { createMessage } = useMessage();
  const formState = reactive({
    exportFormat: '',
    base: <Array<string>>[],
    desc: <Array<string>>[],
    baseAll: false,
    descAll: false,
  });

  onMounted(() => {
    formState.exportFormat = '';
    formState.base = [];
    formState.desc = [];
    formState.baseAll = false;
    formState.descAll = false;
  });

  const briefReportBase = [
    'factName',
    'occurAddress',
    'partyInfo',
    'partyPhone',
    'witnessInfo',
    'occurDate',
    'occurTime',
    'partyDept',
    'corpName',
    'wshpName',
    'baseName',
    'deptName',
    'witnessPhone',
  ];
  const completeReportBase = [
    'factName',
    'occurAddress',
    'partyInfo',
    'witnessPhone',
    'lostTime',
    'investInfo',
    'partyPhone',
    'investInfos',
    'witnessInfo',
    'occurDate',
    'occurTime',
    'partyDept',
    'corpName',
    'wshpName',
    'baseName',
    'deptName',
  ];
  const briefReportDesc = [
    'levelEnum',
    'influenceEnum',
    'atypeEnums',
    'eventDesc',
    'accidentCorrect',
    'injureDesc',
    'lossEnums',
    'accidentCause',
    'imgIds',
  ];
  const completeReportDesc = [
    'levelEnum',
    'influenceEnum',
    'atypeEnums',
    'eventDesc',
    'directCause',
    'accidentCorrect',
    'injureDesc',
    'lossEnums',
    'imgIds',
    'indirectCause',
    'unsafeActEnums',
    'unsafeActDesc',
    'managerFlawEnums',
    'unsafeEnvDesc',
    'unsafeEnvEnum',
    'managerFlawDesc',
    'causeOther',
    'economyLoss',
    'impactDesc',
    'correct',
  ];

  const baseAllChange = (e: any, stat) => {
    console.log('baseAllChange', e);
    if (e.target.checked === true) {
      if (stat === 1) {
        formState.base = briefReportBase;
      } else {
        formState.base = completeReportBase;
      }
    } else {
      formState.base = [];
    }
  };
  const baseChange = (e: any, stat: number) => {
    console.log('baseChange', e);
    if (stat === 1) {
      if (briefReportBase.length !== e.length) {
        formState.baseAll = false;
      } else {
        formState.baseAll = true;
      }
    } else {
      if (completeReportBase.length !== e.length) {
        formState.baseAll = false;
      } else {
        formState.baseAll = true;
      }
    }
  };
  const descAllChange = (e: any, stat) => {
    console.log('descAllChange', e);
    if (e.target.checked === true) {
      if (stat === 1) {
        formState.desc = briefReportDesc;
      } else {
        formState.desc = completeReportDesc;
      }
    } else {
      formState.desc = [];
    }
  };
  const descChange = (e: any, stat) => {
    console.log('descChange', e);
    if (stat === 1) {
      if (briefReportDesc.length !== e.length) {
        formState.descAll = false;
      } else {
        formState.descAll = true;
      }
    } else {
      if (completeReportDesc.length !== e.length) {
        formState.descAll = false;
      } else {
        formState.descAll = true;
      }
    }
  };

  const isLoading = ref(false);

  const handleConfirm = () => {
    console.log('props', props.data);
    formRef.value
      .validate()
      .then(async () => {
        console.log('values', formState, toRaw(formState));
        const data = props.data;
        const params = {
          exportFormat: formState.exportFormat,
          exportType: props.data.stat === 1 ? '1' : '2',
          id: data.id,
          no: data.no,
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
            analysis: data.analysis,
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
          displays: '',
        };
        if(data.levelEnum == '损工事故'){
          params.accBaseExportPdfDTO.lostTime = data.lostTime || 0//损失工时
        }
        const arr = formState.base.concat(formState.desc);
        if (formState.base.length > 0) {
          arr.push('baseInfo');
        }
        if (formState.desc.includes('correct')) {
          if (formState.desc.length > 1) {
            arr.push('baseDesc');
          }
        } else {
          if (formState.desc.length > 0) {
            arr.push('baseDesc');
          }
        }
        params.displays = arr.join(',');
        isLoading.value = true;
        const blob = await exportAccBaseShot(params); // 生成简报
        const reportType = props.data.stat === 1 ? '简报' : '简报';
        const suffix = formState.exportFormat;
        const mime = formState.exportFormat === 'pdf' ? 'application/pdf' : 'application/msword';
        const fileName =
          data.name +
          '_' +
          '事故事件' +
          reportType +
          '_' +
          dayjs().format('YYYY-MM-DD HH-mm-ss') +
          '.' +
          suffix;
        downloadByData(blob, fileName, mime);
        createMessage.success('导出成功');
        isLoading.value = false;
      })
      .catch((error) => {
        console.log('error', error);
        isLoading.value = false;
      });
  };
  return {
    handleConfirm,
    formRef,
    formState,
    isLoading,
    baseAllChange,
    baseChange,
    descAllChange,
    descChange,
  };
}
