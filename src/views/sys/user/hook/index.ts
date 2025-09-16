import { useTable, FormProps } from '/@/components/Table';
import { h, ref } from 'vue';
import { useModal } from '/@/components/Modal';
import { getBasicColumns, t } from '../data';
import UserInfo from '../components/UserInfo.vue';
import BatchAdd from '../components/BatchAdd.vue';
import {
  fetchList,
  removeObj,
  resetPwd,
  forbidObj,
  exportList,
} from '/@/api/modules/system/sysUserApi';
import { fetchList as fetchRoleList } from '/@/api/modules/system/sysRoleApi';
import { useMessage } from '/@/hooks/web/useMessage';
import { downloadByData } from '/@/utils/file/download';
import type { UploadFile } from 'ant-design-vue';
import { useUserStore } from '/@/store/modules/user';
import dayjs from 'dayjs';
import { size } from 'lodash-es';

export const useUserManger = () => {
  const [registerModal, { openModal }] = useModal();
  const { createMessage, createConfirm } = useMessage();
  const userStore = useUserStore();
  const fileList = ref<Array<UploadFile>>([]);
  const loading = ref(false);
  // 查询form初始化
  const formConfig: Partial<FormProps> = {
    labelWidth: 100,
    submitFunc: async () => {
      await getForm().validate();
      reload();
    },
    schemas: [
      {
        field: 'staffNumber',
        component: 'Input',
        label: t('user.seach.employeeAccount'),
        componentProps: {
          style: {
            width: '100%',
          },
        },
        colProps: {
          span: 6,
        },
      },
      {
        field: 'realname',
        component: 'Input',
        label: t('user.seach.employeeName'),
        componentProps: {
          style: {
            width: '100%',
          },
        },
        colProps: {
          span: 6,
        },
      },
      {
        field: 'roleIds',
        component: 'ApiSelect',
        label: t('user.seach.role'),
        componentProps: () => {
          return {
            mode:'multiple',
            api: fetchRoleList,
            apiSearch: {
              show: true,
              searchName: 'roleName',
              emptySearch: true
            },
            params: {
              current: 1,
              size: 1000
            },
            showSearch: true,
            resultField: 'records',
            labelField: 'roleName',
            valueField: 'id',
            optionFilterProp: 'label',
            placeholder: '请选择',
          }
        },
        colProps: {
          span: 6,
        },
      },
    ],
  };

  // 初始化表格
  const [registerTable, { reload, getForm }] = useTable({
    title: t('user.table.userManage'),
    api: fetchList,
    afterFetch: (response) => {
      response.forEach(item => {
        let orgNames = item.userOrgList.map(val => val.orgName)
        let orgIds = item.userOrgList.map(val => val.id + '')
        item.orgNames = orgNames && orgNames.length ? orgNames.join(',') : ''
        item.orgIds = orgIds
      })
    },
    columns: getBasicColumns(),
    useSearchForm: true,
    formConfig: formConfig,
    showTableSetting: false,
    showIndexColumn: false,
    striped: false, //斑马纹
    rowClassName(record: Recordable) {
      return record.status === '1' ? 'table-striped' : 'null';
    },
    actionColumn: {
      width: 315,
      title: t('user.table.action'),
      dataIndex: 'action',
      // slots: { customRender: 'action' },
    },
    rowKey: 'id',
  });

  // 编辑
  function handleEdit(record: Recordable) {
    console.log(record, 888);

    openModal(true, {
      title: t('user.modalForm.editUser'),
      isUpdate: true,
      width: 1200,
      component: UserInfo,
      id: record.id,
    });
  }
  // 禁用
  function handleDisable(record: Recordable) {
    const txt = record.status === '0' ? t('user.confirmInfo.unLogin') : t('user.confirmInfo.Login');
    const tit =
      record.status === '0' ? t('user.confirmInfo.disabled') : t('user.confirmInfo.enable');
    createConfirm({
      iconType: 'warning',
      title: `${t('user.confirmInfo.will')}${tit}`,
      content: () =>
        h('div', [
          h('span', { class: 'text-red-500', innerHTML: `${txt}` }),
          h('span', t('user.confirmInfo.continue')),
        ]),
      onOk: async () => {
        await forbidObj({ id: Number(record.id), status: record.status });
        createMessage.success(t('user.confirmInfo.operateSuccessfully'));
        await reload();
      },
    });
  }
  // 删除
  async function handleDelete(record: Recordable) {
    createConfirm({
      iconType: 'warning',
      title: t('user.confirmInfo.delUser'),
      content: () =>
        h('div', [
          h('span', { class: 'text-red-500', innerHTML: t('user.confirmInfo.unLogin') }),
          h('span', t('user.confirmInfo.continue')),
        ]),
      onOk: async () => {
        await removeObj({ id: Number(record.id) });
        createMessage.success(t('user.confirmInfo.successfullyDelete'));
        await reload();
      },
    });
  }
  // 重置密码
  function handleResetPassword(record: Recordable) {
    createConfirm({
      iconType: 'warning',
      title: t('user.confirmInfo.tip'),
      content: t('user.confirmInfo.confirmReset'),
      onOk: async () => {
        await resetPwd({ id: record.id });
        createMessage.success(t('user.confirmInfo.resetSuccessfully'));
      },
    });
  }
  // 新增
  function handleAdd() {
    openModal(true, {
      title: t('user.modalForm.addUser'),
      isUpdate: false,
      width: 1200,
      component: UserInfo,
    });
  }
  // 批量新增
  function handleBatchAdd() {
    openModal(true, {
      title: t('user.modalForm.batchAddUser'),
      okText: t('user.modalForm.upload'),
      width: 700,
      component: BatchAdd,
    });
  }
  // 导出
  async function handleExport() {
    loading.value = true;
    const params = getForm().getFieldsValue();
    const res = await exportList(params);
    const blob = res.data;
    downloadByData(
      blob,
      `${t('user.table.exportFileName')}${dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')}.xlsx`,
    );
    loading.value = false;
  }

  return {
    registerTable,
    handleEdit,
    handleDisable,
    handleDelete,
    handleResetPassword,
    handleAdd,
    handleBatchAdd,
    handleExport,
    registerModal,
    fileList,
    reload,
    getForm,
    userStore,
    loading,
  };
};
