import { BasicColumn, FormSchema } from '/@/components/Table';
import { fetchList } from '/@/api/modules/system/sysRoleApi';
import { fetchList as fetachUserList } from '/@/api/modules/system/sysUserApi';
import { displayOrgTree } from '/@/api/modules/setUp/organization';
import { useI18n } from '/@/hooks/web/useI18n';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { getAuthCache, setAuthCache } from '/@/utils/auth';
import { USER_INFO_KEY } from '/@/enums/cacheEnum';
import { ref } from 'vue';
export const { t } = useI18n();
const keyword = ref<string>('');
const options = ref([
    {label:'所有组织',value: 1},
    {label:'所在组织',value: 3},
    {label:'所在组织及下级组织',value: 4},
    {label:'仅自己',value: 5},
    {label:'自定义数据权限',value: 2},
  ])
export const columns: BasicColumn[] = [
  {
    title: t('sysRole.table.roleName'),
    dataIndex: 'roleName',
    align: 'left',
  },
  {
    title: t('sysRole.table.remarks'),
    dataIndex: 'remarks',
    align: 'left',
  },
  {
    title: t('sysRole.table.roleCode'),
    dataIndex: 'roleCode',
    align: 'left',
  },
  {
    title: t('sysRole.table.org'),
    dataIndex: 'orgName',
    align: 'left',
  },
  {
    title: t('sysRole.table.status'),
    dataIndex: 'status',
  },
  {
    //新增人数回显字段
    title: t('sysRole.table.num'),
    dataIndex: 'count',
  },
  {
    title: t('sysRole.table.createTime'),
    dataIndex: 'createTime',
  },
  {
    title: t('sysRole.table.updateTime'),
    dataIndex: 'updateTime',
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'roleName',
    label: t('sysRole.seach.roleName'),
    component: 'AutoComplete',
    componentProps: {
      placeholder: t('sysRole.seach.roleNameInput'),
    },
  },
  {
    field: 'roleCode',
    label: t('sysRole.seach.roleCode'),
    component: 'AutoComplete',
    componentProps: {
      placeholder: t('sysRole.seach.roleCodeInput'),
    },
  },
  {
    field: 'status',
    label: t('sysRole.seach.status'),
    component: 'Select',
    componentProps: {
      placeholder: t('sysRole.seach.statusInput'),
      options: [
        { label: '正常', value: '0' },
        { label: '停用', value: '1' },
      ]
    },
  },
];

export const dataFormSchema: FormSchema[] = [
  {
    field: 'roleName',
    label: t('sysRole.modalForm.roleName'),
    component: 'Input',
    required: true,
    componentProps: {
      placeholder: t('sysRole.modalForm.roleNameInput'),
      maxlength: 100,
    },
  },
  {
    field: 'roleCode',
    label: t('sysRole.modalForm.roleCode'),
    component: 'Input',
    required: true,
    slot: 'roleCode',
    componentProps: {
      placeholder: t('sysRole.modalForm.roleCodeInput'),
      maxlength: 100,
    },
  },
  {
    field: 'orgId',
    component: 'ApiSelect',
    label: t('user.modalForm.organization'),
    required: true,
    componentProps: {
      fieldNames: {
        label: 'orgName',
        value: 'orgId',
      },
      api: async () => {
        let res = (await getAuthCache(USER_INFO_KEY)) as { orgRole: [{ orgType: 1 }] }
        // console.log(res,88);
        let filterRes = res.orgRole.filter(item => item.orgType == 1)
        return filterRes
      }
    },
    colProps: {
      span: 24,
    },
  },
  {
    field: 'remarks',
    label: t('sysRole.modalForm.remarks'),
    component: 'Input',
    componentProps: {
      placeholder: t('sysRole.modalForm.remarksInput'),
      maxlength: 200,
    },
  },
  // {
  //   field: 'roleCode',
  //   label: t('sysRole.modalForm.roleCode'),
  //   component: 'Input',
  //   required: true,
  //   slot: 'roleCode',
  //   componentProps: {
  //     placeholder: t('sysRole.modalForm.roleCodeInput'),
  //     maxlength: 100,
  //   },
  // },
  {
    field: 'allocationRole',
    component: 'RadioButtonGroup',
    label: '分配权限',
    defaultValue: '1',
    componentProps: ({formActionType}) => {
      return {
        options: [
          {
            label: '功能权限',
            value: '1',
          },
          {
            label: '数据权限',
            value: '2',
          },
        ]
      }

    },
  },
  {
    field: 'menus',
    label: t('sysRole.modalForm.menu'),
    slot: 'menus',
    component: 'Input',
    ifShow: ({ values }) => {
      return values.allocationRole === '1';
    },
  },
  {
    field: 'dataScope',
    label:' ',
    component: 'RadioGroup',
    componentProps: ({formModel})=>{
      return {
        options:options.value, 
      }
    },
    ifShow: ({ values }) => {
      return values.allocationRole === '2';
    },
  },
  {
    field: 'dataQx',
    label: t('sysRole.modalForm.dataQx'),
    slot: 'dataQx',
    component: 'Input',
    ifShow: ({ values }) => {
      return values.allocationRole === '2' && values.dataScope === 2;
    },
  }
];

export const allocationFormSchema: FormSchema[] = [
  {
    field: 'roleId',
    label: t('sysRole.modalForm.roleName'),
    component: 'ApiSelect',
    colProps: {
      span: 15,
    },
    rules: [{ required: true, trigger: 'blur', type: 'number' }],
    componentProps: () => {
      return {
        api: async () => {
          // 需要一个查询所有角色及其id的接口
          const res = await fetchList({ size: 1000 });
          const option = res?.records.map((item) => {
            return {
              label: item.roleName,
              value: item.id,
            };
          });
          return Promise.resolve(option);
        },
        immediate: true,
        placeholder: t('sysRole.modalForm.roleNameAllocation'),
      };
    },
  },
  {
    field: 'staffNumbers',
    label: t(''),
    component: 'ApiTransfer',
    colProps: {
      span: 24,
    },
    rules: [
      {
        required: true,
        trigger: 'blur',
        type: 'array',
      },
    ],
    componentProps: () => {
      return {
        showSearch: true,
        api: async (params: Recordable<any>) => {
          const res = await getEhsEmpData(params);
          const option = res?.map((item) => {
            return {
              title: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
              key: item.emplid + '-' + item.name + (item.dept ? '-' + item.dept : ''),
            };
          });
          return Promise.resolve(option);
        },
        params: {
          req: keyword.value,
        },
        alwaysLoad: true,
        onSearch: (direction: 'left' | 'right', value: string) => {
          console.log(direction, value);
          if (direction === 'left') {
            console.log('GGGGGGGGGGGGGG');
            keyword.value = value;
          } else {
            return;
          }
        },
        mode: 'multiple',
        immediate: true,
        listStyle: {
          width: '50%',
          height: '400px',
        },
        titles: ['', '项已选择'],
        locale: {
          itemUnit: `  `,
          itemsUnit: '  ',
          notFoundContent: '列表为空',
          searchPlaceholder: '请输入搜索内容',
        },
        showSelectAll: true,
        oneWay: true,
      };
    },
  },
];

export function close() {
  keyword.value = '';
}

// Table 配置参数
export const useTableObj = {
  title: t('sysRole.table.roleList'),
  api: fetchList,
  afterFetch: (response) => {
    response.map(item => {
      if (item.isSystem == 1) {//系统预置角色
        item.orgName = ''
      } else {
        item.orgName = item.orgInfo.orgName
      }
    })
    return response
  },
  rowKey: 'id',
  columns,
  formConfig: {
    baseColProps: { sm: 24, lg: 6 },
    labelWidth: 90,
    schemas: searchFormSchema,
    autoSubmitOnEnter: true,
    resetButtonOptions: {
      preIcon: 'ant-design:delete-outlined',
    },
    submitButtonOptions: {
      preIcon: 'ant-design:search-outlined',
    },
  },
  showIndexColumn: false,
  useSearchForm: true,
  bordered: true,
  actionColumn: {
    auth: [
      'system:sysRole:assignMenu',
      'system:sysRole:updateSysRole',
      'system:sysRole:removeSysRole',
    ],
    width: '260px',
    title: t('sysRole.table.manage'),
    dataIndex: 'action',
  },
};
// 管理账号model的form
export const manageModelForm = (setOrganizeInfo, updateAccount): FormSchema[] => {
  return [
    {
      field: 'roleIds',
      component: 'ApiSelect',
      label: '角色名称',
      required: true,
      colProps: {
        span: 24,
      },
      componentProps: ({ formModel }) => {
        return {
          api: fetchList,
          apiSearch: {
            show: true,
            searchName: 'roleName',
            emptySearch: true
          },
          params: {
            pageNum: 1,
            pageSize: 1000,
          },
          showSearch: true,
          resultField: 'records',
          labelField: 'roleName',
          valueField: 'id',
          optionFilterProp: 'label',
          placeholder: '请选择',
        };
      },
    },
    {
      field: 'userIdList',
      component: 'Select',
      label: '员工账号',
      slot: 'userAccount',
      required: true,
      colProps: {
        span: 24,
      },
      componentProps: {
        maxTagCount: 10
      }

    },
    {
      field: 'orgIds',
      component: 'ApiTreeSelect',
      label: '归属组织',
      colProps: {
        span: 24,
      },
      componentProps: () => {
        return {
          placeholder: '请选择',
          api: displayOrgTree,
          fieldNames: {
            label: 'name',
            value: 'id',
            children: 'children',
          },
          // onChange: (e, v, item) => {
          //   if (e && v) {
          //     setOrganizeInfo(item);
          //   }
          // },
        };
      },
    },
  ];
}
export type UserAccounetype = {
  id: string | number,
  realname: string
}