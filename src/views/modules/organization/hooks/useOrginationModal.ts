import { FormSchema, useForm } from '/@/components/Form';
import { BasicModal, useModalInner } from '/@/components/Modal';
import { BuFields, JdFields, CqFields, CjFields, FieldToValue } from '../data'
import { fetchList as fetachUserList } from '/@/api/modules/system/sysUserApi';
import {selectOrgApi} from '/@/views/modules/enterpriseFiles/service'
import { addOrgNode } from '/@/api/modules/setUp/organization';
import { useMessage } from '/@/hooks/web/useMessage';
import { useSelectStore } from '../store';
import { ref } from 'vue'
const modalTitle = ref('添加组织')
const [register, { closeModal, setModalProps }] = useModalInner();
const {createMessage} = useMessage()
export function useOrginationModal() {
    const selectStore = useSelectStore();
    let sjzzList = ref<Recordable[]>([])
    let queryPageData = ref<Recordable[]>([])
    let currentSearch = ''  //当前搜索
    let currentPage = 1;    //第一页
    let totalPages = 100;    //员工账号列表总共多少页数
    let timeout;
    const fetch = (searchVal?: string) => {
        if (timeout) {
            clearTimeout(timeout)
            timeout = null;
        }
        currentSearch = searchVal || ''
        currentPage = 1
        timeout = setTimeout(() => {
            fetachUserList({ current: currentPage, size: '10', realname: currentSearch }).then(res => {
                totalPages = res.pages
                let data: Recordable[] = []
                res.records.forEach(val => {
                    data.push({
                        value: val.staffNumber,
                        label:`${val.realname}-${val.staffNumber}-${val.dept}`,
                        email: val.email,
                        staffNumbers: val.staffNumber
                    })
                })
                queryPageData.value = data

            })
        }, 1000)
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
            fetachUserList({ current: currentPage, size: '10', realname: currentSearch }).then(res => {
                // console.log(res,9090);
                totalPages = res.pages
                let data: Recordable[] = []

                res.records.forEach(val => {
                    data.push({
                        value: val.staffNumber,
                        label:`${val.realname}-${val.staffNumber}-${val.dept}`,
                        email: val.email,
                        staffNumbers: val.staffNumber,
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
        if (!e || (e && e.length == 0)) {
            fetch()
        }
    }
    const FormSchemas: Array<FormSchema> = [
        {
            field: 'type',
            label: '组织类型',
            required: true,
            colProps: {
                span: 24,
            },
            defaultValue: 1,
            component: 'RadioGroup',
            componentProps: ({ formModel }) => {
                return {
                    options: [
                        { label: '事业部/产品线', value: 1 },
                        { label: '制造基地', value: 2 },
                        { label: '厂区', value: 3 },
                        { label: '车间', value: 4 },
                    ],
                    onChange: (e) => {
                        // console.log(formModel,formModel.type,e.target.value);
                        for (let key in FieldToValue) {
                            if (key == e.target.value) {
                                // console.log(window[key],key,BuFields);
                                for (let field in FieldToValue[key]) {
                                    let item = FieldToValue[key][field]
                                    updateSchema({
                                        field,
                                        // show: item == 'true',
                                        required:item == 'true'
                                    });
                                }
                            }
                        }
                        
                        setFieldsValue({name:'',sjzzmc:''})
                    }

                }

            },
        },
        {
            field: 'name',
            label: '组织名称',
            required: true,
            colProps: {
                span: 13,
            },
            component: 'Input',
            componentProps: {
                maxlength: 10,
            },
        },
        {
            field: 'sjzzmc',
            label: '上级组织',
            required: true,
            colProps: {
                span: 13,
            },
            component: 'ApiSelect',
            componentProps: ({formModel})=>{
                return {
                    api: async ()=>{
                        let res = await selectOrgApi({
                            orgType: formModel.type - 1,
                            parentId: 0
                        })
                        sjzzList.value = res
                        return res
                    },
                    resultField: 'data',
                    labelField: 'orgName',
                    valueField: 'id',
                }
            },
        },
        {
            field: 'status',
            label: '状态',
            required: true,
            colProps: {
                span: 13,
            },
            defaultValue:0,
            component: 'RadioGroup',
            componentProps: {
                options: [
                    { label: '启用', value: 0 },
                    { label: '禁用', value: 1 },
                ],
            },
        },
        {
            field: 'BuGly',
            label: 'BU 管理员',
            required: true,
            colProps: {
                span: 13,
            },
            slot: 'userAccount',
            component: 'Input',
            ifShow: ({values})=>{
                return values.type == 1
            }
        },
        {
            field: 'BuFzr',
            label: ' BU 负责人',
            required: true,
            colProps: {
                span: 13,
            },
            component: 'Input',
            slot: 'userAccount',
            ifShow: ({values})=>{
                return values.type == 1
            }
        },
        {
            field: 'BuEhsFzr',
            label: 'BU EHS负责人',
            required: true,
            colProps: {
                span: 13,
            },
            component: 'Input',
            slot: 'userAccount',
            ifShow: ({values})=>{
                return values.type == 1
            }
        },
        {
            field: 'BuHrFzr',
            label: 'BU HR负责人',
            required: true,
            colProps: {
                span: 13,
            },
            component: 'Input',
            slot: 'userAccount',
            ifShow: ({values})=>{
                return values.type == 1
            }
        },
        {
            field: 'jdEhsFzr',
            label: '基地EHS负责人',
            required: true,
            colProps: {
                span: 13,
            },
            component: 'Input',
            slot: 'userAccount',
            ifShow: ({values})=>{
                return values.type == 2
            }
        },
        {
            field: 'jdFzr',
            label: '基地负责人',
            required: true,
            colProps: {
                span: 13,
            },
            component: 'Input',
            slot: 'userAccount',
            ifShow: ({values})=>{
                return values.type == 2
            }
        },
        {
            field: 'jdHrFzr',
            label: '基地HR负责人',
            required: true,
            colProps: {
                span: 13,
            },
            component: 'Input',
            slot: 'userAccount',
            ifShow: ({values})=>{
                return values.type == 2
            }
        },
        {
            field: 'sysEhsFpr',
            label: '系统EHS分配人',
            required: true,
            colProps: {
                span: 13,
            },
            component: 'Input',
            slot: 'userAccount',
            ifShow: ({values})=>{
                return values.type == 3
            }
        },
    ];
    const [registerForm, { updateSchema, getFieldsValue, setFieldsValue, validateFields,validate, setProps }] = useForm({
        labelWidth: 120,
        schemas: FormSchemas,
        showActionButtonGroup: false,
    });
    const handleSubmit = async () => {
        let res = await validateFields()
        console.log(res,122);
        let sjzzObj = sjzzList.value.find(item=>item.id == res.sjzzmc) as Recordable
        let params = {
          nodeId: sjzzObj.id,
          parentId: sjzzObj.parentId || '0',
          orgName: res.name,
          orgType: Number(sjzzObj.orgType) + 1 + '' as string,
        };
        switch (res.type) {
            //新增事业部/产品线
            case 1:
                let {BuGly,BuFzr,BuEhsFzr,BuHrFzr} = res
                params['orgUserTypeDTOList'] = [
                    { staffNumber: BuGly.join(','), type: '1' },
                    { staffNumber: BuFzr.join(','), type: '22' },
                    { staffNumber: BuEhsFzr.join(','), type: '23' },
                    { staffNumber: BuHrFzr.join(','), type: '24' },
                ];
                break;
            //新增制造基地
            case 2:
                let {jdEhsFzr,jdFzr,jdHrFzr} = res
                params['orgUserTypeDTOList'] = [
                    { staffNumber: jdEhsFzr.join(','), type: '3' },
                    { staffNumber: jdFzr.join(','), type: '2' },
                    { staffNumber: jdHrFzr.join(','), type: '5' },
                ];
                break;
            //厂区
            case 3:
                params['orgUserTypeDTOList'] = [
                    // { staffNumber: res.EHSvalues, type: '3' },
                    { staffNumber: res.sysEhsFpr.join(','), type: '4' },
                ];
                break;
            //车间
            default:
                break;
            
        }
        const msg = await addOrgNode(params);
        if (msg === '节点新增失败！' || msg === '该名称已存在！') {
            createMessage.error(msg);
            return;
        }
        await selectStore.getTree();
        createMessage.success('新建成功!');
        closeModal()
    }
    return {
        modalTitle,
        register,
        handleSubmit,
        registerForm,
        queryPageData,
        handleChange,
        handleFetch,
        handlePopupScroll
    }
}