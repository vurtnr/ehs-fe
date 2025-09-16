<template>
  <BasicModal
    v-bind="$attrs"
    :destroy-on-close="true"
    @register="registerModal"
    title="信息确认"
    width="40rem"
    ok-text="确认提交"
    cancel-text="取消"
    :closable="true"
    :keyboard="false"
    :canFullscreen="false"
    :maskClosable="false"
    @ok="handleSubmitReport"
    @cancel="handleCancelSubmitReport"
  >
    <div class="w-full px-10 py-5">
      <p class="text-red-600">
        <InfoCircleOutlined /> 事故/事件报告提交后无法撤回，请检查报告信息后确认后提交</p
      >
      <Row class="font-semibold text-md">
        <Col :span="8"> 事故/事件名称 </Col>
        <Col :span="16">{{ accName }}</Col>
      </Row>
      <Row class="font-semibold text-md">
        <Col :span="8"> 事故/事件分类 </Col>
        <Col :span="16">{{ accType }}</Col>
      </Row>
      <Row class="font-semibold text-md mb-3">
        <Col :span="8"> 事故/事件描述 </Col>
        <Col :span="16">{{ accDesc }}</Col>
      </Row>
      <BasicForm @register="registerForm" :preserve="false" v-if="isShow">
        <template #example>
          <a-popover
            style="width: 500px"
            title="审批流程说明"
            trigger="hover"
            :visible="hovered"
            @visibleChange="handleHoverChange"
          >
            <template #content>
              <div
                ><p> 1、系统默认有两级审批，1级审批通过后，审批流程自动流转到2级审批 </p>
                <p> 2、2级审批支持加签，如果存在加签，则加签审批人审批通过后，流转到2级审批 </p>
                <p>
                  3、任意节点审批不通过，都直接打回给报告提交人，报告提交人编辑后再次提交，审批流程直送给审批不通过的节点，直到2级审批人审批通过，整个审批流程结束。
                </p>
              </div>
            </template>
            <a-popover
              title="审批流程图"
              trigger="click"
              :visible="clicked"
              @visibleChange="handleClickChange"
            >
              <template #content>
                <div>
                  <div
                    ><p> 1、系统默认有两级审批，1级审批通过后，审批流程自动流转到2级审批 </p>
                    <p> 2、2级审批支持加签，如果存在加签，则加签审批人审批通过后，流转到2级审批 </p>
                    <p>
                      3、任意节点审批不通过，都直接打回给报告提交人，报告提交人编辑后再次提交，审批流程直送给审批不通过的节点，直到2级审批人审批通过，整个审批流程结束。
                    </p>
                  </div>
                  <a @click="hide">关闭</a>
                </div>
              </template>
              <a-button type="link">查看审批说明</a-button>
            </a-popover>
          </a-popover>
        </template>
      </BasicForm>
    </div>
  </BasicModal>
</template>
<script lang="ts" setup>
  import { computed, ref, nextTick, onUnmounted } from 'vue';
  import { BasicModal, useModalInner } from '/@/components/Modal';
  import { InfoCircleOutlined } from '@ant-design/icons-vue';
  import { getEhsEmpData } from '/@/api/modules/setUp/organization';
  import { Row, Col } from 'ant-design-vue';
  import { useForm, FormSchema, BasicForm } from '/@/components/Form';
  import { useReportStore } from '../store/report';
  import { ReportType } from '../enums';
  // import { useMessage } from '/@/hooks/web/useMessage';
  // const { createMessage } = useMessage();
  const accName = ref<string>('');
  const accType = ref<string>('');
  const accDesc = ref<string>('');
  const keyText = ref<string>('');
  const newKeyText = ref<string>('');
  const isShow = ref<boolean>(false);
  const store = useReportStore();
  const emits = defineEmits(['submit']);
  const props = defineProps({
    reportType: { type: Number },
    addType: { type: Number },
  });

  const reportInfo = computed(() => store.getReportInfo);
  const deptLeader = computed(() => store.getDeptLeader);
  const baseLeader = computed(() => store.getBaseLeader);
  const deptVal = computed(() => store.getFlowTaskId);
  const [registerModal, { closeModal }] = useModalInner(async (data) => {
    isShow.value = true;
    const { name, type, desc } = data;
    accName.value = name;
    accType.value = type;
    accDesc.value = desc;
    await nextTick();
    if (props.addType !== 3) {
      updateSchema([
        {
          field: props.reportType === 1 ? 'reportInfo' : 'approveInfo',
          label: props.reportType === 1 ? '上报通知人员' : '审批人1\n (BU EHS负责人)',
          ifShow: true,
        },
        {
          ifShow: props.reportType === 2,
          field: 'approveInfos_one',
          label: '审批人2\n (基地负责人)',
        },
        {
          field: 'approveInfotwo',
          ifShow: false,
        },
      ]);
    } else {
      updateSchema([
        {
          field: props.reportType === 1 ? 'reportInfo' : 'approveInfo',
          label: props.reportType === 1 ? '上报通知人员' : '审批人1\n (BU EHS负责人)',
          ifShow: false,
        },
        {
          ifShow: false,
          field: 'approveInfos_one',
          label: '审批人2\n (基地负责人)',
        },
        {
          field: 'approveInfotwo',
          ifShow: true,
        },
      ]);
    }
    console.log(deptLeader.value, 'deptLeader');
    props.addType == 3 ? setFieldsValue({ approveInfotwo: deptVal.value }) : setFieldsValue({});
    props.reportType === ReportType.PRESENTATION
      ? setFieldsValue({ reportInfo: reportInfo.value })
      : setFieldsValue({
          approveInfo: deptLeader.value.split(','),
          approveInfos_one: baseLeader.value.split(','),
        });
  });
  const FormSchema: Array<FormSchema> = [
    {
      // ifShow: props.addType != 3 ? true : false,
      field: props.reportType === 1 ? 'reportInfo' : 'approveInfo',
      label: props.reportType === 1 ? '上报通知人员' : '审批人1\n (BU EHS负责人)',
      component: 'ApiSelect',
      rules: [
        { required: true, trigger: 'blur', type: 'array' },
        {
          validator: async (_, value) => {
            if (!value) {
              return Promise.resolve();
            }
            if (value.length > 1 && props.reportType === 2) {
              return Promise.reject('最多选择一个负责人');
            }
            return Promise.resolve();
          },
          trigger: 'change',
        },
      ],
      componentProps: () => {
        return {
          // mode: props.reportType === 1 ? 'multiple' : 'multiple',
          mode: 'multiple',
          showSearch: true,
          api: async (params: Recordable<any>) => {
            const res = await getEhsEmpData(params);
            const option = res?.map((item) => {
              return {
                label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
              };
            });
            return Promise.resolve(option);
          },
          params: {
            req: keyText.value,
          },
          style: {
            width: '20rem',
          },
          onSearch: (value: string) => {
            keyText.value = value;
          },
          immediate: true,
        };
      },
      colProps: {
        span: 24,
      },
    },
    {
      ifShow: props.reportType === 2,
      field: 'approveInfos_one',
      label: '审批人2\n (基地负责人)',
      component: 'ApiSelect',
      // rules: [{ required: true, trigger: 'blur', type: 'array' }],
      rules: [
        { required: true, trigger: 'blur', type: 'array' },
        {
          validator: async (_, value) => {
            if (!value) {
              return Promise.resolve();
            }
            if (value.length > 1) {
              return Promise.reject('最多选择一个负责人');
            }
            return Promise.resolve();
          },
          trigger: 'change',
        },
      ],
      componentProps: () => {
        return {
          mode: 'multiple',
          showSearch: true,
          api: async (params: Recordable<any>) => {
            const res = await getEhsEmpData(params);
            const option = res?.map((item) => {
              return {
                label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
              };
            });
            return Promise.resolve(option);
          },
          params: {
            req: newKeyText.value,
          },
          style: {
            width: '20rem',
          },
          onSearch: (value: string) => {
            newKeyText.value = value;
          },
          immediate: true,
        };
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'approveInfotwo',
      label: '下一节点审批人',
      defaultValue: store.getFlowTaskId,
      component: 'Select',
      componentProps: () => {
        return {
          disabled: true,
          style: {
            width: '20rem',
          },
        };
      },
      colProps: {
        span: 24,
      },
    },
    {
      ifShow: props.reportType !== 1,
      field: 'example',
      label: ' ',
      component: 'Input',
      slot: 'example',
    },
  ];
  const [registerForm, { getFieldsValue, validate, setFieldsValue, updateSchema }] = useForm({
    labelWidth: 180,
    schemas: FormSchema,
    showActionButtonGroup: false,
    showResetButton: false,
    showSubmitButton: false,
    labelAlign: 'left',
  });
  async function handleSubmitReport() {
    await validate();
    let data = getFieldsValue();
    // if (data['approveInfo'].length > 1 || data['approveInfos_one'].length > 1) {
    //   createMessage.error('存在不规范填写字段，请检查后重新提交！');
    // }
    if (props.reportType != 1) {
      data = { approveInfos: [data['approveInfo'].join(','), data['approveInfos_one'].join(',')] };
      if (props.addType === 3) {
        data.approveInfo = deptVal.value;
      }
      // delete data.approveInfo;
    }
    emits('submit', data);
  }

  function handleCancelSubmitReport() {
    closeModal();
  }
  onUnmounted(() => {
    isShow.value = false;
  });
  defineExpose({
    setFieldsValue,
  });
  const clicked = ref<boolean>(false);
  const hovered = ref<boolean>(false);

  const hide = () => {
    clicked.value = false;
    hovered.value = false;
  };

  const handleHoverChange = (visible: boolean) => {
    clicked.value = false;
    hovered.value = visible;
  };

  const handleClickChange = (visible: boolean) => {
    clicked.value = visible;
    hovered.value = false;
  };
</script>
<style lang="less"></style>
