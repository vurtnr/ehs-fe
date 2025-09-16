import ApproveForm from '../component/ApproveForm.vue';
import UploadFile from '../component/UploadFile.vue';
import ReportLostWorkingHours from '../component/ReportLostWorkingHours.vue';
import Countersign from '../component/Countersign.vue';
import { Component, onUnmounted, ref, unref } from 'vue';
import { useModalInner } from '/@/components/Modal';

export function useAccidentReportModal() {
  // Modal传参类型
  type ModalParams = {
    id?: number | string;
    action?: string;
    btnText: string;
    btnText2: string;
    btnType: string;
    componentName: string;
    dynamic?: boolean;
    time?: string;
  };
  // 动态组件数组
  const components: { [key: string]: Component } = {
    ApproveForm,
    UploadFile,
    ReportLostWorkingHours,
    Countersign,
  };
  // 申请接受参数的对象
  const params = ref<ModalParams>({ btnText: '', btnType: '', btnText2: '', componentName: '' });
  // 模态窗口标题

  const modalTitle = ref();
  // 初始化模态窗口并赋值参数
  const [registerModal, { closeModal }] = useModalInner(async (data: ModalParams) => {
    params.value = { ...data };
    console.log('data', data);
    if (data.btnType === 'countersign' || data.btnType === 'ReportLostWorkingHours') {
      modalTitle.value = data.btnText2;
    } else {
      modalTitle.value = data.btnText;
    }
  });
  // timeout参数用来控制关闭模态窗口的时间
  const timer = ref<TimeoutHandle | Nullable<TimeoutHandle>>();
  // 关闭模态窗口
  function handleClose() {
    timer.value = setTimeout(() => closeModal(), 100);
  }
  // 组件卸载时，清楚timeout的值
  onUnmounted(() => {
    if (unref(timer.value)) {
      timer.value = null;
    }
  });

  return {
    components,
    modalTitle,
    registerModal,
    handleClose,
    params,
  };
}
