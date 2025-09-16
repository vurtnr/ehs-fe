import CompleteForm from '../component/CompleteForm.vue';
import CheckForm from '../component/CheckForm.vue';
import { Component, computed, onUnmounted, ref, unref } from 'vue';
import { useModalInner } from '/@/components/Modal';

export function useRectificationModal() {
  // Modal传参类型
  type DangerModalParams = {
    id?: number | string;
    action?: string;
    btnText: string;
    componentName: string;
    dynamic?: boolean;
    DangerName?: string;
    time?: string;
  };
  // 动态组件数组
  const components: { [key: string]: Component } = {
    CompleteForm,
    CheckForm,
  };
  // 申请接受参数的对象
  const params = ref<DangerModalParams>({ btnText: '', componentName: '' });
  // 模态窗口标题
  const modalTitle = computed(() => params.value.btnText);
  // 初始化模态窗口并赋值参数
  const [registerModal, { closeModal }] = useModalInner(async (data: DangerModalParams) => {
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
    registerModal,
    handleClose,
    params,
  };
}
