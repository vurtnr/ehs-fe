import DangerForm from '../component/dangerForm.vue';
import { Component, computed, onUnmounted, ref, unref } from 'vue';
import { useModalInner } from '/@/components/Modal';

export function useDangerModal() {
  // Modal传参类型
  type DangerModalParams = {
    id?: number | string;
    action?: string;
    modalTitle: string;
    componentName: string;
    dynamic?: boolean;
    DangerName?: string;
    time?: string;
    res?: Record<string, any>;
  };
  const showTag = ref(true);
  // 动态组件数组
  const components: { [key: string]: Component } = {
    DangerForm,
  };
  // 申请接受参数的对象
  const params = ref<DangerModalParams>({ modalTitle: '', componentName: '' });
  // let width = '1600px';
  // 模态窗口标题
  const modalTitle = computed(() =>
    params.value.dynamic
      ? params.value.DangerName + '-' + params.value.modalTitle
      : params.value.modalTitle,
  );
  // 初始化模态窗口并赋值参数
  const [registerModal, { closeModal }] = useModalInner(async (data: DangerModalParams) => {
    params.value = { ...data };
    console.log(data,9);
    
    showTag.value = true;
    if (data.res) {
      console.log(data.res,'编辑数据回显');
    }
  });
  // timeout参数用来控制关闭模态窗口的时间
  const timer = ref<TimeoutHandle | Nullable<TimeoutHandle>>();
  // 关闭模态窗口
  function handleClose() {
    showTag.value = false;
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
    showTag,
    params,
  };
}
