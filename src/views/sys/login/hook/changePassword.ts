import { ref, toRaw, computed } from 'vue';
import { t } from '../data';
import { changePasswd, queryCorpPasswdPolicy } from '../service';
import { useMessage } from '/@/hooks/web/useMessage';
import { useUserStore } from '/@/store/modules/user';
import { useForm, FormSchema } from '/@/components/Form/index';
import type { UserInfo } from '/#/store';
const { createMessage } = useMessage();
const userStore = useUserStore();
export const useChangePsw = () => {
  const loading = ref(false);
  const verification = ref<string>();
  const changePasswordRef = ref();
  const userinfo = ref<UserInfo>();
  const passwdMin = ref<number>(6);
  const passwdPolicy = ref<string>();
  const title = computed(
    () => userStore.updataPoliy.state || userStore.updataPoliy.pswModified === '0',
  );
  // 获取密码策略校验，用户信息
  async function getInfo() {
    userinfo.value = await userStore.getUserInfo;
    const res = await queryCorpPasswdPolicy({ id: userinfo.value?.deptId });
    passwdMin.value = res.passwdMin;
    passwdPolicy.value = res.passwdPolicy;
  }
  const [register, { validateFields, getFieldsValue }] = useForm({
    labelWidth: 78,
    schemas: getFormSchemas(),
    showActionButtonGroup: false,
  });

  function getFormSchemas(): FormSchema[] {
    return [
      {
        field: 'phoneLocationCode',
        component: 'Select',
        label: t('sys.login.mobile'),
        show: false,
      },
      {
        field: 'mobile',
        component: 'Input',
        required: true,
        label: t('sys.login.mobile'),
        slot: 'phone',
        colProps: {
          span: 24,
        },
      },
      {
        field: 'oldPassword',
        component: 'InputPassword',
        required: true,
        label: t('sys.login.oldPassword'),
        colProps: {
          span: 24,
        },
        componentProps: { placeholder: t('sys.login.oldPasswordPlaceholder') },
      },
      {
        field: 'newPassword',
        component: 'StrengthMeter',
        label: t('sys.login.newPassword'),
        colProps: {
          span: 24,
        },
        componentProps: { placeholder: t('sys.login.newPasswordPlaceholder') },

        rules: [
          {
            required: true,
            // @ts-ignore
            validator: async (rule, value) => {
              if (!value) {
                return Promise.reject(t('sys.login.newPasswordPlaceholder'));
              }
              if (value.length < passwdMin.value) {
                return Promise.reject(t('sys.login.min') + passwdMin.value);
              }
              if (value.length > 12) {
                return Promise.reject(t('sys.login.max'));
              }
              if (!/[a-z]+/.test(value)) {
                return Promise.reject(t('sys.login.lowercase'));
              }
              if (passwdPolicy.value && passwdPolicy.value.includes('0') && !/[A-Z]+/.test(value)) {
                return Promise.reject(t('sys.login.capital'));
              }
              if (passwdPolicy.value && passwdPolicy.value.includes('1') && !/[0-9]+/.test(value)) {
                return Promise.reject(t('sys.login.num'));
              }
              if (
                passwdPolicy.value &&
                passwdPolicy.value.includes('2') &&
                !/[.+*\/?<>'";:[\]{}=_()&^%$#@!`~\\|\-]/.test(value)
              ) {
                return Promise.reject(t('sys.login.specialChar'));
              }
              return Promise.resolve();
            },
            trigger: 'blur',
          },
        ],
      },
      {
        field: 'newPasswordRepeat',
        component: 'InputPassword',
        required: true,
        label: t('sys.login.newPasswordRepeat'),
        colProps: {
          span: 24,
        },
        componentProps: { placeholder: t('sys.login.newPasswordRepeatPlaceholder') },

        rules: [
          {
            required: true,
            // @ts-ignore
            validator: async (rule, value) => {
              if (!value) {
                return Promise.reject(t('sys.login.newPasswordRepeatPlaceholder'));
              }
              if (getFieldsValue()['newPassword'] !== value) {
                return Promise.reject(t('sys.login.diffPwd'));
              } else {
                return Promise.resolve();
              }
            },
            trigger: ['change', 'blur'],
          },
        ],
      },
    ];
  }

  // 修改密码按钮点击事件
  async function confirmChange() {
    const data = await validateFields(['oldPassword', 'newPassword', 'newPasswordRepeat']);
    if (!data) return;
    try {
      loading.value = true;
      await changePasswd(
        toRaw({
          id: userinfo.value?.userId,
          oldPassword: data.oldPassword,
          newPassword: data.newPassword,
          newPasswordRepeat: data.newPasswordRepeat,
        }),
      );
      await createMessage.success(t('sys.login.loginAgain'), 2);
      userStore.logout();
    } catch (error) {
    } finally {
      loading.value = false;
    }
  }
  return {
    register,
    title,
    verification,
    loading,
    confirmChange,
    getInfo,
    changePasswordRef,
  };
};
