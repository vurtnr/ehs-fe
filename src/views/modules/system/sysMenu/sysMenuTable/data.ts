import { BasicColumn, FormSchema } from '/@/components/Table';
import { selectDictModelWithList } from '/@/api/common';
import { useI18n } from '/@/hooks/web/useI18n';
export const { t } = useI18n();

const isDir = (menuType: string) => menuType === 'dir';
const isMenu = (menuType: string) => menuType === 'menu';
const isButton = (menuType: string) => menuType === 'button';
const isLinkExternal = (linkExternal: string) => linkExternal === '0';
export const columns: BasicColumn[] = [
  {
    title: t('sysMenu.table.menuName'),
    dataIndex: 'menuName',
    width: 120,
  },
  {
    title: t('sysMenu.table.menuType'),
    dataIndex: 'menuType',
    helpMessage: t('sysMenu.table.menuType'),
    width: 110,
  },
  {
    title: t('sysMenu.table.sort'),
    dataIndex: 'sort',
    width: 80,
  },
  {
    title: t('sysMenu.table.status'),
    dataIndex: 'status',
    width: 80,
  },
  {
    title: t('sysMenu.table.icon'),
    dataIndex: 'icon',
    width: 50,
  },
  {
    title: t('sysMenu.table.visible'),
    dataIndex: 'visible',
    width: 80,
  },
  {
    title: t('sysMenu.table.keepalive'),
    dataIndex: 'keepalive',
    width: 80,
  },
  {
    title: t('sysMenu.table.routePath'),
    dataIndex: 'routePath',
    width: 120,
  },
  {
    title: t('sysMenu.table.component'),
    dataIndex: 'component',
    width: 200,
    align: 'left',
  },
  {
    title: t('sysMenu.table.permission'),
    dataIndex: 'permission',
    width: 180,
    align: 'left',
  },
  {
    title: t('sysMenu.table.linkExternal'),
    dataIndex: 'linkExternal',
    width: 95,
  },
  {
    title: t('sysMenu.table.frame'),
    dataIndex: 'frame',
    width: 90,
  },
  {
    title: t('sysMenu.table.linkUrl'),
    dataIndex: 'linkUrl',
    width: 120,
  },
  {
    title: t('sysMenu.table.remarks'),
    dataIndex: 'remarks',
  },
];

export const searchFormSchema: FormSchema[] = [
  {
    field: 'menuName',
    label: t('sysMenu.seach.label'),
    component: 'Input',
    componentProps: {
      placeholder: t('sysMenu.seach.placeholder'),
    },
  },
];

export const dataFormSchema: FormSchema[] = [
  {
    field: 'menuType',
    label: t('sysMenu.modalForm.menuType'),
    component: 'ApiRadioGroup',
    required: true,
    componentProps: {
      api: selectDictModelWithList,
      params: {
        dictCode: 'ehs_menu_type',
      },
      isBtn: true,
    },
    defaultValue: 'dir',
  },
  {
    field: 'menuName',
    label: t('sysMenu.modalForm.menuName'),
    component: 'Input',
    required: true,
    componentProps: {
      placeholder: t('sysMenu.modalForm.menuNamePla'),
      maxlength: 100,
    },
  },
  {
    field: 'parentId',
    label: t('sysMenu.modalForm.parentId'),
    component: 'TreeSelect',
    componentProps: {
      placeholder: t('sysMenu.modalForm.parentIdPla'),
      fieldNames: {
        label: 'name',
        key: 'id',
        value: 'id',
      },
      getPopupContainer: () => document.body,
    },
  },
  {
    field: 'sort',
    label: t('sysMenu.modalForm.sort'),
    component: 'InputNumber',
    required: true,
    defaultValue: '1',
    componentProps: {
      placeholder: t('sysMenu.modalForm.sortPla'),
      min: 1,
    },
  },
  {
    field: 'status',
    label: t('sysMenu.modalForm.status'),
    component: 'ApiRadioGroup',
    required: true,
    componentProps: {
      api: selectDictModelWithList,
      params: {
        dictCode: 'ehs_status',
      },
    },
    defaultValue: '0',
  },
  {
    label: t('sysMenu.modalForm.remarks'),
    field: 'remarks',
    component: 'InputTextArea',
    componentProps: {
      placeholder: t('sysMenu.modalForm.remarksPla'),
      maxlength: 500,
    },
  },
  {
    field: 'icon',
    label: t('sysMenu.modalForm.icon'),
    component: 'IconPicker',
    ifShow: ({ values }) => !isButton(values.menuType),
  },
  {
    field: 'visible',
    label: t('sysMenu.modalForm.visible'),
    component: 'ApiRadioGroup',
    required: true,
    componentProps: {
      api: selectDictModelWithList,
      params: {
        dictCode: 'ehs_visible',
      },
    },
    defaultValue: '0',
    ifShow: ({ values }) => isDir(values.menuType) || isMenu(values.menuType),
  },
  {
    field: 'routePath',
    label: t('sysMenu.modalForm.routePath'),
    component: 'Input',
    required: true,
    componentProps: {
      placeholder: t('sysMenu.modalForm.routePathPla'),
    },
    ifShow: ({ values }) => !isButton(values.menuType),
  },
  {
    field: 'component',
    label: t('sysMenu.modalForm.component'),
    component: 'Input',
    required: true,
    componentProps: {
      placeholder: t('sysMenu.modalForm.componentPla'),
    },
    ifShow: ({ values }) => isMenu(values.menuType) && !isLinkExternal(values.linkExternal),
  },
  {
    field: 'linkUrl',
    label: t('sysMenu.modalForm.linkUrl'),
    component: 'Input',
    required: true,
    componentProps: {
      placeholder: t('sysMenu.modalForm.linkUrlPla'),
    },
    ifShow: ({ values }) => isMenu(values.menuType) && isLinkExternal(values.linkExternal),
  },
  {
    field: 'keepalive',
    label: t('sysMenu.modalForm.keepalive'),
    component: 'ApiRadioGroup',
    required: true,
    componentProps: {
      api: selectDictModelWithList,
      params: {
        dictCode: 'ehs_keepalive',
      },
    },
    defaultValue: '0',
    ifShow: ({ values }) => isMenu(values.menuType),
  },
  {
    field: 'permission',
    label: t('sysMenu.modalForm.permission'),
    component: 'Input',
    required: true,
    componentProps: {
      placeholder: t('sysMenu.modalForm.permissionPla'),
    },
    ifShow: ({ values }) => isButton(values.menuType),
  },
  {
    field: 'linkExternal',
    label: t('sysMenu.modalForm.linkExternal'),
    component: 'ApiRadioGroup',
    required: true,
    componentProps: {
      api: selectDictModelWithList,
      params: {
        dictCode: 'ehs_link_external',
      },
    },
    defaultValue: '1',
    ifShow: ({ values }) => isMenu(values.menuType),
  },
  {
    field: 'frame',
    label: t('sysMenu.modalForm.frame'),
    component: 'ApiRadioGroup',
    required: true,
    componentProps: {
      api: selectDictModelWithList,
      params: {
        dictCode: 'ehs_frame',
      },
    },
    defaultValue: '0',
    ifShow: ({ values }) => isMenu(values.menuType) && isLinkExternal(values.linkExternal),
  },
];
