import { FormSchema } from '/@/components/Form/index';
import { useI18n } from '/@/hooks/web/useI18n';
export const { t } = useI18n();

export const schemas: FormSchema[] = [
  {
    field: 'divider-basic',
    component: 'Divider',
    label: t('password.form.title'),
    colProps: {
      span: 24,
    },
  },
  {
    field: 'id',
    component: 'Input',
    label: 'ID',
    show: false,
  },
  {
    field: 'passwdMin',
    component: 'InputNumber',
    required: true,
    label: t('password.form.minLength'),
    componentProps: {
      min: 6,
      max: 12,
      style: {
        width: '200px',
      },
    },
    colProps: {
      span: 24,
    },
  },
  {
    field: 'passwdPolicy',
    component: 'CheckboxGroup',
    label: t('password.form.must'),
    colProps: {
      span: 24,
    },
    componentProps: {
      options: [
        {
          label: t('password.form.capital'),
          value: '0',
        },
        {
          label: t('password.form.number'),
          value: '1',
        },
        {
          label: t('password.form.specialCharacter'),
          value: '2',
        },
      ],
    },
    rules: [{ required: true }],
  },
];
