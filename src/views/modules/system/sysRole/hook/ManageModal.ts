import { useMessage } from '/@/hooks/web/useMessage';
import { useForm } from '/@/components/Form';
import { manageModelForm} from '../data';
// import { addRoleAccount } from '../service';
import { nextTick, ref } from 'vue';
import {manageUserApi,getDetail} from '/@/api/modules/system/sysRoleApi'
import { fetchList as fetachUserList} from '/@/api/modules/system/sysUserApi';
interface treeClickObjType {
    id?:string,
    infoId?:string,
    title:string,
    value:string,
    children?:treeClickObjType
}
export function useInnerModel(emit,closeModal) {
  const { createMessage } = useMessage();
  let title = ref('')
  let treeClickObj = ref<treeClickObjType>({
    title:'',
    value:''
  })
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
            value:`${val.realname}-${val.staffNumber}-${val.dept?val.dept:''}`,
            label:`${val.realname}-${val.staffNumber}-${val.dept?val.dept:''}`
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
            value:`${val.realname}-${val.staffNumber}-${val.dept?val.dept:''}`,
            label:`${val.realname}-${val.staffNumber}-${val.dept?val.dept:''}`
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

  /**
   * 拿到modal弹框内当前点击的组织信息
   *
   * @param {*} item 
   */
  const setOrganizeInfo = (item) => {
    if (item.triggerNode.props.title) {
        treeClickObj.value = item.triggerNode.props
    }
  };
  /**
   * 更新账号信息
   *
   * @param {*} item 
   */
  const updateAccount = (item) => {
    if(Object.keys(item).length >0){
      let userIds = (item.userRoleVOS || []).filter(v=>v.staffNumber!='').map(v=>v.staffNumber)
      setFieldsValue({
          userIds,
      })
    }
  };
  
  const getAccountApi = async(roleId) => {
    return await getDetail({current:1,size:100,id:roleId})
  }
  
  /**
   * 设置初始表单值
   *
   * @param {*} data 
   */
  const onDataReceive = async(data) => {
    // 有值说明是编辑
    console.log(data,998);
    if(!data.record.id)return
    let accountRes = await getAccountApi(data.record.id)
    let accountList = []
    if(accountRes.records && accountRes.records.length){
      accountList = accountRes.records.map(val=>`${val.realname}-${val.staffNumber}-${val.deptName?val.deptName:''}`)
    }
    // console.log(accountList,987);
    
    if(Object.keys(data.record).length >0){
      let record = data.record
      setFieldsValue({
        roleIds:record.id,
        userIdList:accountList,
        orgIds:record.orgInfo.id
      })
    }
    title.value = data.title
  };
  // 关闭弹框
  const handleCancel = ()=>{
      closeModal()
      resetFields()
      console.log('ok')
  }
  // 保存--编辑or新增
  const handleSubmit = async()=> {
    try{
      await validate()
      const res = getFieldsValue();
      let userIdList = res.userIdList.map(item=>item.split('-')[1])
      let params = {
        userIdList,
        roleIds:[res.roleIds],
        orgIds:[res.orgIds]
      }
      // console.log(res,999);
      await manageUserApi(params)
      console.log('=====')
      handleCancel()
      // console.log('treeClickObj.value=>',treeClickObj.value)
      // // 集团
      // if(!treeClickObj.value.id && !treeClickObj.value.infoId){
      //   params = {...params,infoId:0,deptId:0}
      // }else{
      //     if(treeClickObj.value.infoId){
      //       params.infoId = treeClickObj.value.infoId
      //       // params.deptId = 0
      //     }
      //     if(treeClickObj.value.id){
      //       params.deptId = treeClickObj.value.id
      //     }
      // }
      // addRoleAccount(params)
      createMessage.success('保存成功！')
      emit('success')
    }catch(e) {
      console.log(e,888);
      
        // createMessage.error(e)
    }
  }
   const [registerForm, { setFieldsValue,getFieldsValue,validate,resetFields,clearValidate}] = useForm({
    labelWidth: 120,
    schemas:manageModelForm(setOrganizeInfo,updateAccount),
    showActionButtonGroup: false,
    actionColOptions: {
      span: 24,
    }
  });
  return{
    title,
    registerForm,
    handleCancel,
    handleSubmit,
    onDataReceive,
    queryPageData,
    handlePopupScroll,
    handleChange,
    handleFetch
  }
}
