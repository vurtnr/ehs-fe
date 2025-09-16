import { BasicColumn } from '/@/components/Table';

export function getBasicColumns(): BasicColumn[] {
  return [
    {
      title: '事故/事件名称',
      dataIndex: 'accName',
    },
    {
      title: '事故/事件编号',
      dataIndex: 'accNo',
    },
    {
      title: '整改措施',
      dataIndex: 'correctTitle',
    },
    {
      title: '状态',
      dataIndex: 'stat',
    },
    {
      title: '计划完成时间',
      dataIndex: 'planTime',
    },
    {
      title: '责任人',
      dataIndex: 'oprInfos',
    },
    {
      title: '创建人',
      dataIndex: 'createInfo',
    },
    {
      title: '创建时间',
      dataIndex: 'createTime',
    },
  ];
}
