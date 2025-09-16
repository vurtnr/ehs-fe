import { nextTick, ref } from 'vue';
import { FormSchema, useForm } from '/@/components/Form';
import { useI18n } from '/@/hooks/web/useI18n';
import { useSelectStore } from '../store';
import { useModalInner } from '/@/components/Modal';
import { addOrgNode, getEhsEmpData } from '/@/api/modules/setUp/organization';
import { fetchList as fetachUserList} from '/@/api/modules/system/sysUserApi';
import { useMessage } from '/@/hooks/web/useMessage';
export function useOrgModal(emit: any) {
  const selectStore = useSelectStore();
  const { createMessage } = useMessage();
  const { t } = useI18n();
  const modalTitle = ref<string>('');
  const parentType = ref<string>('');
  const keyword = ref<string>('');
  const keyword_1 = ref<string>('');
  const key = ref<string>('');
  const keywordHRBase = ref<string>('');
  interface parentType {
    key: string;
    title: string;
    children?: Array<parentType>;
  }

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
              value:val.staffNumber,
              label:`${val.realname}-${val.staffNumber}-${val.dept}`,
              staffNumbers: val.staffNumber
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
              value:val.staffNumber,
              label:`${val.realname}-${val.staffNumber}-${val.dept}`,
              staffNumbers: val.staffNumber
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
      console.log(e,9999);
      
      if(!e || (e&&e.length==0))fetch()
    }

  const [register] = useModalInner((data: { key: string; parentType: string }) => {
    parentType.value = data.parentType;
    key.value = data.key;
    // console.log(parentType.value);
    if(data.parentType === '0'){
      modalTitle.value = `${t('organization.title.addBu')}`;
      updateSchema({
        field: 'Name',
        label: 'BU名称',
      });
    }
    else if (data.parentType === '1') {
      modalTitle.value = `${t('organization.title.addBase')}`;
      updateSchema({
        field: 'Name',
        label: '基地名称',
      });
    } else if (data.parentType === '2') {
      modalTitle.value = `${t('organization.title.addFactory')}`;
      updateSchema({
        field: 'Name',
        label: '厂区名称',
      });
    } else if (data.parentType === '3') {
      modalTitle.value = `${t('organization.title.addWorkshop')}`;
      updateSchema({
        field: 'Name',
        label: '车间名称',
      });
    }

    updateSchema({
      field: 'BUmanager',
      ifShow: data.parentType === '0' ? true : false,
    });
    updateSchema({
      field: 'BUfzr',
      ifShow: data.parentType === '0' ? true : false,
    });
    updateSchema({
      field: 'BUEHSfzr',
      ifShow: data.parentType === '0' ? true : false,
    });
    updateSchema({
      field: 'BUHRfzr',
      ifShow: data.parentType === '0' ? true : false,
    });

    updateSchema({
      field: 'EHSvalues',
      ifShow: data.parentType === '1' ? true : false,
    });
    updateSchema({
      field: 'values',
      ifShow: (data.parentType === '1' || data.parentType === '2') ? true : false,
      label: data.parentType === '1' ? '基地负责人' : '系统EHS分配人',
    });
    updateSchema({
      field: 'HRresponBase',
      ifShow: data.parentType === '1' ? true : false,
    });
  });
  const FormSchemas: Array<FormSchema> = [
    {
      field: 'Name',
      label: '基地名称',
      required: true,
      colProps: {
        span: 13,
      },
      component: 'Input',
      componentProps: {
        maxlength: 10,
        style: {
          // width: '80%',
        },
      },
    },
    {
      field: 'BUmanager',
      label: 'BU管理员',
      rules: [{ required: true, trigger: 'blur', type: 'array' }],
      colProps: {
        span: 13,
      },
      slot: 'userAccount',
      component: 'ApiSelect',
    },
    {
      field: 'BUfzr',
      label: 'BU负责人',
      rules: [{ required: true, trigger: 'blur', type: 'array' }],
      colProps: {
        span: 13,
      },
      slot: 'userAccount',
      component: 'ApiSelect',
    },
    {
      field: 'BUEHSfzr',
      label: 'BU EHS负责人',
      rules: [{ required: true, trigger: 'blur', type: 'array' }],
      colProps: {
        span: 13,
      },
      slot: 'userAccount',
      component: 'ApiSelect',
    },
    {
      field: 'BUHRfzr',
      label: 'BU HR负责人',
      rules: [{ required: true, trigger: 'blur', type: 'array' }],
      colProps: {
        span: 13,
      },
      slot: 'userAccount',
      component: 'ApiSelect',
    },
    {
      field: 'EHSvalues',
      label: '基地EHS负责人',
      rules: [{ required: true, trigger: 'blur', type: 'array' }],
      colProps: {
        span: 13,
      },
      slot: 'userAccount',
      component: 'ApiSelect',
    },
    {
      field: 'values',
      label: '基地负责人',
      rules: [{ required: true, trigger: 'blur', type: 'array' }],
      colProps: {
        span: 13,
      },
      slot: 'userAccount',
      component: 'ApiSelect',
    },
    {
      label: '基地HR负责人',
      field: 'HRresponBase',
      colProps: {
        span: 13,
      },
      rules: [
        {
          required: true,
          trigger: 'blur',
          type: 'array',
        },
      ],
      slot: 'userAccount',
      component: 'ApiSelect',
    },
  ];
  const addNode = async (key, list, res) => {
    // console.log(key,list,res)
    for (let i = 0; i < list.length; i++) {
      const node = list[i];
      // console.log(node);
      if (node?.id === key) {
        const newKey = `${key}-${node?.children?.length || 0}`;
        // 如果没有children就新建一个children
        if (!node?.children?.length) {
          (node as parentType).children = [];
        }
        let params = {
          nodeId: node.id,
          parentId: node.parentId,
          orgName: res.Name,
          orgType: Number(node.orgType) + 1 + '' as string,
        };
        if((node.orgType as string) === '0'){
          const {BUmanager,BUfzr,BUEHSfzr,BUHRfzr} = res
          params['orgUserTypeDTOList'] = [
            { staffNumber: BUmanager.join(','), type: '1' },
            { staffNumber: BUfzr.join(','), type: '22' },
            { staffNumber: BUEHSfzr.join(','), type: '23' },
            { staffNumber: BUHRfzr.join(','), type: '24' },
          ];
        }
        else if ((node.orgType as string) === '1') {
          const list_type3 = res.EHSvalues
          const list_type2 = res.values
          const list_type5 = res.HRresponBase
          params['orgUserTypeDTOList'] = [
            { staffNumber: list_type3.join(','), type: '3' },
            { staffNumber: list_type2.join(','), type: '2' },
            { staffNumber: list_type5.join(','), type: '5' },
          ];
        } else if ((node.orgType as string) === '2') {
          const list_type4 = res.values
          params['orgUserTypeDTOList'] = [
            // { staffNumber: res.EHSvalues, type: '3' },
            { staffNumber: list_type4.join(','), type: '4' },
          ];
        }
        console.log(params);
        const msg = await addOrgNode(params);
        if (msg === '节点新增失败！' || msg === '该名称已存在！') {
          createMessage.error(msg);
          return;
        }
        await selectStore.getTree();
        createMessage.success('新建成功!');
        emit('closeModal');
        break;
      } else {
        // 没找到对应的key 拿children去递归
        if (node.children) {
          addNode(key, node.children, res);
        }
      }
    }
  };
  const [registerForm, { updateSchema, getFieldsValue, validateFields }] = useForm({
    labelWidth: 120,
    schemas: FormSchemas,
    showActionButtonGroup: false,
  });
  const submit = async () => {
    await validateFields();
    const res = getFieldsValue();
    await nextTick();
    addNode(key.value, selectStore.treeData, res);
  };
  const cancel = () => {
    keyword.value = '';
    keyword_1.value = '';
    emit('closeModal');
  };
  return {
    getFieldsValue,
    register,
    registerForm,
    modalTitle,
    t,
    submit,
    cancel,
    queryPageData,
    handlePopupScroll,
    handleChange,
    handleFetch
  };
}
