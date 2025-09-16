import { ref } from 'vue';
import { FormSchema, useForm } from '/@/components/Form';
import { useMessage } from '/@/hooks/web/useMessage';
import type { UploadFile, UploadProps, UploadChangeParam } from 'ant-design-vue';
import { getOrg } from '/@/views/modules/accidentManage/draft/services';
import { issuePointsInBulkTemplate, issuePointsInBulk, issuePoints } from '../services';
// import { useI18n } from '/@/hooks/web/useI18n';
import { downloadByData } from '/@/utils/file/download';

import dayjs from 'dayjs';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { jsonToSheetXlsx } from '/@/components/Excel';
export enum Suffix {
  XLS = 'application/vnd.ms-excel',
  XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  XLSM = 'application/vnd.ms-excel.sheet.macroenabled.12',
}

export function useIntegralForm(action: string, id: number | string,orgId:number | string, emit) {
  const loading = ref<boolean>(false);
  // const { t } = useI18n();
  const keyword = ref<string>('');

  const { createMessage } = useMessage();
  // 发放积分
  const changeFormSchemas: Array<FormSchema> = [
    {
      field: 'manner',
      label: '发放方式',
      required: true,
      colProps: {
        span: 24,
      },
      component: 'RadioGroup',
      defaultValue: 0,
      componentProps: {
        options: [
          {
            label: '加积分',
            value: 0,
          },
          {
            label: '减积分',
            value: 1,
          },
        ],
      },
    },
    {
      field: 'score',
      label: '积分数量',
      required: true,
      component: 'InputNumber',
      rules: [
        {
          required: true,
          validator: async (rule, value) => {
            if (value < 1) {
              /* eslint-disable-next-line */
              return Promise.reject('积分发放必须大于0!');
            }
            if (value > 99999999) {
              return Promise.reject('积分发放超过最大值!');
            }
            if (value == null) {
              return Promise.reject('积分发放不能为空！');
            }
          },
          trigger: 'blur',
        },
      ],
      colProps: {
        span: 24,
      },
    },
    {
      field: 'remark',
      label: '发放理由',
      required: true,
      component: 'InputTextArea',
      colProps: {
        span: 24,
      },
      componentProps: {
        showCount: true,
      },
      rules: [
        {
          max: 500,
          message: '最大字数为500',
        },
      ],
    },
  ];
  // 指定员工发放
  const appoint: Array<FormSchema> = [
    {
      field:'buId',
      label:'事业部/产品线',
      component:'ApiSelect',
      required:true,
      colProps: {
        span: 24,
      },
      componentProps: () => {
            return {
              // mode:'multiple',
              api: async () => {
                const res = await getOrg({
                  orgType: 1,
                });
                const option = res?.map((item) => {
                  return {
                    label: item.orgName,
                    value: item.id,
                  };
                });
                return Promise.resolve(option);
              },
              resultField: 'data',
              // labelField: 'orgName',
              // valueField: 'id',
              immediate: false,
            };
          },
    },
    {
      field: 'userId',
      label: '员工',
      component: 'ApiSelect',
      rules: [{ required: true, trigger: 'blur', type: 'array' }],
      colProps: {
        span: 24,
      },
      // rules: [{ required: true }],
      componentProps: () => {
        // const { updateSchema, setFieldsValue } = getForm();
        return {
          showSearch: true,
          api: async (params: Recordable<any>) => {
            const res = await getEhsEmpData(params);
            const option = res?.map((item) => {
              return {
                label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                value: item.emplid + '-' + item.name + (item.dept ? '-' + item.dept : ''),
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
          mode: 'multiple',
          immediate: true,
        };
      },
    },
    {
      field: 'manner',
      label: '发放方式',
      required: true,
      colProps: {
        span: 24,
      },
      component: 'RadioGroup',
      defaultValue: 0,
      componentProps: {
        options: [
          {
            label: '加积分',
            value: 0,
          },
          {
            label: '减积分',
            value: 1,
          },
        ],
      },
    },
    {
      field: 'score',
      label: '积分数量',
      required: true,
      component: 'InputNumber',
      rules: [
        {
          required: true,
          validator: async (rule, value) => {
            if (value < 1) {
              /* eslint-disable-next-line */
              return Promise.reject('积分发放必须大于0!');
            }
            if (value > 5000) {
              return Promise.reject('积分发放超过最大值!');
            }
            if (value == null) {
              return Promise.reject('积分发放不能为空！');
            }
          },
          trigger: 'blur',
        },
      ],
      colProps: {
        span: 24,
      },
    },
    {
      field: 'remark',
      label: '发放理由',
      required: true,
      component: 'InputTextArea',
      colProps: {
        span: 24,
      },
      componentProps: {
        showCount: true,
      },
      rules: [
        {
          max: 500,
          message: '最大字数为500',
        },
      ],
    },
  ];
  // 批量发放积分
  const batchUpload: Array<FormSchema> = [
    {
      field: 'type',
      label: '发放方式',
      rules: [
        {
          required: true,
          type: 'number',
          trigger: 'blur',
          message: '请选择发放方式！',
        },
      ],
      colProps: {
        span: 24,
      },
      component: 'RadioGroup',
      defaultValue: 0,
      componentProps: {
        options: [
          {
            label: '加积分',
            value: 0,
          },
          {
            label: '减积分',
            value: 1,
          },
        ],
      },
    },
    {
      field: 'files',
      label: '上传文件',

      colProps: {
        span: 24,
      },
      rules: [
        {
          required: true,
          // type:number,
          trigger: 'blur',
          message: '请导入需要上传的文件！',
        },
      ],
      component: 'InputTextArea',
      slot: 'upload',
    },
  ];
  // 初始化第二步表单
  let FormSchema: Array<FormSchema> = [];
  // 根据传入的action字段选择表头
  if (action === 'change') {
    FormSchema = changeFormSchemas;
  } else if (action === 'upload') {
    FormSchema = appoint;
  } else if (action === 'batchUpload') {
    FormSchema = batchUpload;
  }
  const [registerStepTwo, { getFieldsValue: getSetpTwoValue, validateFields, setFieldsValue }] =
    useForm({
      labelWidth: 120,
      schemas: FormSchema,
      showActionButtonGroup: false,
    });
  // 表单保存
  async function handleSubmit() {
    console.log(await validateFields());
    try {
      loading.value = true;
      const postBody = { ...getSetpTwoValue() };
      await validateFields();
      console.log(postBody.userId);
      console.log(postBody);
      // 判断是否为多选
      if (postBody.userId) {
        console.log('=============');
        const ids = ref('');
        postBody.userId.map((item) => {
          // console.log(item.split('-')[0])
          if (ids.value == '') {
            ids.value += String(item.split('-')[0]);
          } else {
            ids.value = ids.value + ',' + String(item.split('-')[0]);
          }
        });
        postBody.userId = ids.value;
        postBody.orgId = orgId
        await issuePoints(postBody);
        createMsg('积分发放成功！');
      } else {
        console.log('++++++++');
        postBody.userId = String(id);
        postBody.orgId = orgId
        await issuePoints(postBody);
        createMsg('积分发放成功！');
      }
      emit('close-and-load');
      // 表单提交
    } catch (error: any) {
      console.log(error);
    } finally {
      loading.value = false;
    }
  }
  // 提示方法
  function createMsg(option: string) {
    createMessage.success(option);
  }
  // async function setDeviceInfo() {
  //   const deviceDetail = store.getDangerInfo;
  //   if (Object.keys(deviceDetail).length > 0) {
  //     await nextTick();
  //     setFieldsValue(deviceDetail);
  //     clearValidate();
  //   }
  // }
  // 文件列表
  const fileList = ref<Array<UploadFile>>([]); //文件列表

  // 文件上传
  const fileListupLoad = ref<UploadProps['fileList']>([]); // 批量文件信息
  const upLoadChange = (info: UploadChangeParam) => {
    if (info.file.type !== 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
      fileListupLoad.value = [];
      return;
    }
    setFieldsValue({
      files: fileListupLoad.value?.length ? '1' : null,
    });
  };
  // 文件上传前校验
  const beforeFileUpload: UploadProps['beforeUpload'] = (file) => {
    const isXlsx =
      file.type.toUpperCase() == Suffix.XLS.toUpperCase() ||
      file.type.toUpperCase() == Suffix.XLSX.toUpperCase();
    if (!isXlsx) {
      createMessage.error('请选择xlsx或xls的文件');
      return false;
    }
    const isLt3M = file.size / 1024 / 1024 <= 3;
    if (!isLt3M) {
      createMessage.error('文件大小不超过3M');
      return false;
    }
    return false;
  };
  interface ReportBatchObj {
    fail?: Number;
    importResults?: Array<object>;
    success?: Number;
  }
  const reportBatchInfo = ref<ReportBatchObj>();
  // 文件提交

  const uploadBtnTips = ref(true);
  async function uploadSumbit() {
    loading.value = true;
    console.log(fileListupLoad.value);
    if (!fileListupLoad.value?.length) {
      createMessage.error('请上传文件');
      loading.value = false;
      return;
    }
    const formData = new FormData();
    fileListupLoad.value?.forEach((file: any) => {
      formData.append('file', file.originFileObj);
    });
    console.log(getSetpTwoValue());
    issuePointsInBulk(formData, getSetpTwoValue().type).then((res: ReportBatchObj) => {
      console.log(res);
      console.log(typeof res);
      if (typeof res == 'boolean') {
        loading.value = false;
        createMessage.error('Excel文件内容错误，请使用指定模板！');
        return;
      }
      reportBatchInfo.value = res;
      createMessage.success('上传成功');
      uploadBtnTips.value = false;
      loading.value = false;
    });
  }
  const columns = [
    {
      title: '用户工号',
      dataIndex: 'userId',
      key: 'userId',
    },
    {
      title: '积分',
      dataIndex: 'score',
      key: 'score',
    },
    {
      title: '发放理由',
      dataIndex: 'remark',
      key: 'remark',
      width: 200,
    },
    {
      title: '导入失败原因',
      dataIndex: 'failReason',
      key: 'failReason',
    },
  ];
  // 模板下载
  async function downloadDanger() {
    try {
      const blob = await issuePointsInBulkTemplate();
      downloadByData(
        blob,
        `积分批量导入模板${dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')}.xlsx`,
      );
    } catch {}
  }
  function downloadError() {
    const jsonData = JSON.parse(JSON.stringify(reportBatchInfo.value?.importResults)); //data=[{},{},{}] 接口给的数据
    jsonToSheetXlsx({
      data: jsonData,
      header: {
        userId: '用户工号',
        score: '积分',
        remark: '发放理由',
        failReason: '失败原因',
      },
      SheetName: 'sheet1',
      filename: `积分批量导入失败文档${dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')}.xlsx`,
    });
    // // 列标题
    // let str =
    //   '<tr><td>用户工号</td><td>发放理由</td><td>积分</td><td>导入失败原因</td></tr>';
    // // 循环遍历，每行加入tr标签，每个单元格加td标签
    // for (let i = 0; i < jsonData.length; i++) {
    //   str += '<tr>';
    //   for (const key in jsonData[i]) {
    //     // 增加\t为了不让表格显示科学计数法或者其他格式
    //     str += `<td>${jsonData[i][key] + '\t'}</td>`;
    //   }
    //   str += '</tr>';
    // }

    // const worksheet = 'Sheet1'; // Worksheet名
    // const uri = 'data:application/vnd.ms-excel;base64,';
    // // 输出base64编码
    // const base64 = (s: any) => window.btoa(unescape(encodeURIComponent(s)));

    // // 下载的表格模板数据
    // const template = `<html xmlns:o="urn:schemas-microsoft-com:office:office"
    //     xmlns:x="urn:schemas-microsoft-com:office:excel"
    //     xmlns="http://www.w3.org/TR/REC-html40">
    //     <head>
    //     <meta http-equiv="Conten-Type" content="text/html;charset=utf-8">
    //     <!--[if gte mso 9]>
    //     <xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet>
    //     <x:Name>${worksheet}</x:Name>
    //     <x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions>
    //     </x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml>
    //     <![endif]--></head>
    //     <body><table>${str}</table></body>
    // </html>`;

    // const link = document.createElement('a');
    // link.href = uri + base64(template); //下载模板
    // link.download = `积分批量导入失败文档${dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')}.xls`;
    // link.click();
  }
  return {
    createMessage,
    registerStepTwo,
    handleSubmit,
    loading,
    fileList,
    upLoadChange,
    fileListupLoad,
    beforeFileUpload,
    uploadSumbit,
    uploadBtnTips,
    columns,
    downloadDanger,
    reportBatchInfo,
    downloadError,
  };
}
