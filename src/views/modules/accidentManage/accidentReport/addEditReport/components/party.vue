<template>
  <div>
    <BasicForm @register="registerParty" :preserve="false">
      <template #add="{ field }">
        <a-button v-if="Number(field) <= 1" @click="add(true)">+ 添加当事人</a-button>
        <a-button v-else @click="del(field)">- 删除当事人</a-button>
      </template>
    </BasicForm>
  </div>
</template>
<script lang="ts" setup>
  import { BasicForm } from '/@/components/Form/index';
  import { ref, nextTick, onMounted, watchEffect } from 'vue';
  import { FormSchema, useForm } from '/@/components/Form';
  import { getEhsEmpData } from '/@/api/modules/setUp/organization';
  import { useAccidentStore, PeopleData } from '../store/index';
  const store = useAccidentStore();
  let FormSchema: Array<FormSchema> = [];
  const keyword = ref<string>('');
  const num = ref(1); //动态添加删除目击者信息
  let peoples: PeopleData[] = store.getPeoples;
  const setDynamicForms = (i) => {
    appendSchemaByField(
      {
        field: `name_${i}`,
        label: `当事人${i}`,
        component: 'ApiSelect',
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
            onclick: (e) => {
              let str = e.target.innerText;
              let reg = /(?!-)[^-]+(?=-)/g;
              let values = str.match(reg);
              let list = store.getPeoples;
              if (list.length >= 0) {
                let item = Object.values(getFieldsValue()).indexOf(str);
                let t = Object.keys(getFieldsValue())[item];
                let k = Number(t.split('_')[1]) - 1;
                list[k].partyInfo = str;
                list[k].emplid = values[1];
                store.setPeoples(list);
              }
              validate();
            },
            immediate: true,
          };
        },
        colProps: {
          span: 8,
          offset: 1,
        },
      },
      '',
    );
    appendSchemaByField(
      {
        field: `phone_${i}`,
        label: `当事人${i}联系方式`,
        component: 'Input',
        colProps: {
          span: 8,
          offset: 2,
        },
        rules: [
          {
            required: true,
            message: '请输入电话号码',
            trigger: 'blur',
            pattern: /^1[3456789]\d{9}$/,
          },
        ],
        componentProps: {
          onchange: (e) => {
            if (peoples.length >= 0) {
              let item = Object.values(getFieldsValue()).indexOf(e.target._value);
              let t = Object.keys(getFieldsValue())[item];
              let k = Number(t.split('_')[1]) - 1;
              peoples[k].partyPhone = e.target._value;
              store.setPeoples(peoples);
            }
            console.log(store.getPeoples, 'peoples');
          },
        },
      },
      '',
    );
    appendSchemaByField(
      {
        field: `${i}`,
        component: 'Input',
        label: ' ',
        colProps: {
          span: 1,
          offset: 1,
        },
        slot: 'add',
      },
      '',
    );
  };
  //添加
  const add = async (type: boolean) => {
    // await validateFields();
    // await validate();
    nextTick(() => {
      num.value++;
      setDynamicForms(num.value);
      // if (Object.keys(store.getDraftData).length == 0) {
      if (type) {
        let data = store.getPeoples;
        data.push({ partyInfo: '', emplid: '', partyPhone: '' });
        store.setPeoples(data);
      }
      // }
    });
  };
  //删除
  const del = async (field) => {
    // await removeSchemaByField([`name_${field}`, `phone_${field}`, `${field}`]);
    let list = store.getPeoples;
    list.splice(field - 1, 1);
    store.setPeoples(list);
    await reRender();
  };
  const reRender = () => {
    num.value = 0;
    resetSchema([]);
    resetFields();
    clearValidate();
    setFieldsValue({});
    let list = store.getPeoples;
    let item = {};
    for (let i = 0; i < list.length; i++) {
      item[`name_${i + 1}`] = list[i].partyInfo;
      item[`phone_${i + 1}`] = list[i].partyPhone;
      add(false);
    }
    nextTick(async () => {
      await setFieldsValue(item);
    });
  };
  watchEffect(() => {
    let data: Record<string, any> = store.getDraftData;
    if (Object.keys(data).length != 0 && store.getAddType != 1) {
      nextTick(() => {
        store.setPeoples(data.parties);
        reRender();
        console.log(store.getPeoples, 'sssssss');
      });
    }
  });
  const [
    registerParty,
    {
      getFieldsValue,
      validateFields,
      validate,
      setFieldsValue,
      resetFields,
      resetSchema,
      appendSchemaByField,
      clearValidate,
    },
  ] = useForm({
    labelWidth: 150,
    schemas: FormSchema,
    showActionButtonGroup: false,
    labelAlign: 'left',
  });
  onMounted(() => {
    //新增当事人从1开始渲染
    if (store.getAddType == 1) {
      setDynamicForms(1);
    }
  });
  defineExpose({
    getFieldsValue,
    validateFields,
    validate,
  });
</script>
