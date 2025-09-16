import { BasicColumn } from '/@/components/Table';

export function getBasicColumns(): BasicColumn[] {
  return [
    {
      title: 'id',
      dataIndex: 'id',
      defaultHidden: true,
    },
    {
      title: '用户姓名',
      dataIndex: 'realname',
    },
    {
      title: '工号',
      dataIndex: 'userId',
    },
    {
      title: '所属部门',
      dataIndex: 'deptName',
    },
    {
      title: '积分来源',
      dataIndex: 'buName'
    },
    {
      title: '基地名称',
      dataIndex: 'baseName',
      defaultHidden: true,
    },
    {
      title: '当前积分数量',
      dataIndex: 'currentScore',
    },
    {
      title: '上报隐患数量',
      dataIndex: 'numberOfReports',
      // customRender: ({ record }) => {
      //   return t(record.type);
      // },
    },
    {
      title: '兑换礼品数量',
      dataIndex: 'numberOfReceive',
    },
    {
      title: '已消耗积分数量',
      dataIndex: 'quantityConsumed',
    },
  ];
}
export function getSunmmer(): BasicColumn[] {
  return [
    {
      title: '所属基地',
      dataIndex: 'baseName',
    },
    {
      title: '积分发放',
      dataIndex: 'totalPoints',
    },
    {
      title: '已兑换礼品数量',
      dataIndex: 'giftNumber'
    },
    {
      title: '已消耗积分',
      dataIndex: 'consumedPoints'
    }
  ]
}
