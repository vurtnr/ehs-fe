import { useTable } from '/@/components/Table';
import { searchFormSchema, columns, t } from '../data';
import { useModal } from '/@/components/Modal';
import { selectGiftWithPage, deleteGift, soldOutGift } from '../services/index';
import { nextTick, ref } from 'vue';
import { useMessage } from '/@/hooks/web/useMessage';

// 日期中文配置
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
dayjs.locale('zh-cn');

export const useGiftManger = () => {
  const childRef = ref();
  const { createMessage } = useMessage();
  const [registerModal, { openModal, closeModal }] = useModal();
  // 初始化表格
  const [registerTable, { reload }] = useTable({
    api: selectGiftWithPage,
    columns: columns,
    useSearchForm: true,
    formConfig: {
      labelWidth: 90,
      baseColProps: { sm: 24, lg: 8 },
      schemas: searchFormSchema,
      autoSubmitOnEnter: true,
      resetButtonOptions: {
        preIcon: 'ant-design:delete-outlined',
      },
      submitButtonOptions: {
        preIcon: 'ant-design:search-outlined',
      },
      // 将表单内时间区域的值映射成 2 个字段
      fieldMapToTime: [['conversionDate', ['startTime', 'endTime'], 'YYYY-MM-DD']],
    },
    showTableSetting: false,
    showIndexColumn: false,
    striped: true, //斑马纹
    actionColumn: {
      width: 315,
      title: t('giftManage.table.action'),
      dataIndex: 'action',
      fixed: 'right',
    },
  });

  // 上架新品
  const handleNEW = (): void => {
    openModal(true, {
      title: '上架新品',
      isUpdate: false,
    });
    childRef.value.resetFieldFrom(true);
  };

  //   查看
  const handleCheck = async (params) => {
    openModal(true, {
      title: '礼品详情',
      isUpdate: true,
    });
    childRef.value.resetFieldFrom(false);
    childRef.value.getGiftOneData(params.id, true);
  };
  //   编辑
  const handleEdit = async (params) => {
    openModal(true, {
      title: '礼品编辑',
      isUpdate: false,
    });
    await childRef.value.resetFieldFrom(false);
    await childRef.value.getGiftOneData(params.id, false);
  };
  //   上/下-架
  const handLesoldOut = async (params) => {
    await soldOutGift({ id: params.id, infoState: params.state });
    createMessage.success('操作成功');
    reloads();
  };
  //   删除
  const handleDelete = async (params) => {
    await deleteGift({ id: params.id });
    createMessage.success('操作成功');
    reloads();
  };
  const reloads = async () => {
    await nextTick(() => {
      setTimeout(() => {
        reload();
      }, 200);
    });
  };
  const getColor = (state:number)=>{
    if(state===0){
      return 'success'
    }else{
      return 'error'
    }
  }
  //表格初始化
  const allPublishData = async () => {
    reloads();
  };

  return {
    childRef,
    registerTable,
    handleNEW,
    handleCheck,
    handleEdit,
    handLesoldOut,
    handleDelete,
    registerModal,
    closeModal,
    allPublishData,
    t,
    getColor
  };
};
