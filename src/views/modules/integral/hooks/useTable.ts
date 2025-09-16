import { getScoreLog } from "../services";
import { BasicColumn, useTable } from "/@/components/Table";

export function useIntegralTable(id:number,orgId:number) {
  function getColumns(): BasicColumn[] {
    return [
      {
        title: '变更时间',
        dataIndex: 'createTime'
      },
      {
        title: '积分数量',
        dataIndex: 'integral'
      },
      {
        title: '变更方式',
        dataIndex: 'acquireType'
      },
      {
        title: '变更原因',
        dataIndex: 'cause',
        width:200
      },
      {
        title: '变更人',
        dataIndex: 'alterUser'
      }
    ]
  }
  const [registerTable] = useTable({
    // title: '积分日志',
    columns: getColumns(),
    api:async ({current,size}) => {
      // console.log(a)
      const res = await getScoreLog({current,size,userId:String(id),orgId});
      console.log(res)
      return Promise.resolve(res);
    },
    bordered: true,
    pagination:true,
    showIndexColumn: false,
    showTableSetting: false,
    clickToRowSelect: false,
    fetchSetting: {
      listField: 'records',
    },
    maxHeight: 300
  });
  return {
    registerTable
  }
}
