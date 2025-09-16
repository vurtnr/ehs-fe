import { BasicColumn } from '/@/components/Table';

export enum state {
  's1' = '已提交',
  's2' = '已指派',
  's3' = '已完成',
  's4' = '已验证',
  's5' = '已驳回',
  's6' = '验证不通过',
  's7' = '已退回',
  's8' = '已关闭',
}
export function getBasicColumns(): BasicColumn[] {
  return [
    {
      title: '隐患编号',
      dataIndex: 'hiddenDangerNo',
      fixed: 'left',
      // defaultHidden: true,
    },
    {
      title: '事业部/产品线',
      dataIndex: 'tenantName',
    },
    {
      title: '所属公司',
      dataIndex: 'enterpriseName',
    },
    {
      title: '隐患基地',
      dataIndex: 'base',
    },
    {
      title: '隐患厂区',
      dataIndex: 'factoryArea',
    },
    {
      title: '隐患车间',
      dataIndex: 'workshop',
    },
    {
      title: '详细地点',
      dataIndex: 'location',
    },
    {
      title: '隐患描述',
      dataIndex: 'description',
    },
    {
      title: '可能后果',
      dataIndex: 'consequence',
      // customRender: ({ record }) => {
      //   return t(record.type);
      // },
    },
    {
      title: '上报人员',
      dataIndex: 'realName',
    },
    // {
    //   title: '所属部门',
    //   dataIndex: 'deptName',
    // },
    {
      title: '处理状态',
      dataIndex: 'state',
    },
    {
      title: '当前处理人',
      dataIndex: 'handlers',
      customRender: (value: any) => {
        const handlersArr = value.text.split('/');
        const newArr: string[] = [];
        handlersArr.forEach((item) => {
          newArr.push(item.replace(/[^\u4e00-\u9fa5]/gi, ''));
        });
        return newArr.join('/');
      },
    },
    {
      title: '上报时间',
      dataIndex: 'createTime',
    },
    {
      title: '指派时间',
      dataIndex: 'assignATime',
    },
    {
      title: '完成时间',
      dataIndex: 'completeTime',
    },
    {
      title: '验证时间',
      dataIndex: 'validatorTime',
    },
  ];
}
