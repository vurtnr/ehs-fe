import { BasicColumn } from '/@/components/Table';
export const columns: BasicColumn[] = [
  {
    title: '当事人',
    dataIndex: 'name',
    align: 'left',
  },
  {
    title: '性别',
    dataIndex: 'sex',
    align: 'left',
  },
  {
    title: '联系方式',
    dataIndex: 'phone',
    align: 'left',
  },
  {
    title: '雇佣方',
    dataIndex: 'status',
  },
  {
    title: '受伤人体部位',
    dataIndex: 'remarks',
  },
  {
    title: '人体伤情描述',
    dataIndex: 'createTime',
  },
];
export interface Items {
  label: string;
  value: string;
}