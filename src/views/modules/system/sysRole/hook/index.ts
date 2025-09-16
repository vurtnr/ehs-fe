import { useMessage } from '/@/hooks/web/useMessage';
import { onBeforeMount, ref, createVNode, Ref } from 'vue';
import { useTable } from '/@/components/Table';
import { useModal } from '/@/components/Modal';
import { t, useTableObj } from '../data';
import { removeObj, forbidObj } from '/@/api/modules/system/sysRoleApi';
import { selectDictModelWithList } from '/@/api/common';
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
export function useRoleTable() {
  const { createMessage, createConfirm } = useMessage();
  function createConfirmFun(record: Recordable, operateType: operateType) {
    createConfirm({
      iconType: 'warning',
      title: `${t('sysRole.confirmInfo.defaultTIitle')}${
        // 如果传过来的是true就是删除，如果传过来是false那么判断0还是1 以确定禁用还是启用
        operateType.operateTip
          ? t('sysRole.confirmInfo.delete')
          : Number(record?.status)
          ? t('sysRole.confirmInfo.startUsing')
          : t('sysRole.confirmInfo.disabled')
      }`,
      content: createVNode('div', {}, [
        createVNode('span', { style: 'color: red' }, t('sysRole.confirmInfo.defaultTextRed')),
        createVNode('span', { style: 'color: #999999' }, t('sysRole.confirmInfo.defaultTextGrey')),
      ]),
      onOk: async () => {
        await operateType.operateFun(operateType.operateParams);
        createMessage.success(
          `${
            operateType.operateTip
              ? t('sysRole.confirmInfo.delete')
              : Number(record?.status)
              ? t('sysRole.confirmInfo.startUsing')
              : t('sysRole.confirmInfo.disabled')
          }${t('sysRole.confirmInfo.success')}！`,
        );
        await operateType.reloadTable();
      },
    });
  }
  const sysStatusOptions: Ref<never[]> = ref([]);
  const sysDataScopeOptions: Ref<never[]> = ref([]);
  onBeforeMount(async () => {
    // 查询数据字典 - 禁用
    sysStatusOptions.value = await selectDictModelWithList({
      dictCode: 'ehs_status',
    });
    // console.log(sysStatusOptions.value,9898);
    
    // 查询数据字典 - 权限
    sysDataScopeOptions.value = await selectDictModelWithList({
      dictCode: 'ehs_data_scope',
    });
  });
  // modal实例
  const [registerModal, { openModal }] = useModal();
  const [registerManageAccountModal, { openModal:openManegeModal }] = useModal();
  // table实例
  const [registerTable, { reload }] = useTable(useTableObj);
  // 新增按钮事件
  function handleCreate() {
    openModal(true, {
      isUpdate: false,
      title: '新增角色',
    });
  }
  // 管理账号
  function handleCreatManageAccount(record: Recordable,type:string){
    console.log('record',record)
    openManegeModal(true, {
      record:type ?record : {},
      isUpdate: true,
      title: type ?'管理账号(编辑)' : '管理账号(新增)',
    });
  }
  // 分配按钮事件
  function handleAllocation() {
    openModal(true, {
      isAllocation: true,
      title: '分配角色',
    });
  }
  // 查看详情按钮
  function handleDetail(record: Recordable) {
    openModal(true, {
      record,
      isDetail: true,
      title: '查看详情',
    });
  }
  // 编辑按钮事件
  function handleEdit(record: Recordable) {
    openModal(true, {
      record,
      isUpdate: true,
      title: '编辑角色',
    });
  }
  // 删除按钮事件
  function handleDelete(record: Recordable) {
    const deleteParamsObj = {
      operateTip: true,
      operateFun: removeObj,
      operateParams: { id: record.id },
      reloadTable: reload,
    };
    createConfirmFun(record, deleteParamsObj);
  }
  // 禁用按钮事件
  function handleDisable(record: Recordable) {
    const disableParamsObj = {
      operateTip: false,
      operateFun: forbidObj,
      operateParams: {
        id: record.id,
        status: Number(record?.status) ? '0' : '1',
      },
      reloadTable: reload,
    };
    createConfirmFun(record, disableParamsObj);
  }
  // 弹窗回调事件
  async function handleSuccess({ isUpdate, values }) {
    console.log(isUpdate);
    console.log(values);
    await reload();
  }
  return {
    registerModal,
    registerTable,
    handleCreate,
    handleCreatManageAccount,
    handleAllocation,
    handleEdit,
    handleDelete,
    handleDisable,
    handleSuccess,
    sysDataScopeOptions,
    sysStatusOptions,
    handleDetail,
    registerManageAccountModal
  };
}
