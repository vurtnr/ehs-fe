import { ref, unref, Ref, computed } from 'vue';
import { useI18n } from '/@/hooks/web/useI18n';
import type { RuleObject } from 'ant-design-vue/lib/form/interface';
export const { t } = useI18n();
export enum LoginStateEnum {
  LOGIN, //登录
  CHANGE_PASSWORD, //修改密码
}
const currentState = ref(LoginStateEnum.LOGIN);

export function useLoginState() {
  function setLoginState(state: LoginStateEnum) {
    currentState.value = state;
  }

  const getLoginState = computed(() => currentState.value);
  return { setLoginState, getLoginState };
}
export function useFormValid<T extends Object = any>(formRef: Ref<any>) {
  async function validForm() {
    const form = unref(formRef);
    if (!form) return;
    const data = await form.validate();
    return data as T;
  }

  return { validForm };
}
export function useFormRules(formData?: Recordable) {
  console.log(formData);
  const validateConfirmPassword = (newpassword: string) => {
    return async (_: RuleObject, value: string) => {
      if (!value) {
        return Promise.reject(t('sys.login.newPasswordRepeatPlaceholder'));
      }
      if (value !== newpassword) {
        console.log(value);
        console.log(newpassword);

        return Promise.reject(t('sys.login.diffPwd'));
      }
      return Promise.resolve();
    };
  };
  const getFormRules = computed((): { [k: string]: RuleObject | RuleObject[] } => {
    switch (unref(currentState)) {
      case LoginStateEnum.CHANGE_PASSWORD:
        return {
          mobile: [
            {
              required: true,
              message: t('sys.login.mobilePlaceholder'),
              trigger: 'change',
            },
          ],
          oldPassword: [
            {
              required: true,
              message: t('sys.login.oldPasswordPlaceholder'),
              trigger: 'change',
            },
          ],
          newPassword: [
            {
              required: true,
              message: t('sys.login.newPasswordPlaceholder'),
              trigger: 'change',
            },
          ],
          newPasswordRepeat: [
            { validator: validateConfirmPassword(formData?.newPassword), trigger: 'change' },
          ],
        };

      // login form rules
      default:
        return {
          mobile: [
            {
              required: true,
              message: t('sys.login.mobilePlaceholder'),
              trigger: 'change',
            },
          ],
          password: [
            {
              required: true,
              message: t('sys.login.passwordPlaceholder'),
              trigger: 'change',
            },
          ],
          captcha: [
            {
              required: true,
              message: t('sys.login.captchaPlaceholder'),
              trigger: 'change',
            },
          ],
        };
    }
  });
  return { getFormRules };
}
