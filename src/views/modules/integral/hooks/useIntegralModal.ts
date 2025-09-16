import IntegralForm from '../component/integralForm.vue';
import IntegralTable from '../component/integralTable.vue';
import Summer from '../component/summer.vue';
import { Component, computed, onUnmounted, ref, unref } from 'vue';
import { useModalInner } from '/@/components/Modal';

export function useIntegralModal() {
  // Modal传参类型
  type DangerModalParams = {
    id?: number | string;
    action?: string;
    modalTitle: string;
    componentName: string;
    dynamic?: boolean;
    DangerName?: string;
  };
  const showTag = ref(true);
  // 动态组件数组
  const components: { [key: string]: Component } = {
    IntegralForm,IntegralTable,Summer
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
    showTag.value = true;
    console.log(data);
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
