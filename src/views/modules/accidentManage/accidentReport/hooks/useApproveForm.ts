import { nextTick,ref } from 'vue';
import { FormSchema, useForm } from '/@/components/Form';
import { oprApproved } from '../services/index';
import { useMessage } from '/@/hooks/web/useMessage';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { useUserStore } from '/@/store/modules/user';
import {updateApprover2Api} from '../services'
export function useApproveForm(emit, props) {
  console.log(props,9990);
  let {data:{flowTaskId,canChange,flowContextParam:{approver1,approver2}}} = props
  let approver1StaffNumber = approver1?.match(/-(.*)-/)[1]
  const { createMessage } = useMessage();
  const useStore = useUserStore();
  const keyText = ref('')

  
  const FormSchemas: Array<FormSchema> = [
    {
      field: 'oprType',
      component: 'RadioGroup',
      label: '审批结果',
      required: true,
      defaultValue: '4',
      colProps: {
        span: 24,
      },
      componentProps: ({ formActionType }) => {
        return {
          options: [
            {
              label: '审批通过',
              value: '4',
            },
            {
              label: '审批不通过',
              value: '5',
            },
          ],
          onChange: async (value) => {
            const { updateSchema } = formActionType;
            const bol = value.target.value === '4' ? false : true;
            updateSchema([{ field: 'oprDesc', required: bol }]);
          },
        };
      },
    },
    {
      field: 'oprDesc',
      component: 'InputTextArea',
      label: '审批意见',
      required: false,
      componentProps: {
        maxLength: '1000',
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'nextOpreator',
      component: 'ApiSelect',
      label: '下一节点操作人',
      required: true,
      defaultValue:approver2,
      //审批人1才有加签  下一节点操作人
      ifShow:useStore.getUserInfo.empno == approver1StaffNumber,
      componentProps: () => {
        return {
          // mode: props.reportType === 1 ? 'multiple' : 'multiple',
          // mode: 'multiple',
          disabled:canChange === 0,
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
          onChange: async(e)=>{
            let params = {
              id:flowTaskId,
              approver2:e
            }
            await updateApprover2Api(params)
            createMessage.success('修改下一节点操作人成功！')
          },
          params: {
            req: keyText.value,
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
  ];
  const [registerForm, { getFieldsValue, validateFields,updateSchema }] = useForm({
    labelWidth: 120,
    schemas: FormSchemas,
    showActionButtonGroup: false,
  });
  const handleSubmit = async () => {
    await validateFields();
    const fields = getFieldsValue();
    const data = props.data;
    const loginEmpno = useStore.getUserInfo.empno;
    const params = {
      accId: data.id,
      accNo: data.no,
      oprId: loginEmpno,
      oprInfo:
        useStore.getUserInfo.realname +
        '-' +
        loginEmpno +
        '-' +
        useStore.getUserInfo.userDepts[0].deptName,
      oprType: fields.oprType,
      oprDesc: fields.oprDesc,
      correctId: data.correctId,
      accName: data.name,
      baseName: data.baseName, //基地名
      occurAddress: data.occurAddress, //事故/事件发生地点
      occurTime: data.occurDate, //事故/事件发生时间
      createInfo: data.createInfo,
      reportId: data.reportId,
      nextOprInfo:''

    };
    //审批接口 如果有下一节点操作人信息  加上下一节点操作人信息
    if(useStore.getUserInfo.empno == approver1StaffNumber){
      params.nextOprInfo = fields.nextOpreator
    }
    const res = await oprApproved(params);
    console.log(res);
    createMessage.success('操作成功！');
    await nextTick();
    emit('close-and-load');
  };
  const cancel = () => {
    emit('close-and-load');
  };
  return { handleSubmit, cancel, registerForm };
}
