<template>
  <div>
    <BasicForm @register="registerAccdent" :preserve="false" class="uploadForm">
      <template #no v-if="no != '' && no != undefined">
        <div> 事故编号: {{ no }} </div>
      </template></BasicForm
    >
    <Modal
      v-model:visible="visible"
      title="信息确认"
      ok-text="去草稿箱"
      cancel-text="取消"
      @ok="hideModal(1)"
      @cancel="hideModal(0)"
    >
      <p class="text-red-600 py-5 px-5"
        >【事故名称】存在一个创建中的完整事故报告，请在草稿箱中编辑。</p
      >
    </Modal>
  </div>
</template>
<script lang="ts" setup>
  import { BasicForm } from '/@/components/Form/index';
  import { Modal } from 'ant-design-vue';
  import { ref, watch, nextTick } from 'vue';
  import { useRouter } from 'vue-router';
  import { getQueryAllReport } from '../services';
  import { useAccidentStore } from '../store/index';
  import { FormSchema, useForm } from '/@/components/Form';
  import { useRoute } from 'vue-router';
  const router = useRouter();
  const route = useRoute();
  const store = useAccidentStore();
  const no = ref<string>('');
  const schemas: FormSchema[] = [
    {
      field: 'name',
      label: '事故名称',
      component: 'ApiSelect',
      required: true,
      componentProps: () => {
        return {
          showSearch: true,
          allowClear: false,
          api: async () => {
            const res = await getQueryAllReport();
            const option = res?.map((item) => {
              return {
                label: item.name,
                value: item.id,
                no: item.no,
              };
            });
            return Promise.resolve(option);
          },
          onChange: (_, data) => {
            if (data.no) {
              setFieldsValue({ no: data.no, names: data.label });
              validate();
              no.value = data.no;
              store.setDraftData({ no: data.no, id: data.value });
            } else {
              no.value = '';
            }
            clearValidate();
          },
          immediate: store.getAddType != 1,
        };
      },
      colProps: {
        span: 12,
        offset: 1,
      },
    },
    {
      field: 'names',
      label: ' ',
      component: 'Input',
      show: false,
    },
    {
      field: 'no',
      component: 'Input',
      label: ' ',
      required: false,
      colProps: {
        span: 8,
        offset: 0,
      },
      slot: 'no',
    },
  ];
  const formItems: FormSchema[] = [
    {
      field: 'name',
      label: '事故名称',
      component: 'Input',
      required: true,
      componentProps: {
        placeholder: '请输入事故名称',
        onchange: (e) => {
          console.log(e, 'xs');
        },
      },
      colProps: {
        span: 18,
        offset: 1,
      },
    },
  ];
  const [
    registerAccdent,
    {
      getFieldsValue,
      validate: validateData,
      updateSchema,
      setFieldsValue,
      resetFields,
      clearValidate,
    },
  ] = useForm({
    labelWidth: 150,
    schemas: store.getAddType == 1 ? formItems : schemas,
    showActionButtonGroup: false,
    labelAlign: 'left',
  });
  const visible = ref<boolean>(false);
  // const showModal = () => {
  //   visible.value = true;
  // };
  const hideModal = (t: number) => {
    if (t == 1) {
      console.log('去草稿箱');
      router.push('/accidentManage/draft');
    } else {
      console.log('取消');
    }
    visible.value = false;
  };
  const validate = async () => {
    try {
      await validateData();
      console.log('事故名称验证通过');
    } catch {
      console.log('事故名称验证失败');
    }
  };
  watch(
    () => route.query.no,
    (value) => {
      if (value) {
        updateSchema({
          field: 'name',
          componentProps: {
            options: [
              {
                label: route.query.name,
                value: route.query.id,
                no: route.query.no,
              },
            ],
          },
        });
        nextTick(() => {
          setFieldsValue({
            name: route.query.no,
          });
        });
      }
    },
    {
      immediate: true,
      deep: true,
    },
  );
  defineExpose({
    registerAccdent,
    getFieldsValue,
    validate,
    updateSchema,
    setFieldsValue,
    resetFields,
    clearValidate,
  });
</script>
