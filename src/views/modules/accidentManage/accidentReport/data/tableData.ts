import { BasicColumn } from '/@/components/Table';

const approveInfo = (record: any) => {
  //事故事件调查、审批不通过 显示创建人
  //审批通过 显示当前处理人
  //措施整改、整改验收 显示整改处理人
  if (record.stat === 1 || record.stat === 3) {
    return record.createInfo;
  } else if (record.stat === 2) {
    return record.approveInfo === 'end' ? '--' : record.approveInfo;
  } else if (record.stat === 4 || record.stat === 5) {
    return record.correctProcessorInfos.join(',');
  } else {
    return '--';
  }
};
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
      title: '当前处理人',
      dataIndex: 'approveInfo',
      width: 260,
      customRender: ({ record }) => {
        return approveInfo(record);
      },
    },
    {
      title: '事业部/产品线',
      dataIndex: 'buName',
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

export const CompanyData = new Map([
  [
    1,
    [
      '天合光能股份有限公司',
      '天合光能（常州）科技有限公司',
      '盐城天合国能光伏科技有限公司',
      '天合光能科技（盐城）有限公司',
      '天合光能（盐城大丰）有限公司',
      '天合光能（盐城）新能源有限公司',
      '天合光能（盐城亭湖）科技有限公司',
      '天合光能（盐城亭湖）光电有限公司',
      '天合光能（东台）光电有限公司',
      '天合光能（东台）科技有限公司',
      '天合光能（宿迁）有限公司',
      '天合光能（宿迁）光电有限公司',
      '天合光能（宿迁）科技有限公司',
      '天合光能（义乌）科技有限公司',
      '天合光能（淮安）光电有限公司',
      '天合光能（淮安）科技有限公司',
      '天合光能（扬州）光电有限公司',
      '天合光能（扬州）科技有限公司',
      '天合光能（青海）光电有限公司',
      '天合光能（青海）科技有限公司',
      '盐城合生柳环保科技有限公司',
      '淮安合生柳环保科技有限公司',
      '内蒙古天晟新科技有限公司',
    ],
  ],
  [2, ['江苏天合储能有限公司', '天合储能（滁州）有限公司', '天合储能（大丰）有限公司']],
  [
    3,
    [
      '天合光能（青海）晶硅有限公司',
      '天合光能（青海）光伏材料有限公司',
      '天合光能（青海）新材料有限公司',
      '天合光能（德阳）晶硅有限公司',
      '天合光能（德阳）新材料有限公司',
      '天合光能（宿迁）硅材料有限公司',
      '天合光能（淮安）光伏材料有限公司',
      '天合光能（越南）晶硅有限公司',
      '天合光能（扬州）光伏材料有限公司',
    ],
  ],
]);
