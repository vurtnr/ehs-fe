import { useTable } from '/@/components/Table';
import { columns, searchFormSchema } from '../data';
import { ref, nextTick, createVNode } from 'vue';
import { useModal } from '/@/components/Modal';
import { useMessage } from '/@/hooks/web/useMessage';
import { router } from '/@/router';
import { useGlobSetting } from '/@/hooks/setting';
import { ExclamationCircleOutlined } from '@ant-design/icons-vue';

// 日期中文配置
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
dayjs.locale('zh-cn');

import {
  publishInfo,
  InfoPagingData,
  infoPaging,
  batchRepealInfo,
  batchPublishInfo,
  AllPublishData,
  removeByIds,
} from '../service';
import { Modal } from 'ant-design-vue';

export const useInformation = () => {
  const { globalLocation } = useGlobSetting();
  const { createMessage } = useMessage();
  // 表格选择数据id使用
  const checkedKeys = ref<Array<string | number>>([]);
  const selectedRow = ref<Array<InfoPagingData>>([]);
  const params = ref<Array<AllPublishData>>([]);
  const [registerModal, { openModal, closeModal }] = useModal();
  const childRef = ref();
 
  // 初始化表格
  const [registerTable, { reload }] = useTable({
    api: infoPaging,
    columns: columns,
    useSearchForm: true,
    bordered: true,
    formConfig: {
      labelWidth: 90,
      baseColProps: { sm: 24, lg: 6 },
      schemas: searchFormSchema,
      autoSubmitOnEnter: true,
      resetButtonOptions: {
        preIcon: 'ant-design:delete-outlined',
      },
      submitButtonOptions: {
        preIcon: 'ant-design:search-outlined',
      },
      // 将表单内时间区域的值映射成 2 个字段
      fieldMapToTime: [['conversionDate', ['startTime', 'endTime'], 'YYYY-MM-DD'], ['createTime', ['startDate', 'endDate'], 'YYYY-MM-DD']],
    },
    showTableSetting: false,
    showIndexColumn: false,
    clickToRowSelect: false,
    striped: true, //斑马纹
    actionColumn: {
      width: 300,
      title: '操作',
      dataIndex: 'action',
    },
  });
  //  单选-发布/取消发布
  const publish = async (params) => {
    await publishInfo({ id: params.id, infoState: params.infoState });
    createMessage.success('操作成功！');
    await allPublishData();
  };
  // 单选-删除
  const Delete = async (params) => {
    // await publishInfo({ id: params.id, infoState: params.infoState });
    if (params.infoState == 1) {
      createMessage.error('该资讯未下架，请先下架资讯后再删除!');
      return;
    }
    // console.log(params.id, params.infoState)
    Modal.confirm({
      title: '是否确定删除该资讯，删除后资讯⽆法恢复，请谨慎删除。',
      icon: createVNode(ExclamationCircleOutlined),
      okType: 'danger',
      okText: '删除',
      cancelText: '取消',
      content: '',
      async onOk() {
        await removeByIds(String(params.id))
        createMessage.success('资讯记录删除成功！');
        await allPublishData();
      },
      onCancel() { },
    })

    // await allPublishData();
  }
  // 表格checkbox选择数据事件
  const onSelectChange = (selectedRowKeys: (string | number)[], selectedRows: []) => {
    checkedKeys.value = selectedRowKeys;
    selectedRow.value = selectedRows;
  };
  //   多选-取消发布
  const cancelAllPublish = async () => {
    const bool = chooseRows();
    if (bool) {
      return;
    }
    params.value = [];
    for (let i = 0; i < selectedRow.value.length; i++) {
      if (selectedRow.value[i].infoState == 1) {
        params.value.push({
          id: selectedRow.value[i].id as number,
          infoState: selectedRow.value[i].infoState as number,
        });
      }
    }
    await batchRepealInfo(params.value);
    createMessage.success('操作成功！');
    await allPublishData();
  };
  const chooseRows = () => {
    if (selectedRow.value.length < 1) {
      createMessage.warning('请选择需要操作的资讯！');
      return true;
    }
  };
  // 多选-删除
  const handleDelete = async () => {
    const bool = chooseRows();
    if (bool) {
      return;
    }
    const ids = ref('')
    selectedRow.value.map((item) => {
      if (item.infoState != 1) {
        if (ids.value == '') {
          ids.value += String(item.id)
        } else {
          ids.value = ids.value + ',' + String(item.id)
        }
      }
    })
    Modal.confirm({
      title: '是否确定删除所选资讯，删除后资讯⽆法恢复，请谨慎删除',
      icon: createVNode(ExclamationCircleOutlined),
      content: `已选择：${selectedRow.value.length} 条记录,
      其中 ${ids.value == '' ? ids.value.split(',').length - 1 : ids.value.split(',').length} 条已经下架可以删除， 
      ${selectedRow.value.length - (ids.value == '' ? ids.value.split(',').length - 1 : ids.value.split(',').length)} 条因未下架不可删除`,
      async onOk() {
        if (ids.value.split(',').length != 0 && ids.value != '') {
          await removeByIds(ids.value)
          createMessage.success('资讯记录删除成功！');
          await allPublishData();
        } else {
          createMessage.error('无可删除记录！');
          // await allPublishData();
        }
      },
      onCancel() { },
    })
    // console.log(params.value)
    // await allPublishData();
  }
  //多选-发布
  const allPublish = async () => {
    const bool = chooseRows();
    if (bool) {
      return;
    }
    params.value = [];
    for (let i = 0; i < selectedRow.value.length; i++) {
      if (selectedRow.value[i].infoState != 1) {
        params.value.push({
          id: selectedRow.value[i].id as number,
          infoState: selectedRow.value[i].infoState as number,
        });
      }
    }
    await batchPublishInfo(params.value);
    await allPublishData();
  };
  //表格初始化
  const allPublishData = async () => {
    await nextTick(() => {
      setTimeout(() => {
        reload();
        checkedKeys.value = [];
        selectedRow.value = [];
      }, 200);
    });
  };
  // 新建
  const handleNEW = () => {
    openModal(true, {
      title: '新建资讯',
      isUpdate: false,
    });
    childRef.value.resetFieldFrom(true);
  };

  //   编辑
  const handleEdit = async (params) => {
    openModal(true, {
      title: '编辑资讯',
      isUpdate: true,
    });
    childRef.value.resetFieldFrom(false);
    childRef.value.getSelectInfoOneData(params.id);
  };
  //   获取链接
  const getLinks = (params) => {
    const texts = globalLocation + '/consultDetail/' + params.id;
    let textArea = document.createElement('textarea');
    textArea.innerText = texts;
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    createMessage.success('复制成功');
    router.push('/system/sysClient');
    return new Promise((res, rej) => {
      // 执行复制命令并移除文本框
      document.execCommand('copy') ? res(texts) : rej();
      textArea.remove();
    });
  };

  return {
    checkedKeys,
    childRef,
    registerTable,
    publish,
    cancelAllPublish,
    allPublish,
    handleNEW,
    handleEdit,
    getLinks,
    onSelectChange,
    registerModal,
    closeModal,
    allPublishData,
    handleDelete,
    Delete,
  };
};
