import { nextTick, watch, ref, watchEffect } from 'vue';
import { FormSchema, useForm } from '/@/components/Form';
import { useTable } from '/@/components/Table';
import { columns } from '../datas';
import { useAccidentStore } from '../store/index';
import { Items } from '../datas';
import type { UploadFile } from 'ant-design-vue';

export const useDescription = () => {
  const store = useAccidentStore();
  let level = ref<Items[]>([]);
  let influence = ref<Items[]>([]);
  let accType = ref<Items[]>([]);
  let loss = ref<Items[]>([]);
  let losslist = ref<string[]>([]);
  const levelOther = ref<string>('');
  const atypeOther = ref<string>('');
  const levelEnum = ref<string>('');
  const atypeEnum = ref<string[]>([]);
  const levelShow = ref<boolean>(false);
  const atypeShow = ref<boolean>(false);
  const fileList = ref<Array<UploadFile>>([]); //文件列表
  const imgIds = ref<Array<string>>([]);
  //处理枚举数据
  const filterData = (val: Record<string, Record<number, string>>, str: string, name: string) => {
    let item = Object.values(val[str]);
    let data: Items[] = item.map((item, k) => {
      return {
        label: item,
        value: k.toString(),
      };
    });
    nextTick(() => {
      updateSchema({
        field: name,
        componentProps: {
          options: data,
          span: 4,
        },
      });
    });
    return data;
  };
  watch(
    () => store?.getAccDict,
    async (val) => {
      if (val) {
        level.value = filterData(val, 'level', 'levelEnum'); //事故事因分类
        influence.value = filterData(val, 'influence', 'influenceEnum'); //后果影响分类
        accType.value = filterData(val, 'acc_type', 'atypeEnums'); //事故事件类型
        loss.value = filterData(val, 'loss', 'lossEnums'); //损失分类
      }
    },
    {
      immediate: true,
      deep: true,
    },
  );
  const FormSchema: Array<FormSchema> = [
    {
      field: 'levelEnum',
      label: '事故事因分类',
      required: true,
      component: 'RadioGroup',
      componentProps: {
        span: 4,
        options: [],
        onclick: (e) => {
          if (e.target._value == level.value.length - 1) {
            levelShow.value = true;
          } else {
            levelShow.value = false;
          }
        },
      },
      slot: 'levelEnum',
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'influenceEnum',
      label: '后果影响分类',
      required: true,
      component: 'RadioGroup',
      componentProps: {
        span: 4,
        options: [],
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'atypeEnums',
      label: '事故事件类型',
      required: true,
      component: 'CheckboxGroup',
      componentProps: {
        span: 4,
        options: [],
        onchange: (_, e) => {
          console.log(e, 'cccccc');
          if (e.includes('12')) {
            atypeShow.value = true;
          }
          validateFields(['atypeEnums']);
        },
      },
      slot: 'atypeEnums',
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'lossEnums',
      label: '损失分类',
      required: true,
      component: 'CheckboxGroup',
      componentProps: {
        span: 4,
        options: loss.value,
        onChange: (e) => {
          losslist.value = e;
          updataOption(e, '0', 'soltes', false);
          updataOption(e, '1', 'economyLoss', true);
          updataOption(e, '2', 'impactDesc', true);
        },
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'soltes',
      label: '人身伤害描述',
      show: false,
      // show: true,
      required: false,
      component: 'Input',
      slot: 'soltes',
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'economyLoss',
      label: '直接经济损失',
      // show: losslist.value.includes('1'),
      show: true,
      component: 'InputTextArea',
      required: false,
      componentProps: {
        placeholder: '请输入直接经济损失',
        maxlength: 1000,
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'impactDesc',
      label: '影响描述',
      // show: losslist.value.includes('2'),
      show: true,
      component: 'InputTextArea',
      required: false,
      componentProps: {
        placeholder: '请输入影响描述',
        maxlength: 1000,
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'eventDesc',
      label: '事故事件描述',
      required: true,
      component: 'InputTextArea',
      componentProps: {
        placeholder: '请输入事故事件描述',
        maxlength: 1000,
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'imgList',
      label: '事故事件照片',
      required: true,
      component: 'Upload',
      colProps: {
        span: 22,
        offset: 1,
      },
      slot: 'imgList',
    },
    {
      field: 'video',
      label: '事故事件现场视频',
      required: false,
      component: 'Upload',
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'accidentCorrect',
      label: '现场处置和控制措施',
      required: true,
      component: 'InputTextArea',
      componentProps: {
        placeholder: '请输入现场处置和控制措施',
        maxlength: 1000,
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'accidentCause',
      label: ' 事故原因',
      required: store.getAddType == 1,
      show: store.getAddType == 1,
      component: 'InputTextArea',
      componentProps: {
        placeholder: '请输入事故原因',
        maxlength: 1000,
      },
      colProps: {
        span: 22,
        offset: 1,
      },
    },
    {
      field: 'levelOther',
      component: 'Input',
      label: ' ',
      show: false,
      required: false,
    },
    {
      field: 'atypeOther',
      component: 'Input',
      label: ' ',
      show: false,
      required: false,
    },
  ];
  const updataOption = (data: string[], type: string, name: string, mast: boolean) => {
    if (data.includes(type)) {
      updateSchema({
        field: name,
        show: true,
        required: mast,
      });
    } else {
      updateSchema({
        field: name,
        show: false,
        required: false,
      });
    }
  };
  //单选其他-outside
  const otherType = ref<boolean>(false);
  const otherSeverity = ref<boolean>(false);
  const handleTag = (e, type) => {
    nextTick(() => {
      if (type == 'levelOther') {
        // setFieldsValue({ levelEnum: e });
        if (e == level.value.length - 1) {
          levelShow.value = true;
        } else {
          levelShow.value = false;
          levelOther.value = '';
          setFieldsValue({ levelOther: '' });
        }
      } else {
        // setFieldsValue({ atypeEnums: e });
        console.log(levelEnum.value, e, type, 'xxxxxxx++++++++', getFieldsValue().atypeEnums);
        // let data = Object.values(atypeEnum.value);
        if (getFieldsValue().atypeEnums.includes(12)) {
          atypeShow.value = true;
        } else {
          atypeShow.value = false;
          atypeOther.value = '';
          setFieldsValue({ atypeOther: '' });
        }
      }
    });
    // validateFields();
  };
  const handleText = (e: string, value: string) => {
    setFieldsValue({ [e]: value });
  };
  watchEffect(() => {
    let data: Record<string, any> = store.getDraftData;
    // if (Object.keys(data).length != 0 && store.getAddType != 1) {
    if (data.deptId != undefined && store.getAddType != 1) {
      nextTick(() => {
        if (data.levelEnum == level.value.length - 1) {
          levelShow.value = true;
          levelOther.value = data.levelOther;
        }
        if (data.atypeEnums.includes('12')) {
          atypeShow.value = true;
          atypeOther.value = data.atypeOther;
        }
        updataOption(strTostring(data.lossEnums), '0', 'soltes', false);
        updataOption(strTostring(data.lossEnums), '1', 'economyLoss', true);
        updataOption(strTostring(data.lossEnums), '2', 'impactDesc', true);
        setFieldsValue({
          levelEnum: data.levelEnum.toString(),
          influenceEnum: data.influenceEnum.toString(),
          atypeEnums: strTostring(data.atypeEnums),
          lossEnums: strTostring(data.lossEnums),
          economyLoss: data.economyLoss,
          impactDesc: data.impactDesc,
          eventDesc: data.eventDesc,
          accidentCorrect: data.accidentCorrect,
          accidentCause: data.accidentCause,
          levelOther: data.levelOther,
          atypeOther: data.atypeOther,
          imgList: [
            {
              uid: Date.now() + Math.floor(Math.random() * 1000),
              name: 'name',
              url: 'http://172.22.1.6/attachments/d692f97a-6995-47ed-b47d-fd5f53e5921f.jpg',
              status: 'done',
              type: 'image/jpg',
            },
          ],
          // imgList: filterImgs([
          //   '/attachments/d692f97a-6995-47ed-b47d-fd5f53e5921f.jpg',
          //   '/attachments/d692f97a-6995-47ed-b47d-fd5f53e5921f.jpg',
          // ]),
        });
        losslist.value = strTostring(data.lossEnums);
        fileList.value = data.imgs;
        imgIds.value = filterImgs(['/attachments/d692f97a-6995-47ed-b47d-fd5f53e5921f.jpg']);
      });
    }
  });
  const strTostring = (val) => {
    let item = val.map((item) => {
      return item.toString();
    });
    return item;
  };
  const filterImgs = (data: string[]) => {
    let urls = import.meta.env.VITE_PUBLIC_PATH;
    data.map((item) => {
      let t = item.lastIndexOf('.');
      return {
        name: '',
        uid: Date.now() + Math.floor(Math.random() * 1000),
        ufl: 'http://172.22.1.6' + item,
        status: 'done',
        type: item.slice(t + 1),
      };
    });
    console.log(data, 'data', urls);
    return data;
  };
  const [
    registerDetail,
    {
      getFieldsValue,
      validateFields,
      updateSchema,
      setFieldsValue,
      validate,
      resetFields,
      clearValidate,
      // appendSchemaByField,
      // removeSchemaByField,
    },
  ] = useForm({
    labelWidth: 150,
    schemas: FormSchema,
    showActionButtonGroup: false,
    labelAlign: 'left',
  });
  const [
    registerTable,
    // , { reload, getForm }
  ] = useTable({
    title: '人身伤害描述',
    rowKey: 'id',
    columns,
    showIndexColumn: false,
    useSearchForm: false,
    showTableSetting: true,
    bordered: true,
  });
  return {
    registerDetail,
    registerTable,
    handleTag,
    handleText,
    otherSeverity,
    otherType,
    ref,
    level,
    accType,
    levelShow,
    atypeShow,
    levelOther,
    atypeOther,
    levelEnum,
    atypeEnum,
    getFieldsValue,
    validateFields,
    updateSchema,
    validate,
    losslist,
    resetFields,
    clearValidate,
    fileList,
    imgIds,
  };
};
