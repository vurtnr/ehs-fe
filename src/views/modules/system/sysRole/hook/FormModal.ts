// FormModal页面
import { useMessage } from '/@/hooks/web/useMessage';

import { ref, unref, watch, onBeforeMount, computed, Ref, createVNode } from 'vue';
import { useForm } from '/@/components/Form';
import { useModalInner } from '/@/components/Modal';
import { t, dataFormSchema, allocationFormSchema, close } from '../data';
import {
  addObj,
  assignMenu,
  editObj,
  getNextRoleCode,
  selectSysMenuByRoleIdWithOptionTree,
  updateBatchUserRole,
  getDetail,
  selectSysMenuWithTreeVisible,
  selectSysMenuWithTree,
} from '/@/api/modules/system/sysRoleApi';
import { displayOrgTree } from '/@/api/modules/setUp/organization';
import { useTable } from '/@/components/Table';

export function useInnerModel(emit, Loading, Loaded) {
  // 信息通知框
  const { createMessage, createConfirm } = useMessage();
  // 编辑新建的标志
  const isUpdate: Ref<boolean> = ref(false);
  // 主键id
  const rowId: Ref<void> = ref();
  // 父节点值
  const parentIds = ref(new Set());
  // 勾选的值
  const checkedKeys: Ref<never[]> = ref([]);
  const treeCheck: Ref<boolean> = ref(false);
  const halfCheckedKeys = ref([]);
  //数据权限勾选的值
  const checkedKeys2 = ref([]);
  const treeCheck2: Ref<boolean> = ref(false);
  const halfCheckedKeys2 = ref([]);

  const roleCodeValue: Ref<string> = ref('');
  const codeDisabled: Ref<boolean> = ref(true);
  const treeDisabled: Ref<boolean> = ref(false);
  
  // 自定义事件

  // const emit = defineEmits(['success', 'register']);

  // const getTitle = computed(() =>
  //   !unref(isUpdate) ? t('sysRole.modalForm.add') : t('sysRole.modalForm.edit'),
  // );
  const treeData = ref([]);
  const dataTreeData = ref([])
  // 获取树状数据
  onBeforeMount(() => {
    getTreeData();
    getDataTreeData()
  });
  const flagAllocation = ref(false);
  const flagEdit = ref(false);
  const flagDetail = ref(false);
  const detailId = ref<number>();
  const [registerForm, { updateSchema, resetFields, setFieldsValue,getFieldsValue:getFieldsValue2, validate }] = useForm({
    labelWidth: 100,
    schemas: dataFormSchema,
    showActionButtonGroup: false,
    actionColOptions: {
      span: 23,
    },
    baseColProps: { span: 24 },
  });
  const [register, { getFieldsValue, validate: validata_allocation }] = useForm({
    labelWidth: 100,
    schemas: allocationFormSchema,
    showActionButtonGroup: false,
    actionColOptions: {
      span: 23,
    },
    baseColProps: { span: 24 },
  });
  const [registerTable, {}] = useTable({
    // title:'查看详情',
    columns: [
      {
        title: '员工姓名',
        dataIndex: 'realname',
      },
      {
        title: '工号',
        dataIndex: 'staffNumber',
      },
      {
        title: '邮箱',
        dataIndex: 'email',
      },
    ],
    //  查询当前角色的详情接口
    api: getDetail,
    beforeFetch: async (params) => {
      console.log(detailId.value);
      // 此处需调整参数关键字名称
      return { ...params, id: detailId.value };
    },
    fetchSetting: {
      listField: 'records',
    },
    showIndexColumn: false,
    maxHeight: 300,
    // rowKey: 'id',
  });
  // 模态窗口标题
  const params = ref({ title: '' });
  const [registerModal, { setModalProps, closeModal }] = useModalInner((data) => {
    console.log(data,999);
    
    params.value = { ...data };
    if (!!data.isAllocation) {
      flagAllocation.value = true;
      flagEdit.value = false;
      flagDetail.value = false;
      Loaded();
    } else if (!!data.isDetail) {
      flagAllocation.value = false;
      flagEdit.value = false;
      flagDetail.value = true;
      detailId.value = data.record.id;
      Loaded();
    } else {
      createInner(data);
    }
  });
  watch(isUpdate, (newval) => {
    console.log(newval, 1111);
  });
  // 创建
  async function createInner(data) {
    Loading();
    flagAllocation.value = false;
    flagEdit.value = true;
    flagDetail.value = false;
    console.log(data.roleCode);
    await resetFields();
    setModalProps({ confirmLoading: false });
    codeDisabled.value = true;
    if (data?.record) {
      if (data?.record?.roleCode === 'TxRole0003' || data?.record?.roleCode === 'root') {
        treeDisabled.value = true;
        await updateSchema({
          field: 'roleName',
          componentProps: {
            placeholder: t('sysRole.modalForm.roleNameInput'),
            maxlength: 100,
            disabled: true,
          },
        });
      } else {
        treeDisabled.value = false;
        await updateSchema({
          field: 'roleName',
          componentProps: {
            placeholder: t('sysRole.modalForm.roleNameInput'),
            maxlength: 100,
            disabled: false,
          },
        });
      }
      roleCodeValue.value = data?.record?.roleCode;
      data.record.dataScope = Number(data.record.dataScope )
      console.log(data.record,99999);
      
      setFieldsValue(data?.record || {});
      if(data.record.isSystem == 1){
        updateSchema({field:'orgId',ifShow:false})
      }
    } else {
      try {
        roleCodeValue.value = await getNextRoleCode();
        setFieldsValue({ roleCode: roleCodeValue });
      } catch {
        codeDisabled.value = false;
      }
    }
    // roleCode.value = await getNextRoleCode();
    // setFieldsValue({});
    isUpdate.value = !!data?.isUpdate;

    // TODO，待优化
    if (unref(isUpdate)) {
      rowId.value = data.record.id;

      // TODO，待优化
      const roleMenuList = (await selectSysMenuByRoleIdWithOptionTree({
        roleId: rowId.value,
      })) as any;
      // console.log(roleMenuList)
      // 找出菜单的所有父节点ID
      parentIds.value = new Set(
        roleMenuList.filter((item) => item.parentId !== '0').map((item) => item.parentId),
      );
      // 因为antd树插件勾选父节点会导致所有子节点选中,所以过滤所有父节点
      checkedKeys.value = roleMenuList
        .filter((item) => !parentIds.value.has(item.id))
        .map((item) => item.id);
        // console.log(checkedKeys.value,parentIds,990);
        setTimeout(()=>{
          checkedKeys2.value = data.record.visibleOrg.split(',')
        },2000)
      
      // console.log(checkedKeys2.value ,checkedKeys.value,789);
      
      // console.log('parentIds:' + parentIds.value.has('1449211500680892450'))
      // console.log('checkedKeys:' + checkedKeys.value.indexOf('1449211500680892450'))
    }
    Loaded();
  }
  // 提交按钮事件
  async function submitFun() {
    try {
      // 输入框信息
      const values = await validate();
      let fields = getFieldsValue2()
      setModalProps({ confirmLoading: true });
      // 如果没有check过，半选节点是拿不到的，只能通过预先设置的pidSet获取
      const menuIds = unref(treeCheck)
        ? [...checkedKeys.value, ...halfCheckedKeys.value]
        : [...checkedKeys.value, ...Array.from(parentIds.value)];
        console.log(menuIds,values,fields);
        //自定义权限树id
      const qxIds =  [...checkedKeys2.value];
      let data = {dataScope:'',visibleOrg:''}
      //数据权限类型  所有组织、所在组织及下级组织。。。
      data.dataScope = fields.dataScope || ''
      data.visibleOrg = qxIds.join(',')
      if (!unref(isUpdate)) {
        await addObj({ ...values,...data, menuIds });
      } else {
        await editObj({ ...values,...data, id: rowId.value });
        await handleSubmitMenuFun();
      }
      resetSelectData();
      // 添加或编辑成功
      !unref(isUpdate)
        ? createMessage.success(t('sysRole.modalForm.addSuccess'))
        : createMessage.success(t('sysRole.modalForm.editSuccess'));
      closeModal();
      // 通过自定义事件去传值
      emit('success', {
        isUpdate: unref(isUpdate),
        values: { ...values, id: rowId.value, menuIds },
      });
    } finally {
      setModalProps({ confirmLoading: false });
    }
  }
  async function handleSubmitMenuFun() {
    // 如果没有check过，半选节点是拿不到的，只能通过预先设置的pidSet获取
    const menuIds = unref(treeCheck)
      ? [...checkedKeys.value, ...halfCheckedKeys.value]
      : [...checkedKeys.value, ...Array.from(parentIds.value)];
    await assignMenu({
      menuIds: menuIds,
      roleId: rowId.value,
    });
  }
  // 提交按钮事件
  async function handleSubmit() {
    console.log(!!flagEdit.value);
    console.log(!!flagAllocation.value);
    console.log(!!flagDetail.value);
    if (!!flagEdit.value) {
      if (checkedKeys.value.length) {
        submitFun();
      } else {
        createConfirm({
          iconType: 'warning',
          title: t('sysRole.confirmInfo.menuTitle'),
          content: createVNode('div', {}, [
            createVNode(
              'span',
              { style: 'color: red' },
              `${t('sysRole.confirmInfo.menuContent')}，`,
            ),
            createVNode(
              'span',
              { style: 'color: #999999' },
              t('sysRole.confirmInfo.defaultTextGrey'),
            ),
          ]),
          onOk: () => submitFun(),
        });
      }
    } else if (!!flagAllocation.value) {
      await validata_allocation();
      const res = getFieldsValue();
      // 过滤无用信息（部门和名字）
      const array = res.staffNumbers.map((item: string) => {
        return item.split('-')[0];
      });
      const params = { ...res, staffNumbers: array };
      await updateBatchUserRole(params);
      close();
      closeModal();
    } else {
      closeModal();
    }
  }
  // 树节点选中事件
  function handleCheck(keys, e) {
    if (!unref(treeCheck)) {
      treeCheck.value = true;
    }
    // console.log(keys,e);
    
    checkedKeys.value = keys;
    halfCheckedKeys.value = e.halfCheckedKeys;
  }
  //数据权限树
  function handleCheck2(keys,e){
    if (!unref(treeCheck2)) {
      treeCheck2.value = true;
    }
    console.log(keys,e,treeCheck2.value);
    
    checkedKeys2.value = keys;
    halfCheckedKeys2.value = e.halfCheckedKeys;
  }
  const handleCancel = () => {
    resetSelectData();
    if (!!flagAllocation.value) {
      close();
    }
    closeModal();
  };

  //新增编辑成功之后重置选中内容不然再次新增会有问题
  function resetSelectData() {
    checkedKeys.value = [];
    halfCheckedKeys.value = [];
    parentIds.value = new Set();


  }
  // 查询树数据
  async function getTreeData() {
    treeData.value = await selectSysMenuWithTreeVisible();
    // treeData.value = await selectSysMenuWithTree();
  }
  //查询数据权限数
  async function getDataTreeData() {
    dataTreeData.value = await displayOrgTree()
    // console.log(dataTreeData.value,909);
    
  }
  return {
    params,
    handleSubmit,
    handleCheck,
    handleCheck2,
    registerForm,
    registerModal,
    checkedKeys,
    treeData,
    dataTreeData,
    roleCodeValue,
    codeDisabled,
    register,
    flagAllocation,
    flagEdit,
    flagDetail,
    registerTable,
    treeDisabled,
    handleCancel,
    halfCheckedKeys2,
    treeCheck2,
    checkedKeys2
  };
}
