<template>
  <div>
    <Modal
      v-model:visible="visible"
      title="信息确认"
      ok-text="确认提交"
      cancel-text="取消"
      @ok="hideModal(1)"
      @cancel="hideModal(0)"
    >
      <p class="text-red-600 py-5 px-5">
        <!-- <Icon type="exclamation-circle-outlined" /> -->
        !事故/事件报告提交后无法撤回，请检查报告信息后确认后提交</p
      >
      <BasicForm @register="registerPush" :preserve="false">
        <!-- <template #name>
          <div> {{ formData.name || '' }} </div>
        </template>
        <template #atypeEnums>
          <div> {{ formData.atypeEnums || '' }} </div>
        </template>
        <template #eventDesc>
          <div> {{ formData.eventDesc || '' }} </div>
        </template> -->
      </BasicForm>
    </Modal>
  </div>
</template>
<script lang="ts" setup>
  import { Modal } from 'ant-design-vue';
  import { BasicForm } from '/@/components/Form/index';
  // import { Icon } from '/@/components/Icon';
  // import { useRouter } from 'vue-router';
  import { ref, onMounted, watchEffect } from 'vue';
  import { FormSchema, useForm } from '/@/components/Form';
  // import { useMessage } from '/@/hooks/web/useMessage';
  import { getEhsEmpData } from '/@/api/modules/setUp/organization';
  import { useAccidentStore } from '../store/index';
  // import { getConsignee } from '../services';
  // const { createMessage } = useMessage();
  const visible = ref<boolean>(false);
  const keyword = ref<string>('');
  const keyText = ref<string>('');
  const newAtypeEnums = ref<string>();
  const formData = ref();
  // const router = useRouter();
  const store = useAccidentStore();
  // const props = defineProps({
  //   dataForm: {
  //     type: Object,
  //     default: null,
  //   },
  // });
  const emit = defineEmits(['submit']);
  const hideModal = async (t: number) => {
    if (t == 1) {
      console.log('去草稿箱');
      // router.push('/dashboard');
      await validateFields();
      let data = {};
      if (store.getAddType == 1) {
        data = {
          reportInfo: getFieldsValue().reportInfo,
        };
      } else {
        data = {
          approveInfo: getFieldsValue().approveInfo,
        };
      }
      console.log(getFieldsValue().reportInfo, '确认信息提交', store.getAddType, data);
      await emit('submit', data);
    } else {
      store.addType !== 1
        ? setFieldsValue({ approveInfo: undefined })
        : setFieldsValue({ reportInfo: undefined });
    }
    visible.value = false;
  };
  const FormSchema: Array<FormSchema> = [
    {
      field: 'reportInfo',
      label: '上报通知人员',
      component: 'ApiSelect',
      show: true,
      required: true,
      componentProps: () => {
        return {
          mode: 'tags',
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
          onSearch: (value: string) => {
            keyText.value = value;
          },
          onChange: (e) => {
            if (e) {
              clearValidate();
            }
          },
          immediate: true,
        };
      },
      colProps: {
        span: 18,
        offset: 1,
      },
    },
  ];
  const FormList: Array<FormSchema> = [
    {
      field: 'approveInfo',
      label: '下一节点审批人',
      component: 'ApiSelect',
      show: true,
      required: true,
      componentProps: () => {
        return {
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
            req: keyword.value,
          },
          onSearch: (value: string) => {
            keyword.value = value;
          },
          onChange: (e) => {
            if (e) {
              clearValidate();
            }
          },
          immediate: true,
          style: {
            width: '100%',
          },
        };
      },
      colProps: {
        span: 18,
        offset: 1,
      },
    },
  ];
  const [registerPush, { getFieldsValue, validateFields, clearValidate, setFieldsValue }] = useForm(
    {
      labelWidth: 130,
      schemas: store.getAddType == 1 ? FormSchema : FormList,
      showActionButtonGroup: false,
      showResetButton: false,
      showSubmitButton: false,
      labelAlign: 'left',
    },
  );
  onMounted(() => {
    console.log(formData.value, 'xxxsssswwwwwwwww', newAtypeEnums.value);
    // setFieldsValue({
    //   name: props.dataForm.name,
    //   atypeEnums: props.dataForm.atypeEnums,
    //   eventDesc: props.dataForm.eventDesc,
    // });
  });
  watchEffect(() => {
    if (visible.value) {
      // const res = getConsignee({ party_id: store.getPeopleList[0].partyId || '' });
      // setFieldsValue({ reportInfo: res || [] });
      // console.log(res, 'xxxxx');
    }
  });
  defineExpose({
    visible,
  });
</script>
