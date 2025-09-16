import { useForm, FormSchema } from '/@/components/Form/index';
import { t } from '../data';
import { regexpChinaPhone, regexpEmail } from '/@/utils';
import { getRoleInfo } from '../service';
import { displayOrgTree } from '/@/api/modules/setUp/organization';
import { multiply } from 'lodash-es';
export const useUserInfo = () => {
  const [register, { validate, getFieldsValue, setFieldsValue, resetFields, clearValidate }] =
    useForm({
      labelWidth: 120,
      schemas: getFormSchemas(),
      showActionButtonGroup: false,
    });
  // 区号选择
  const handleChangeCountry = (value) => {
    setFieldsValue({ phoneLocationCode: value });
    value && clearValidate('phone');
  };
  //
  const handleChangePhone = (e) => {
    setFieldsValue({ phone: e.target.value });
    setFieldsValue({ account: e.target.value });

    e.target.value && clearValidate('phone');
  };

  // 用户新增、编辑表单
  function getFormSchemas(): FormSchema[] {
    return [
      // {
      //   field: 'phoneLocationCode',
      //   component: 'Select',
      //   label: t('user.modalForm.areaCode'),
      //   show: false,
      // },
      // {
      //   field: 'phone',
      //   component: 'Input',
      //   label: t('user.modalForm.phone'),
      //   // slot: 'phone',
      //   colProps: {
      //     span: 24,
      //   },
      //   componentProps: {
      //     disabled: true,
      //     onChange: (e) => {
      //       setFieldsValue({ account: e.target.value });
      //     },
      //   },
      //   rules: [
      //     {
      //       // required: true,
      //       // @ts-ignore
      //       // validator: async (rule, value) => {
      //       //   if (!value) {
      //       //     /* eslint-disable-next-line */
      //       //     return Promise.reject(t('user.modalForm.unNull'));
      //       //   }
      //       //   if (!regexpChinaPhone(value)) {
      //       //     return Promise.reject(t('user.modalForm.formatter'));
      //       //   } else {
      //       //     return Promise.resolve();
      //       //   }
      //       // },
      //       trigger: 'blur',
      //     },
      //   ],
      // },
      // {
      //   field: 'account',
      //   component: 'Input',
      //   label: t('user.modalForm.loginAccount'),
      //   componentProps: { disabled: true },
      //   colProps: {
      //     span: 24,
      //   },
      // },
      {
        field: 'realname',
        component: 'Input',
        required: true,
        label: t('user.modalForm.name'),
        componentProps: { disabled: true },

        colProps: {
          span: 24,
        },
      },
      // {
      //   field: 'sex',
      //   component: 'RadioGroup',
      //   label: t('user.modalForm.sex'),
      //   // required: true,
      //   colProps: {
      //     span: 8,
      //   },
      //   componentProps: {
      //     disabled: true,
      //     options: [
      //       {
      //         label: t('user.modalForm.man'),
      //         value: '1',
      //       },
      //       {
      //         label: t('user.modalForm.girl'),
      //         value: '2',
      //       },
      //     ],
      //   },
      // },
      {
        field: 'staffNumber',
        component: 'Input',
        label: t('user.modalForm.staffNumber'),
        componentProps: { disabled: true },
        colProps: {
          span: 24,
        },
      },
      {
        field: 'email',
        component: 'Input',
        label: t('user.modalForm.email'),
        colProps: {
          span: 24,
        },
        componentProps: { disabled: true },
        rules: [
          // {
          //   validator(_, value) {
          //     return new Promise((resolve, reject) => {
          //       if (regexpEmail(value) || !value) {
          //         resolve();
          //       } else {
          //         reject(t('user.modalForm.emailInput'));
          //       }
          //     });
          //   },
          // },
        ],
      },
      {
        field: 'roleIds',
        component: 'ApiSelect',
        label: t('user.modalForm.role'),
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
      label: t('user.modalForm.organization'),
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
      // {
      //   field: 'org',
      //   component: 'Input',
      //   label: t('user.modalForm.stationAuthority'),
      //   slot: 'station',
      //   colProps: {
      //     span: 24,
      //   },
      // },
    ];

  }
  return {
    register,
    validate,
    getFieldsValue,
    setFieldsValue,
    resetFields,
    clearValidate,
    handleChangeCountry,
    handleChangePhone,
  };
};
