import { BasicColumn, FormSchema } from '/@/components/Table';
import { DescItem } from '/@/components/Description';
import { useI18n } from '/@/hooks/web/useI18n';
export const { t } = useI18n();

export const columns: BasicColumn[] = [
  {
    title: t('sysLog.table.realName'),
    dataIndex: 'realName',
    width: 140,
  },
  {
    title: t('sysLog.table.operName'),
    dataIndex: 'operName',
    width: 120,
  },
  {
    title: t('sysLog.table.operationModule'),
    dataIndex: 'logModule',
    width: 350,
    customRender: ({ record }) => {
      return t(record.logModule);
    },
  },
  {
    title: t('sysLog.table.operationContent'),
    dataIndex: 'logTitle',
    width: 150,
    customRender: ({ record }) => {
      return t(record.logTitle);
    },
  },
  {
    title: t('sysLog.table.operationTime'),
    dataIndex: 'createTime',
    width: 250,
  },
  {
    title: t('sysLog.table.IP'),
    dataIndex: 'ipAddress',
    width: 140,
  },
  {
    title: t('sysLog.table.methodName'),
    dataIndex: 'requsetMethod',
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'req',
    label: t('sysLog.seach.operator'),
    component: 'Input',
    componentProps: {
      placeholder: t('sysLog.seach.operatorPla'),
    },
  },
  {
    field: 'fieldTime',
    component: 'RangePicker',
    labelWidth: 120,
    label: t('sysLog.seach.operationTime'),
  },
];

export const descFormSchema: DescItem[] = [
  {
    field: 'logModule',
    label: '操作模块',
    labelMinWidth: 80,
  },
  {
    field: 'logTitle',
    label: '操作内容',
    labelMinWidth: 80,
  },
  {
    field: 'logStatusDesc',
    label: '日志状态',
  },
  {
    field: 'userPlatformDesc',
    label: '用户平台',
  },
  {
    field: 'requsetUri',
    label: '请求地址',
  },
  {
    field: 'requsetType',
    label: '请求方式',
  },
  {
    field: 'requsetMethod',
    label: '请求方法',
  },
  {
    field: 'requsetParams',
    label: '请求参数',
  },
  {
    field: 'requsetTime',
    label: '请求耗时',
  },
  {
    field: 'operName',
    label: '操作人员',
  },
  {
    field: 'ipAddress',
    label: 'IP地址',
  },
  {
    field: 'operLocation',
    label: '操作地点',
  },
  {
    field: 'browser',
    label: '浏览器类型',
  },
  {
    field: 'os',
    label: '操作系统',
  },
  {
    field: 'remarks',
    label: '备注',
  },
  {
    field: 'createTime',
    label: '操作时间',
  },
];
