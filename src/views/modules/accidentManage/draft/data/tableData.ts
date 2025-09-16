import { BasicColumn } from '/@/components/Table';

export enum state {
  's1' = '事故/事件调查',
  's2' = '报告审批', //后端返回状态 提交完整报告
  's3' = '报告审批不通过', //后端返回状态 完整报告驳回
  's4' = '措施整改',
  's5' = '整改验收', //后端返回状态 整改完成
  's6' = '整改验收', //后端返回状态 整改验收失败
  's10' = '事故/事件完结',
}
export function getBasicColumns(): BasicColumn[] {
  return [
    {
      title: '事故/事件名称',
      dataIndex: 'name',
      width: 310, // 设置第一列的宽度
      fixed: 'left', // 将第一列固定到左侧
    },
    {
      title: '发生日期',
      dataIndex: 'occurDate',
    },
    {
      title: '报告类型',
      dataIndex: 'reportType',
    },

    {
      title: '事故/事件阶段',
      dataIndex: 'stat',
    },
    {
      title: '企业/基地',
      dataIndex: 'baseName',
    },
    {
      title: '厂区',
      dataIndex: 'factName',
    },
    {
      title: '车间',
      dataIndex: 'wshpName',
    },
    {
      title: '事故/事件分类',
      dataIndex: 'levelEnum',
    },
    {
      title: '事故/事件类型',
      dataIndex: 'atypeEnum',
    },
    {
      title: '事故/事件编号',
      dataIndex: 'no',
    },

    {
      title: '创建人',
      dataIndex: 'createInfo',
    },
    {
      title: '上报时间',
      dataIndex: 'createTime',
    },
  ];
}
