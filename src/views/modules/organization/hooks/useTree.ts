import { reactive, ref } from 'vue';
import { useSelectStore } from '../store';
import { useMessage } from '/@/hooks/web/useMessage';
import { addOrgNode, removeOrgNode, updateOrgNode, changeOrgNodeStatusApi } from '/@/api/modules/setUp/organization';

export function useTree(emit: any) {
  const selectStore = useSelectStore();
  const { createMessage, createConfirm } = useMessage();
  const editFlag = ref(false);
  selectStore.getTree();
  // const treeData = selectStore.treeData;
  // onMounted(async () => {
  //   // await getTree();
  // });
  const editing = reactive({});
  const hovering = reactive({});
  const editingTitle = reactive({});
  const expandedKeys = ref<any>([]);

  const selectKey = (_, e) => {
    if (!!e.selectedNodes?.[0]?.id) {
      if (isNaN(Number(e.selectedNodes[0].id))) {
        return;
      }
      console.log(e);
      
      selectStore.changeSelect(e.selectedNodes[0]);
    }
  };
  //添加组织
  const addOrigintionModal = () => {
    emit('openOrginationModal', true)
  }
  //分配人员
  const openAssignModal = () => {
    emit('openAssignModal', true)
  }
  // 展开事件
  const expandFun = (keys) => {
    console.log(keys,99);
    
    // const arr: any = [];
    // expandedKeys.value.push(keys);
  };
  // 鼠标移入treex显示图标
  const moveover = (key) => {
    hovering[key] = true;
  };
  const moveout = (key) => {
    hovering[key] = false;
  };

  const startEdit = (key) => {
    if (editFlag.value) {
      createMessage.warning('正有编辑项，正在编辑');
      return;
    }
    editing[key] = true;
    findfun(key, selectStore.treeData, 'edit');
  };
  // 输入框确认
  const onBlur = (key) => {
    findfun(key, selectStore.treeData, 'blur');
  };
  interface parentType {
    key: string;
    title: string;
    children?: Array<parentType>;
  }
  const addNode = (parentKey, orgType) => {
    // console.log(parentKey, orgType,789);

    if (editFlag.value) {
      createMessage.warning('正有编辑项，正在编辑');
      return;
    }
    expandFun(parentKey);
    // 新建弹窗
    emit('openModal', true, { key: parentKey, parentType: orgType });
    // findfun(parentKey, selectStore.treeData, 'add');
  };
  //修改状态
  const changeOrgNodeStatus = (orgId, status) => {
    createConfirm({
      iconType: 'warning',
      title: '是否确认修改状态？',
      onOk: async () => {
        await changeOrgNodeStatusApi({
          orgId,
          status: 1 - status
        })
        await selectStore.getTree();
        //停用组织  自动折叠
        let expandedKeysList = [...expandedKeys.value]
        let index = expandedKeysList.findIndex(item=>item == orgId);
        (index > -1 && status === 0) && expandedKeysList.splice(index,1)
        expandedKeys.value = expandedKeysList
        
        createMessage.success('修改状态成功！')
      },
    });

  }
  const cancel = (key) => {
    editing[key] = false;
    editFlag.value = false;
  };
  /**
   * key: string 每一项的唯一值
   * list： 数组
   * options: string 操作
   */
  const findfun = async (key, list, options) => {
    // for循坏查找数据每一项
    for (let i = 0; i < list.length; i++) {
      const node = list[i];
      // console.log(node);
      // 如果找到对应的key，就看他的options操作
      if (node.id === key) {
        if (options === 'add') {
          const newKey = `${key}-${node?.children?.length || 0}`;
          // 如果没有children就新建一个children
          if (!node?.children?.length) {
            (node as parentType).children = [];
          }
          // 添加
          node?.children?.push({
            id: newKey,
            nodeId: node.id,
            name: ``,
            add: true,
            parentId: node.parentId,
            orgType: Number(node.orgType) + '',
          });
          // 调用编辑方法 显示input框
          startEdit(newKey);
        } else if (options === 'del') {
          // list.splice(i, 1);
          if (!node.add) {
            const res = await removeOrgNode({ id: node.id });
            console.log(res);
            if (res.code !== 200) {
              createMessage.error(res.msg || '接口报错');
            } else {
              await selectStore.getTree();
            }
          }
        } else if (options === 'edit') {
          editFlag.value = true;
          editingTitle[key] = node.name;
        } else if (options === 'blur') {
          if (editingTitle[key].length > 10) {
            createMessage.warning('最多输入10个字符');
            return;
          }
          // 如果node.add有值新增。没有为编辑
          if (node.add) {
            const paramsObj = {
              nodeId: node.nodeId,
              parentId: node.parentId,
              orgName: node.name,
              orgType: node.orgType,
            };
            await addOrgNode(paramsObj);
            await selectStore.getTree();
          } else {
            const paramsObj = {
              id: node.id,
              parentId: node.parentId,
              orgName: editingTitle[key],
              orgType: node.orgType,
            };
            const res = await updateOrgNode(paramsObj);
            if (res !== '该名称已存在！' && res !== '编辑节点失败！') {
              node.name = editingTitle[key];
            } else {
              createMessage.error(res);
            }
            await selectStore.getTree();
          }
          editing[key] = false;
          editFlag.value = false;
        }
        break;
      } else {
        // 没找到对应的key 拿children去递归
        if (node.children) {
          await findfun(key, node.children, options);
        }
      }
    }
  };
  //@ts-ignore
  const deleteVisible = ref(false);
  const delectItemId = ref();
  const showModal = (_id) => {
    deleteVisible.value = true;
    delectItemId.value = _id;
  };
  const onDrop = ({ }) => { };
  const deleteNode = async () => {
    if (editFlag.value) {
      createMessage.warning('正有编辑项，正在编辑');
      return;
    }
    try {
      const res = await findfun(delectItemId.value, selectStore.treeData, 'del');
      console.log(res);
      deleteVisible.value = false;
    } catch (e) {
      console.log(e);
    }
  };
  return {
    selectKey,
    moveover,
    moveout,
    onBlur,
    addNode,
    cancel,
    findfun,
    onDrop,
    deleteNode,
    showModal,
    deleteVisible,
    editing,
    expandFun,
    hovering,
    startEdit,
    editingTitle,
    expandedKeys,
    selectStore,
    addOrigintionModal,
    openAssignModal,
    changeOrgNodeStatus
  };
}
