
import { useTable, BasicColumn, FormProps, FormSchema } from '/@/components/Table';
import { useMessage } from '/@/hooks/web/useMessage';
import { useI18n } from '/@/hooks/web/useI18n';
import { selectPageListApi, selectDictModeWithListApi, selectOrgApi, updateStatusEnterpriseApi, deleteEnterpriseApi } from '../service'
const { createMessage, createConfirm } = useMessage();

export const { t } = useI18n();
// 编辑（禁用启用)与删除事件
interface operateType {
  // 编辑还是删除的标志
  operateTip: boolean;
  // 编辑或删除的接口
  operateFun: Function;
  // 编辑或删除的参数
  operateParams: unknown;
  // 重新刷新表格的方法
  reloadTable: Function;
}
const columns: BasicColumn[] = [
  {
    title: '企业名称',
    dataIndex: 'name',
  },
  {
    title: '事业部/产品线',
    dataIndex: 'buName',
  },
  {
    title: '制造基地',
    dataIndex: 'baseName',
  },
  {
    title: '工厂类型',
    dataIndex: 'factoryTypeName',
  },
  {
    title: '状态',
    dataIndex: 'statusName',
  },
  {
    title: '操作人',
    dataIndex: 'operateUser',
  },
  {
    title: '操作时间',
    dataIndex: 'updateTime',
  }
];
function formSchemas(): FormSchema[] {
  return [
    {
      field: 'name',
      component: 'Input',
      label: '企业名称',
      labelWidth: '60',
      colProps: {
        span: 6,
      },
      componentProps: () => {
        return {

        };
      },
    },
    {
      field: 'buId',
      component: 'ApiSelect',
      label: '事业部/产品线',
      labelWidth: '80',
      colProps: {
        span: 6,
      },
      componentProps: ({ formModel, formActionType }) => {
        return {
          api: selectOrgApi,
          params: {
            orgType: 1,
            parentId: 0
          },
          onChange: async (e) => {
            formActionType.setFieldsValue({ baseId: '' })
            formActionType.updateSchema([{
              field: 'baseId', component: 'ApiSelect', componentProps: () => {
                return {
                  api: selectOrgApi,
                  params: {
                    orgType: 2,
                    parentId: e || 0
                  },
                  showSearch: true,
                  resultField: 'records',
                  labelField: 'orgName',
                  valueField: 'id',
                  optionFilterProp: 'label',
                  placeholder: '请选择',
                }
              }
            }])
            // console.log(e, baseArr, 888);
          },
          showSearch: true,
          resultField: 'records',
          labelField: 'orgName',
          valueField: 'id',
          optionFilterProp: 'label',
          placeholder: '请选择',
        };
      },
    },
    {
      field: 'baseId',
      component: 'ApiSelect',
      label: '制造基地',
      labelWidth: '80',
      colProps: {
        span: 6,
      },
      componentProps: () => {
        return {
          api: selectOrgApi,
          params: {
            orgType: 2,
            parentId: 0
          },
          showSearch: true,
          resultField: 'records',
          labelField: 'orgName',
          valueField: 'id',
          optionFilterProp: 'label',
          placeholder: '请选择',
        };
      },
    },
    {
      field: 'factoryType',
      component: 'ApiSelect',
      label: '工厂类型',
      labelWidth: '80',
      colProps: {
        span: 6,
      },
      componentProps: () => {
        return {
          api: selectDictModeWithListApi,
          params: {
            dictCode: 'ehs_factory_type'
          },
          showSearch: true,
          resultField: 'records',
          labelField: 'label',
          valueField: 'value',
          optionFilterProp: 'label',
          placeholder: '请选择',
        };
      },
    },
    {
      field: 'status',
      component: 'Select',
      label: '状态',
      labelWidth: '100',
      colProps: {
        span: 6,
      },
      componentProps: () => {
        return {
          options: [
            { label: '启用', value: 0 },
            { label: '禁用', value: 1 }
          ]
        };
      },
    },
  ]
}
const formConfig: Partial<FormProps> = {
  labelWidth: 100,
  labelAlign: 'left',
  actionColOptions: { span: 6 },
  baseColProps: { span: 24 },
  wrapperCol: { span: 16 },
  showAdvancedButton: true,
  schemas: formSchemas(),
};

const [registerTable, { reload }] = useTable({
  api: selectPageListApi,
  afterFetch: (response) => {
    response.forEach(item => {
      item.factoryTypeName = item.factoryDictList.map(val => val.label).join(',')
      item.operateUser = item.updateUser.realname
      item.statusName = item.status == '0' ? '启用' : '禁用'
    })
    return response
  },
  columns,
  rowKey: 'id',
  useSearchForm: true,
  formConfig,
  showTableSetting: false,
  showIndexColumn: false,
  striped: false,
  actionColumn: {
    width: 250,
    title: '操作',
    dataIndex: 'action',
  },

})
function createConfirmFun(record: Recordable, operateType: operateType) {
  createConfirm({
    iconType: 'warning',
    title: `${t('enterprise.confirmInfo.defaultTIitle')}${
      // 如果传过来的是true就是删除，如果传过来是false那么判断0还是1 以确定禁用还是启用
      operateType.operateTip
        ? t('sysRole.confirmInfo.delete')
        : Number(record?.status)
          ? t('enterprise.confirmInfo.startUsing')
          : t('enterprise.confirmInfo.disabled')
      }`,
    // content: createVNode('div', {}, [
    //   createVNode('span', { style: 'color: red' }, t('sysRole.confirmInfo.defaultTextRed')),
    //   createVNode('span', { style: 'color: #999999' }, t('sysRole.confirmInfo.defaultTextGrey')),
    // ]),
    onOk: async () => {
      await operateType.operateFun(operateType.operateParams);
      createMessage.success(
        `${operateType.operateTip
          ? t('enterprise.confirmInfo.delete')
          : Number(record?.status)
            ? t('enterprise.confirmInfo.startUsing')
            : t('enterprise.confirmInfo.disabled')
        }${t('enterprise.confirmInfo.success')}！`,
      );
      await operateType.reloadTable();
    },
  });
}
const handleDelete = (record: Recordable) => {
  const deleteParamsObj = {
    operateTip: true,
    operateFun: deleteEnterpriseApi,
    operateParams: { id: record.id },
    reloadTable: reload,
  };
  createConfirmFun(record, deleteParamsObj);
}
const handleEdit = (record: Recordable) => {
  // openModal(true, {
  //     record,
  //     isUpdate: true,
  //     title: '编辑角色',
  //   });
}
//禁用启用
const handleDisable = (record: Recordable) => {
  const disableParamsObj = {
    operateTip: false,
    operateFun: updateStatusEnterpriseApi,
    operateParams: {
      id: record.id,
      status: Number(record?.status) ? 0 : 1,
    },
    reloadTable: reload,
  };
  createConfirmFun(record, disableParamsObj);
}
export function useIndex() {
  return {
    registerTable,
    handleDelete,
    handleEdit,
    handleDisable,
    reload
  }
}