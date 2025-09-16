import { BasicColumn } from '/@/components/Table';
import { useI18n } from '/@/hooks/web/useI18n';
export const { t } = useI18n();
import type { Component } from 'vue';
export interface Imodal {
  title: string;
  isUpdate?: boolean;
  component: Component;
  width: number;
  okText: string;
  id: string;
}

export function getBasicColumns(): BasicColumn[] {
  return [
    {
      title: 'ID',
      dataIndex: 'id',
      defaultHidden: true,
    },
    // {
    //   title: t('user.table.employeeAccountOrMobile'),
    //   dataIndex: 'account',
    // },
    {
      title: t('user.table.employeeName'),
      dataIndex: 'realname',
    },
    // {
    //   title: t('user.table.sex'),
    //   dataIndex: 'sexName',
    // },
    {
      title: t('user.table.staffNumber'),
      dataIndex: 'staffNumber',
    },
    {
      title: t('user.table.email'),
      dataIndex: 'email',
    },
    {
      title: t('user.table.orgination'),
      dataIndex: 'orgNames',
    },
    {
      title: t('user.table.role'),
      dataIndex: 'roleName',
    },
    {
      title: t('user.table.updateTime'),
      dataIndex: 'updateTime',
    },
  ];
}
