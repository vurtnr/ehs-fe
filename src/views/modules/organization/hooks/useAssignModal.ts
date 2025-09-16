import { FormSchema, useForm } from '/@/components/Form';
import { useModalInner } from '/@/components/Modal';
import { displayOrgTree } from '/@/api/modules/setUp/organization';
import {getRoleInfo} from '/@/views/sys/user/service'
import { fetchList as fetachUserList} from '/@/api/modules/system/sysUserApi';
import {manageUserApi} from '/@/api/modules/system/sysRoleApi'
import { useMessage } from '/@/hooks/web/useMessage';
import {ref} from 'vue'
const modalTitle = '分配人员'
const {createMessage} = useMessage()
const [register, { closeModal, setModalProps }] = useModalInner();

export function useAssignModal() {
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
                label:`${val.realname}-${val.staffNumber}-${val.dept}`,
                email:val.email,
                staffNumbers:val.staffNumber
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
                label:`${val.realname}-${val.staffNumber}-${val.dept}`,
                email:val.email,
                staffNumbers:val.staffNumber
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
        if(!e || (e&&e.length==0)){
            setFieldsValue({staffNumbers:'',email:''})
            fetch()
        }else{
            let filterRes = queryPageData.value.find(item=>item.value == e) as {staffNumbers:'',email:''}
            console.log(filterRes);
            let {staffNumbers,email} = filterRes
            setFieldsValue({staffNumbers,email})
        }
      }
    const FormSchemas: Array<FormSchema> = [
        {
            field: 'userIdList',
            label: '姓名',
            required: true,
            colProps: {
                span: 24,
            },
            slot: 'userAccount',
            component: 'Input',
        },
        {
            field: 'staffNumbers',
            label: '工号',
            required: true,
            colProps: {
                span: 24,
            },
            component: 'Input',
            componentProps:({formModel})=>{
                return {
                    disabled:true
                }
            }
        },
        {
            field: 'email',
            label: '邮箱',
            required: true,
            colProps: {
                span: 24,
            },
            component: 'Input',
            componentProps:({formModel})=>{
                return {
                    disabled:true
                }
            }
        },
        {
                field: 'roleIds',
                component: 'ApiSelect',
                label: '用户角色',
                required: true,
                componentProps: {
                  mode: "multiple",
                  api: getRoleInfo,
                  resultField: 'data',
                  labelField: 'roleName',
                  valueField: 'id',
                  onChange: (e) => {
                    if (e) {
                      clearValidate('roleIds');
                    }
                  },
                },
                colProps: {
                  span: 24,
                },
              },
        {
              field: 'orgIds',
              component: 'ApiTreeSelect',
              label: '所属组织',
              // required: true,
              componentProps: {
                fieldNames:{
                  label:'name',
                  value:'id',
                  children:'children'
                },
                treeCheckable:true,
                showCheckedStrategy:'SHOW_PARENT',
                maxTagCount:5,
                api:displayOrgTree
              },
              colProps: {
                span: 24,
              },
            },
      
    ];
    const [registerForm, { updateSchema, getFieldsValue,setFieldsValue, clearValidate,validateFields, setProps }] = useForm({
        labelWidth: 120,
        schemas: FormSchemas,
        showActionButtonGroup: false,
    });

    const handleSubmit = async() => {
        let values = await validateFields()
        console.log(values,999);
        let {orgIds,roleIds,userIdList} = values
        let fields = {
            orgIds,
            roleIds,
            userIdList:[userIdList.split('-')[1]]
        }
        await manageUserApi(fields)
        createMessage.success('分配人员成功！')
        closeModal()
    }
    return {
        modalTitle,
        register,
        registerForm,
        handleSubmit,
        queryPageData,handlePopupScroll,handleChange,handleFetch
    }
}