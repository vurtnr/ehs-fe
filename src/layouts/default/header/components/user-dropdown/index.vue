<template>
  <Dropdown placement="bottomLeft" :overlayClassName="`${prefixCls}-dropdown-overlay`">
    <span :class="[prefixCls, `${prefixCls}--${theme}`]" class="flex">
      <!-- <img :class="`${prefixCls}__header`" :src="getUserInfo.avatar" /> -->
      <span :class="`${prefixCls}__info hidden md:block`">
        <span :class="`${prefixCls}__name  `" class="truncate">
          {{ getUserInfo.realname }}
        </span>
      </span>
    </span>

    <template #overlay>
      <Menu class="cursor-pointer px-2" v-if="!!getUserInfo.realname">
        <MenuItem @click="loginOut">
        <PoweroffOutlined />
        <span
          class="text-[#333] ml-[10px]  h-[20px] leading-[20px] border-r-1 border-gray-[#f0f0f0] inline-block">退出登录</span>
        </MenuItem>
      </Menu>
    </template>
  </Dropdown>
  <Modal :visible="visible" :title="t('layout.passwordManagement.title')" destroyOnClose :width="600"
    :maskClosable="false" :labelWidth="110" @cancel="visible = false" :footer="null">
    <div class="w-full p-4">
      <BasicForm @register="registerPassword">
        <template #newPassword>
          <StrengthMeter :placeholder="t('layout.passwordManagement.newPasswordPla')" :level="'0,1'"
            @change="handleChangePassword" />
        </template>
        <template #enterPassword>
          <StrengthMeter :placeholder="t('layout.passwordManagement.enterPasswordPla')" :level="'0,1'"
            @change="handleEnterPassword" />
        </template>
      </BasicForm>
    </div>
  </Modal>
  <LockAction @register="register" />
</template>
<script lang="ts">
// components
import { Dropdown, Menu, MenuItem, Modal } from 'ant-design-vue';
import type { MenuInfo } from 'ant-design-vue/lib/menu/src/interface';
import { BasicForm, FormSchema, useForm } from '/@/components/Form/index';
import { PoweroffOutlined } from '@ant-design/icons-vue';
import { defineComponent, computed, ref } from 'vue';
import { changePasswdInfo } from '/@/api/sys/user';
import Icon from '/@/components/Icon';

import { DEVELOPMENT, DOC_URL, PROJECT_ADDRESS_URL } from '/@/settings/siteSetting';
import { StrengthMeter } from '/@/components/StrengthMeter';
import { useUserStore } from '/@/store/modules/user';
import { useHeaderSetting } from '/@/hooks/setting/useHeaderSetting';
import { useI18n } from '/@/hooks/web/useI18n';
import { useDesign } from '/@/hooks/web/useDesign';
import { useModal } from '/@/components/Modal';

import headerImg from '/@/assets/images/header.jpg';
import { propTypes } from '/@/utils/propTypes';
import { openWindow } from '/@/utils';

import { createAsyncComponent } from '/@/utils/factory/createAsyncComponent';
import { useGo } from '/@/hooks/web/usePage';
import { useMessage } from '/@/hooks/web/useMessage';
import { useRoute, useRouter } from 'vue-router';
import { router } from '/@/router';
// import { queryCorpPasswdPolicy } from '/@/views/sys/password/service';

const { t } = useI18n();

type MenuEvent =
  | 'logout'
  | 'doc'
  | 'lock'
  | 'projectAddress'
  | 'accountCenter'
  | 'accountSetting'
  | 'passwordManager'
  | 'xzy'
  | 'ycy';

export default defineComponent({
  name: 'UserDropdown',
  components: {
    Modal,
    BasicForm,
    StrengthMeter,
    Dropdown,
    Menu,
    MenuItem,
    PoweroffOutlined,
    MenuDivider: Menu.Divider,
    LockAction: createAsyncComponent(() => import('../lock/LockModal.vue')),
    Icon,
  },
  props: {
    theme: propTypes.oneOf(['dark', 'light']),
  },
  setup() {
    interface PasswdPolicy {
      passwdMin?: number;
      passwdPolicy?: string;
    }
    const route = useRoute();
    const routerInfo = useRouter();
    const PasswdPolicy = ref<PasswdPolicy>({});
    const { createMessage } = useMessage();
    const schemas: FormSchema[] = [
      {
        field: 'oldPassword',
        component: 'InputPassword',
        required: true,
        label: t('layout.passwordManagement.oldPassword'),
        colProps: {
          span: 24,
        },
        rules: [
          {
            validator(_, value) {
              return new Promise((resolve, reject) => {
                if (value?.length < 6 || value?.length > 12) {
                  reject(t('layout.passwordManagement.oldPasswordError'));
                } else {
                  resolve();
                }
              });
            },
          },
        ],
      },
      {
        field: 'newPassword',
        component: 'Input',
        required: true,
        label: t('layout.passwordManagement.newPassword'),
        slot: 'newPassword',
        colProps: {
          span: 24,
        },
        rules: [
          {
            validator(_, value) {
              return new Promise((resolve, reject) => {
                if (!/[a-z]/.test(value)) {
                  reject(t('layout.passwordManagement.lowercaseError'));
                } else if (
                  value?.length < (PasswdPolicy.value.passwdMin || 6) ||
                  value?.length > 12
                ) {
                  reject(
                    `${t('layout.passwordManagement.minLengthError')}${PasswdPolicy.value.passwdMin
                    }${t('layout.passwordManagement.maxLengthError')}`,
                  );
                } else if (
                  !/[A-Z]/.test(value) &&
                  (PasswdPolicy.value.passwdPolicy || '').indexOf('0') != -1
                ) {
                  reject(t('layout.passwordManagement.capitalError'));
                } else if (
                  !/[0-9]/.test(value) &&
                  (PasswdPolicy.value.passwdPolicy || '').indexOf('1') != -1
                ) {
                  reject(t('layout.passwordManagement.numberError'));
                } else if (
                  !/[.+*\/?<>'";:[\]{}=_()&^%$#@!`~\\|\-]/.test(value) &&
                  (PasswdPolicy.value.passwdPolicy || '').indexOf('2') != -1
                ) {
                  reject(t('layout.passwordManagement.specialError'));
                } else {
                  resolve();
                }
              });
            },
          },
        ],
      },
      {
        field: 'newPasswordRepeat',
        component: 'Input',
        required: true,
        label: t('layout.passwordManagement.enterPassword'),
        slot: 'enterPassword',
        colProps: {
          span: 24,
        },
        rules: [
          {
            validator(_, value) {
              return new Promise((resolve, reject) => {
                if (value === getFieldsValue().newPassword) {
                  resolve();
                } else {
                  reject(t('layout.passwordManagement.enterError'));
                }
              });
            },
          },
        ],
      },
    ];
    async function handleSave() {
      try {
        await validate();
        const userId = getUserInfo.value.userId;
        const params = getFieldsValue();
        params.id = userId;
        await changePasswdInfo(params);
        await createMessage.success(t('layout.passwordManagement.quitInfo'));
        userStore.logout();
      } catch { }
    }

    const [registerPassword, { setFieldsValue, clearValidate, getFieldsValue, validate }] =
      useForm({
        labelWidth: 130,
        schemas,
        submitButtonOptions: {
          text: t('layout.passwordManagement.submit'),
        },
        actionColOptions: {
          span: 24,
        },
        submitFunc: handleSave,
        showResetButton: false,
      });
    const visible = ref<boolean>(false);
    const { prefixCls } = useDesign('header-user-dropdown');
    const { getShowDoc, getUseLockPage } = useHeaderSetting();
    const userStore = useUserStore();

    const getUserInfo = computed(() => {
      const {
        realname,
        avatar = '',
        // @ts-ignore
        desc = '',
        // @ts-ignore
        deptId = '',
        // @ts-ignore
        userId,
        tenantName
      } = userStore.getUserInfo || {};
      // console.log(
      //   userStore.getUserInfo,
      //   realname,
      //   'userStore.getUserInfo',
      //   userStore.getTenantList,
      // );
      return {
        realname,
        avatar: avatar || headerImg,
        desc,
        deptId,
        tenantName,
        userId,
        tenantList: userStore.getTenantList,
      };
    });
    const [register, { openModal }] = useModal();

    const go = useGo();

    function handleLock() {
      openModal(true);
    }

    //  login out
    function handleLoginOut() {
      userStore.confirmLoginOut();
    }

    // open doc
    function openDoc() {
      openWindow(DOC_URL);
    }

    // open project address
    function openProjectAddress() {
      openWindow(PROJECT_ADDRESS_URL);
    }

    // account center
    function handleClickAccountCenter() {
      go('/account/center');
    }

    // account setting
    function handleClickAccountSetting() {
      go('/account/setting');
    }

    async function handleMenuClick(e: MenuInfo) {
      switch (e.key as MenuEvent) {
        case 'logout':
          handleLoginOut();
          break;
        case 'doc':
          openDoc();
          break;
        case 'projectAddress':
          openProjectAddress();
          break;
        case 'accountCenter':
          handleClickAccountCenter();
          break;
        case 'accountSetting':
          handleClickAccountSetting();
          break;
        case 'lock':
          handleLock();
          break;
        // case 'passwordManager':
        //   visible.value = !visible.value;
        //   const PasswdPolicyObj = await queryCorpPasswdPolicy(getUserInfo.value.deptId);
        //   PasswdPolicy.value = PasswdPolicyObj;
        //   break;
      }
    }
    async function handleChangeUser(e: MenuInfo) {
      switch (e.key as MenuEvent) {
        case 'xzy':
          await userStore.login({}, 0);
          routerInfo.replace(route.path);
          break;
        case 'ycy':
          await userStore.login({}, 1);
          routerInfo.replace(route.path);
          break;
      }
    }
    async function handleChangeBU(e: MenuInfo) {
      console.log(e.key);
      await userStore.changeTenant(Number(e.key));
      location.reload();
    }

    async function handleChangePassword(value) {
      if (value !== '') {
        await setFieldsValue({
          newPassword: value,
        });
        clearValidate();
      }
    }

    async function handleEnterPassword(value) {
      if (value !== '') {
        await setFieldsValue({
          newPasswordRepeat: value,
        });
        clearValidate();
      }
    }
    const loginOut = () => {
      userStore.confirmLoginOut();
    };
    return {
      prefixCls,
      t,
      getUserInfo,
      handleMenuClick,
      getShowDoc,
      register,
      DEVELOPMENT,
      getUseLockPage,
      handleChangeBU,
      handleChangeUser,
      visible,
      registerPassword,
      handleChangePassword,
      handleEnterPassword,
      loginOut
    };
  },
});
</script>
<style lang="less">
@prefix-cls: ~'@{namespace}-header-user-dropdown';

.@{prefix-cls} {
  height: @header-height;
  padding: 0 0 0 10px;
  padding-right: 10px;
  overflow: hidden;
  font-size: 12px;
  cursor: pointer;
  align-items: center;

  img {
    width: 24px;
    height: 24px;
    margin-right: 12px;
  }

  &__header {
    border-radius: 50%;
  }

  &__name {
    font-size: 14px;
  }

  &--dark {
    &:hover {
      background-color: @header-dark-bg-hover-color;
    }
  }

  &--light {
    &:hover {
      background-color: @header-light-bg-hover-color;
    }

    .@{prefix-cls}__name {
      color: @text-color-base;
    }

    .@{prefix-cls}__desc {
      color: @header-light-desc-color;
    }
  }

  &-dropdown-overlay {
    .ant-dropdown-menu-item {
      min-width: 160px;
    }
  }
}
</style>
