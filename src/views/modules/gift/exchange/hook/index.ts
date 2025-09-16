import { useTable } from '/@/components/Table';
import { searchFormSchema, columns, t } from '../data';
import { ref, unref, nextTick } from 'vue';
import { useMessage } from '/@/hooks/web/useMessage';
import { useModal } from '/@/components/Modal';
import { downloadByData } from '/@/utils/file/download';
import { formatToDate } from '/@/utils/dateUtil';

// 日期中文配置
import dayjs from 'dayjs';
import 'dayjs/locale/zh-cn';
dayjs.locale('zh-cn');

import {
  selectGiftConvertibleWithPage,
  exportGiftConvertible,
  confirmGiftConvertible,
  selectGiftConvertibleOne,
  GiftConvertibleOneData,
} from '../services/index';

export const useGiftExchange = (closeModal?,emit?) => {
  const giftData = ref<GiftConvertibleOneData>();
  const [registerModal, { openModal, setModalProps }] = useModal();
  const current = ref<number>(1);
  const totalNums = ref<number>(0);
  const redeemCode = ref<string>(''); //兑换码
  const { createMessage } = useMessage();
  const loading = ref<boolean>(false);
  const okLoading = ref<boolean>(false);
  // 初始化表格
  const [registerTable, { getForm, reload }] = useTable({
    api: selectGiftConvertibleWithPage,
    columns: columns,
    useSearchForm: true,
    ellipsis: true,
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
  });
  // 操作说明
  const handleHelp = () => {
    setModalProps({
      title: t('giftExchange.search.help'),
      showCancelBtn: false,
      showOkBtn: false
    })
    openModal(true, {
      isHelp: true,
      isGift: false
    })
  }
  // 导出
  const handleExport = async () => {
    try {
      loading.value = true;
      const blob = await exportGiftConvertible(getForm().getFieldsValue());
      createMessage.success('导出成功!');
      // const blob = res.data;
      downloadByData(blob, '积分兑换列表' + formatToDate(dayjs(new Date())) + '.xlsx');
      loading.value = false;
    } catch {
      loading.value = false;
    }
  };

  // 兑换礼品弹框
  const exchangeGift = async () => {
    if (unref(redeemCode) === '') {
      return;
    }
    giftData.value = await selectGiftConvertibleOne(unref(redeemCode));
    setModalProps({
      title: t('giftExchange.modal.title'),
      showCancelBtn: true,
      showOkBtn: true
    })
    openModal(true, {
      isHelp: false,
      isGift: true
    });
  };
  const confirmExchange = async (id) => {
    okLoading.value = true
    await confirmGiftConvertible({ id: id });
    okLoading.value = false
    createMessage.success('操作成功');
    setTimeout(() => {
      cancel();
    }, 200);
  };

  const cancel = (): void => {
    emit('reload')
    closeModal();
  };
  const onChange = async () => { };
  const getColor = (state: number) => {
    if (state === 1) {
      return 'success'
    } else {
      return 'error'
    }
  }
  return {
    loading,
    current,
    totalNums,
    redeemCode,
    giftData,
    registerTable,
    handleExport,
    exchangeGift,
    registerModal,
    confirmExchange,
    onChange,
    cancel,
    t,
    reload,
    closeModal,
    handleHelp,
    getColor,
    okLoading
  };
};
