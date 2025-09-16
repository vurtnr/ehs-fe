import { getSunmmer } from '../tableData';
import { useTable } from '/@/components/Table';
import { getPointsSummary } from '../services';
import { useI18n } from '/@/hooks/web/useI18n';
import { FormProps } from '/@/components/Table';
import { onMounted, ref } from 'vue';
// 日期中文配置
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
dayjs.locale('zh-cn');

export function useSummer() {
  const { t } = useI18n();
  async function submitFun() {
    reload();
    const data = getForm().getFieldsValue();
    pointsSummary.value = await getPointsSummary(data);
  }
  const pointsSummary = ref<Record<string,any>>()
  function getFormConfig(): Partial<FormProps> {
    return {
      labelWidth: 60,
      showAdvancedButton: true,
      autoAdvancedLine: 1,
      alwaysShowLines: 1,
      // 日期选择框格式
      fieldMapToTime: [
        ['createTime', ['startTime', 'endTime'], ['YYYY-MM-DD 00:00:00', 'YYYY-MM-DD 23:59:59']],
      ],
      schemas: [
        {
          field: 'createTime',
          component: 'RangePicker',
          label: t('时间 '),
          colProps: {
            span: 18,
          },
        },
      ],
      submitOnReset: true,
      submitFunc: submitFun,
    };
  }
  // 初始化表格
  const [registerTableSummer, { reload, getForm }] = useTable({
    title: '',
    columns: getSunmmer(),
    api: getPointsSummary,
    bordered: true,
    canResize: true,
    useSearchForm: true,
    formConfig: getFormConfig(),
    maxHeight: 330,
    showIndexColumn: false,
    showTableSetting: false,
    clickToRowSelect: false,
    pagination: false,
    fetchSetting: {
      listField: 'basePointsSummaryVOList',
    },
    rowKey: 'baseId',
  });
  onMounted(async() => {
    pointsSummary.value = await getPointsSummary();
  })
  return {
    registerTableSummer,
    pointsSummary,
  };
}
