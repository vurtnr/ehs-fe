import CloseAccident from '../component/CloseAccident.vue';
import PreReport from '../component/PreReport.vue';
import { Component, computed, onUnmounted, ref, unref } from 'vue';
import { useModalInner } from '/@/components/Modal';

export function usePreReportModal() {
  // Modal传参类型
  type DangerModalParams = {
    id?: number | string;
    action?: string;
    title: string;
    componentName: string;
    dynamic?: boolean;
    DangerName?: string;
    time?: string;
    type: string;
  };
  // 动态组件数组
  const components: { [key: string]: Component } = {
    CloseAccident,
    PreReport,
  };
  // 申请接受参数的对象
  const params = ref<DangerModalParams>({
    title: '',
    componentName: '',
    type: '',
  });
  // 模态窗口标题
  const modalTitle = computed(() => params.value.title);
  // 初始化模态窗口并赋值参数
  const [registerModalPre, { closeModal }] = useModalInner(async (data: DangerModalParams) => {
    params.value = { ...data };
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
    registerModalPre,
    handleClose,
    params,
  };
}
