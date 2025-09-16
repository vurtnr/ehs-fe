import { ref, toRaw } from 'vue';
import { getCaptchImage } from '/@/api/sys/user';
import { t } from '../data';
import { useMessage } from '/@/hooks/web/useMessage';
import { useDesign } from '/@/hooks/web/useDesign';
import { useUserStore } from '/@/store/modules/user';
import { useForm, FormSchema } from '/@/components/Form/index';
import { regexpChinaPhone, regexpQatarPhone } from '/@/utils';
import { LoginStateEnum, useLoginState } from '../data';
import { createLocalStorage } from '/@/utils/cache';
import { useRoute } from "vue-router";
export const useLogin = () => {
  const route =useRoute()
  console.log(route);
  
  const loading = ref(false);
  const imgSrc = ref<string>();
  const verification = ref<string>();
  const formRef = ref();
  const { notification, createErrorModal } = useMessage();
  const { prefixCls } = useDesign('login');
  const userStore = useUserStore();
  const { setLoginState } = useLoginState();
  const ls = createLocalStorage();

  const [register, { getFieldsValue, clearValidate, setFieldsValue, validate }] = useForm({
    labelWidth: 0.01,
    schemas: getFormSchemas(),
    showActionButtonGroup: false,
  });
  // 区号选择
  const handleChangeCountry = async (value) => {
    setFieldsValue({ phoneLocationCode: value });
    value && clearValidate('mobile');
  };
  //
  const handleChangePhone = (e) => {
    setFieldsValue({ mobile: e.target.value });
    e.target.value && clearValidate('mobile');
  };
  function getFormSchemas(): FormSchema[] {
    return [
      {
        field: 'phoneLocationCode',
        component: 'Select',
        label: '',
        show: false,
      },
      {
        field: 'mobile',
        component: 'Input',
        label: t('sys.login.mobile'),
        slot: 'phone',
        colProps: {
          span: 24,
        },
        rules: [
          {
            required: true,
            // @ts-ignore
            validator: async (rule, value) => {
              if (!value) {
                /* eslint-disable-next-line */
                return Promise.reject(t('sys.login.mobilePlaceholder'));
              }
              if (
                (getFieldsValue()['phoneLocationCode'] === '86' && !regexpChinaPhone(value)) ||
                (getFieldsValue()['phoneLocationCode'] === '974' && !regexpQatarPhone(value))
              ) {
                return Promise.reject(t('user.modalForm.formatter'));
              } else {
                return Promise.resolve();
              }
            },
            trigger: 'blur',
          },
        ],
      },
      {
        field: 'password',
        component: 'Input',
        label: t('sys.login.password'),
        slot: 'password',
        colProps: {
          span: 24,
        },
        rules: [{ required: true, min: 6 }],
      },
      {
        field: 'captcha',
        component: 'Input',
        required: true,
        label: t('sys.login.captcha'),
        slot: 'captcha',
        colProps: {
          span: 24,
        },
      },
    ];
  }
  async function refreshCaptch() {
    const res = await getCaptchImage();
    const { imgId, img } = res;
    imgSrc.value = img;
    verification.value = imgId;
  }

  // 登录按钮点击事件
  async function handleLogin() {
    const data = await validate();
    ls.set('mobile', data.mobile);
    ls.set('phoneLocationCode', data.phoneLocationCode || '86');
    if (!data) return;
    try {
      loading.value = true;
      const userInfo = await userStore.login(
        // @ts-ignore
        toRaw({
          grantType: '1',
          password: data.password,
          username: data.mobile,
          captcha: data.captcha,
          phoneLocationCode: data.phoneLocationCode || '86',
          mode: 'none', //不要默认的错误提示
          verification: verification.value,
        }),
      );

      // 首次登录? 修改密码    // 更新策略
      if (!userStore.updataPoliy.state) {
        await userStore.getUserInfoAction();
        setLoginState(LoginStateEnum.CHANGE_PASSWORD);
        return;
      }

      if (userInfo) {
        notification.success({
          message: t('sys.login.loginSuccessTitle'),
          description: `${t('sys.login.loginSuccessDesc')}: ${userInfo.realName}`,
          duration: 3,
        });
      }
    } catch (error) {
      createErrorModal({
        title: t('sys.api.errorTip'),
        content: (error as unknown as Error).message || t('sys.api.networkExceptionMsg'),
        getContainer: () => document.body.querySelector(`.${prefixCls}`) || document.body,
      });
      userStore.setToken(undefined);
      refreshCaptch();
      setFieldsValue({ captcha: '' });
      clearValidate('captcha');
    } finally {
      loading.value = false;
    }
  }
  return {
    t,
    refreshCaptch,
    imgSrc,
    verification,
    loading,
    handleLogin,
    formRef,
    handleChangeCountry,
    handleChangePhone,
    register,
    setFieldsValue,
  };
};
