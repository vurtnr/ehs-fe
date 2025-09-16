import { useModal, useModalInner } from '/@/components/Modal';
import { ref } from 'vue'
import { FormSchema, useForm } from '/@/components/Form/index';
import { fetchList as fetachUserList } from '/@/api/modules/system/sysUserApi';
import { selectDictModeWithListApi, addEnterpriseApi, updateEnterpriseApi, selectOrgApi } from '../service'
import { useMessage } from '/@/hooks/web/useMessage';
export function useModalIndex(emit?) {
  const { createMessage } = useMessage()
  let queryPageData = ref<Recordable[]>([])
  let currentSearch = ''  //当前搜索
  let currentPage = 1;    //第一页
  let totalPages = 100;    //员工账号列表总共多少页数
  let timeout;
  const fetch = (searchVal?:string) => {
    if(timeout){
      clearTimeout(timeout)
      timeout = null;
    }
    currentSearch = searchVal || ''
    currentPage = 1
    timeout = setTimeout(()=>{
      fetachUserList({ current: currentPage, size: '10',realname: currentSearch}).then(res => {
        totalPages = res.pages
        let data:Recordable[] = []
        res.records.forEach(val=>{
          data.push({
            value:`${val.realname}-${val.staffNumber}-${val.dept}`,
            label:`${val.realname}-${val.staffNumber}-${val.dept}`
          })
        })
        queryPageData.value = data
        
      })
    },1000)
  }
  fetch()
  //员工账号滚动下来加载更多
  const handlePopupScroll = (e) => {
    const { target } = e;
    const { scrollTop, scrollHeight, offsetHeight } = target;
    if ((scrollTop + 2 + offsetHeight >= scrollHeight) && currentPage <= totalPages) {
      // 已经到达底部，触发分页逻辑
      // todo 这里就可以触发加载下一页请求  具体函数根据当前业务需求来定
      currentPage++
      fetachUserList({ current: currentPage, size: '10',realname: currentSearch }).then(res => {
        // console.log(res,9090);
        totalPages = res.pages
        let data:Recordable[] = []
        
        res.records.forEach(val=>{
          data.push({
            value:`${val.realname}-${val.staffNumber}-${val.dept}`,
            label:`${val.realname}-${val.staffNumber}-${val.dept}`
          })
        })
        queryPageData.value = queryPageData.value.concat(data)
      })
    }
  }
  //输入搜索
  const handleFetch = (val) => {
    fetch(val)
  }
  //值改变
  const handleChange = (e) => {
    if(!e || (e&&e.length==0))fetch()
  }
  const schemas: FormSchema[] = [
    {
      field: 'name',
      component: 'Input',
      label: '企业名称',
      colProps: {
        span: 24,
      },
      required: true,
      componentProps: {
        placeholder: '请输入',
        onChange: (e: any) => {
          console.log(e);
        },
      },
    },
    {
      field: 'buId',
      component: 'ApiSelect',
      label: '事业部/产品线',
      required: true,
      colProps: {
        span: 24,
      },
      componentProps: ({ formModel, formActionType }) => {
        return {
          api: selectOrgApi,
          params: {
            orgType: 1,
            parentId: 0
          },
          onChange: async (e) => {
            formActionType.setFieldsValue({ baseId: '' })
            formActionType.updateSchema([{
              field: 'baseId', component: 'ApiSelect', componentProps: () => {
                return {
                  api: selectOrgApi,
                  params: {
                    orgType: 2,
                    parentId: e
                  },
                  showSearch: true,
                  resultField: 'records',
                  labelField: 'orgName',
                  valueField: 'id',
                  optionFilterProp: 'label',
                  placeholder: '请选择',
                }
              }
            }])
            // console.log(e, baseArr, 888);
          },
          showSearch: true,
          resultField: 'records',
          labelField: 'orgName',
          valueField: 'id',
          optionFilterProp: 'label',
          placeholder: '请选择',
        };
      },
    },
    {
      field: 'baseId',
      component: 'ApiSelect',
      label: '制造基地',
      required: true,
      colProps: {
        span: 24,
      },
      componentProps: () => {
        return {
          api: selectOrgApi,
          params: {
            orgType: 2,
            parentId: 0
          },
          showSearch: true,
          resultField: 'records',
          labelField: 'orgName',
          valueField: 'id',
          optionFilterProp: 'label',
          placeholder: '请选择',
        };
      },
    },
    {
      field: 'factoryType',
      component: 'ApiSelect',
      label: '工厂类型',
      required: true,
      colProps: {
        span: 24,
      },
      // required:true,
      componentProps: () => {
        return {
          mode:'multiple',
          api: selectDictModeWithListApi,
          params: {
            dictCode: 'ehs_factory_type'
          },
          showSearch: true,
          resultField: 'records',
          labelField: 'label',
          valueField: 'value',
          optionFilterProp: 'label',
          placeholder: '请选择',
        };
      },
    },
    {
      field: 'factoryManger',
      component: 'Select',
      label: '工厂EHS负责人',
      slot: 'userAccount',
      required: true,
      colProps: {
        span: 24,
      }
    },
    {
      field: 'status',
      label: '状态',
      required: true,
      colProps: {
        span: 24,
      },
      defaultValue: 0,
      component: 'RadioGroup',
      componentProps: ({ formModel }) => {
        return {
          options: [
            { label: '启用', value: 0 },
            { label: '禁用', value: 1 },
          ],

        }

      },
    },
  ];
  const [registerModal, { openModal }] = useModal();
  const params = ref({ title: '', isUpdate: false, record: { id: '' } });
  const [registerInnerModal, { closeModal }] = useModalInner((data) => {
    // if (!data.isUpdate) return
    params.value = { ...data };
    console.log(data, 999);
    let obj = getFieldsValue()
    data.record.status = Number(data.record.status)
    setFieldsValue(data.record)
  });
  const [registerForm, { setProps, validate, getFieldsValue, setFieldsValue }] = useForm({
    labelWidth: 120,
    schemas,
    actionColOptions: {
      span: 24,
    },
  });
  const openAddModal = () => {
    openModal(true, {
      isUpdate: false,
      title: '新增企业档案',
    });
  }
  const handleEdit = (record: Recordable) => {
    openModal(true, {
      isUpdate: true,
      title: '编辑企业档案',
      record
    });
  }
  const handleSubmit = async () => {
    try {
      await validate()
      let fields = getFieldsValue()
      fields.factoryType = fields.factoryType.join(',')
      if (params.value.isUpdate) {
        await updateEnterpriseApi({ ...fields, id: params.value.record.id })
      } else {
        await addEnterpriseApi({ ...fields })
      }
      createMessage.success('保存成功')
      closeModal()
      emit('reloadTable')
    } catch (e) {

    }
  }
  return {
    openAddModal,
    registerModal,
    registerInnerModal,
    registerForm,
    handleSubmit,
    handleEdit,
    params,
    handlePopupScroll,
    handleFetch,
    handleChange,
    queryPageData,
  }
}