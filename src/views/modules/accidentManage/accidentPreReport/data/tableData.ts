import { BasicColumn } from '/@/components/Table';

export function getBasicColumns(): BasicColumn[] {
  return [
    {
      title: '事故/事件名称',
      dataIndex: 'name',
    },
    {
      title: '发生日期',
      dataIndex: 'occurTime',
    },
    {
      title: '状态',
      dataIndex: 'stat',
    },
    // {
    //   title: '当前处理人',
    //   dataIndex: 'approveInfo',
    //   width: 240,
    // },
    {
      title:'事业部/产品线',
      dataIndex:'buName'
    },
    {
      title: '企业名称',
      dataIndex: 'corpName',
    },
    {
      title: '制造基地',
      dataIndex: 'baseName',
    },
    {
      title: '具体事发地点',
      dataIndex: 'occurAddress',
    },
    {
      title: '报告类型',
      dataIndex: 'reportType',
    },
    {
      title: '上报人',
      dataIndex: 'createInfo',
    },
    {
      title: '上报时间',
      dataIndex: 'createTime',
    },
  ];
}
