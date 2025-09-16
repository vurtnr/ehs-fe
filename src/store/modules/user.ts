// import type { UserInfo } from '/#/store';
// import type { ErrorMessageMode } from '/#/axios';
import { defineStore } from 'pinia';
import { store } from '/@/store';
import { RoleEnum } from '/@/enums/roleEnum';
// import { PageEnum } from '/@/enums/pageEnum';
// import { ROLES_KEY, TOKEN_KEY, USER_INFO_KEY, CHINA_AREA_CACHE_KEY } from '/@/enums/cacheEnum';
import { ROLES_KEY, TOKEN_KEY, USER_INFO_KEY } from '/@/enums/cacheEnum';
import { getAuthCache, setAuthCache } from '/@/utils/auth';
// import { GetUserInfoModel, LoginParams } from '/@/api/sys/model/userModel';
import { doLogout } from '/@/api/sys/user';
import { DeptInfoModel } from '/@/api/sys/model/userModel';
import { useI18n } from '/@/hooks/web/useI18n';
import { useMessage } from '/@/hooks/web/useMessage';
import { router } from '/@/router';
import { usePermissionStore } from '/@/store/modules/permission';
import { RouteRecordRaw } from 'vue-router';
import { PAGE_NOT_FOUND_ROUTE } from '/@/router/routes/basic';
import { isArray } from '/@/utils/is';
import {
  GetUserInfoAndLoginData,
  getUserInfoAndLogin,
  getTenantList,
  changeTenant,
} from '/@/views/firstPage/services';
// import { testLogin, testLoginycl, getUserInfoTemporary } from '/@/views/firstPage/services';

import { h, ref, unref } from 'vue';
import mitt from '/@/utils/mitt';
// import { createLocalStorage } from '/@/utils/cache';
import { useAppStore } from '/@/store/modules/app';
// import { useMultipleTabStore } from '/@/store/modules/multipleTab';
// import { removeTabChangeListener } from '/@/logics/mitt/routeChange';
import { DEVELOPMENT } from '/@/settings/siteSetting';
import { useGlobSetting } from '/@/hooks/setting';
import { PageEnum } from '/@/enums/pageEnum';
// import { Console } from 'console';

// const ls = createLocalStorage();
const emitter = mitt();
const { createConfirm } = useMessage();
const { outlogPage, callBackPage } = useGlobSetting();
interface UserState {
  userInfo: Nullable<GetUserInfoAndLoginData>;
  token?: string;
  roleList: RoleEnum[];
  tenantList: {}[];
  sessionTimeout?: boolean;
  lastUpdateTime: number;
  updataPoliy: CheckPwd;
  deptInfo: Nullable<DeptInfoModel>;
}

interface CheckPwd {
  state: boolean;
  msg: string;
  pswModified: string;
  param?: number;
}

export const useUserStore = defineStore({
  id: 'app-user',
  state: (): UserState => ({
    // user info
    userInfo: null,
    // token
    token: undefined,
    // roleList
    roleList: [],
    tenantList: [],
    // Whether the login expired
    sessionTimeout: false,
    // Last fetch time
    lastUpdateTime: 0,
    // updataPoliy
    updataPoliy: {
      state: true,
      msg: '',
      pswModified: '',
      param: undefined,
    },
    deptInfo: {},
  }),
  getters: {
    getUserInfo(): GetUserInfoAndLoginData {
      return this.userInfo || getAuthCache<GetUserInfoAndLoginData>(USER_INFO_KEY) || {};
    },
    getTenantList() {
      // @ts-ignore
      return this.tenantList || [];
    },
    getUpdataPoliy(): CheckPwd {
      return this.updataPoliy;
    },
    getToken(): string {
      console.log('this.token:' + this.token);
      return this.token || getAuthCache<string>(TOKEN_KEY);
    },
    getRoleList(): RoleEnum[] {
      return this.roleList.length > 0 ? this.roleList : getAuthCache<RoleEnum[]>(ROLES_KEY);
    },
    Ï(): boolean {
      return !!this.sessionTimeout;
    },
    getLastUpdateTime(): number {
      return this.lastUpdateTime;
    },
    getDeptInfo(): DeptInfoModel {
      return this.deptInfo || {};
    },
  },
  actions: {
    setToken(info: string | undefined) {
      this.token = info ? info : ''; // for null or undefined value
      setAuthCache(TOKEN_KEY, info);
    },
    setRoleList(roleList: RoleEnum[]) {
      this.roleList = roleList;
      setAuthCache(ROLES_KEY, roleList);
    },
    setTenantList(tenantList: {}[]) {
      this.tenantList = tenantList;
    },
    setUserInfo(info: GetUserInfoAndLoginData | null) {
      this.userInfo = info;
      this.lastUpdateTime = new Date().getTime();
      
      setAuthCache(USER_INFO_KEY, info);
    },
    setDeptInfo(info: DeptInfoModel | null) {
      this.deptInfo = info;
    },
    setSessionTimeout(flag: boolean) {
      this.sessionTimeout = flag;
    },
    setUpdataPoliy(data: CheckPwd) {
      this.updataPoliy = data;
    },
    resetState() {
      this.userInfo = null;
      this.token = '';
      this.roleList = [];
      this.sessionTimeout = false;
    },
    async changeTenant(tenantId: number) {
      const res = await changeTenant({ tenantId });
      this.setToken(res.tokenValue);
      this.setUserInfo(unref(res));
      await this.getUserInfoAction(res);
      await this.afterLoginAct();
      await router.replace(router.currentRoute.value);
    },
    /**
     * @description: login
     */
    login(data, type?) {
      return new Promise(async (resolve, reject) => {
        try {
          const list = ref();
          if (DEVELOPMENT) {
            if (type === 0) {
              list.value = await getUserInfoAndLogin({ code: '-251867' });
              // console.log("251869") wangkai 吴森军251867
            } else {
              list.value = await getUserInfoAndLogin({ code: '-251867' });
              // console.log("251983") xuziyu
            }
          } else {
            list.value = await getUserInfoAndLogin({ code: data.urlCode.match(/code=([^#]*)/)[1] });
          }
          this.setToken(unref(list.value.tokenValue));
          //本地开发使用
          // const list = await testLogin();
          // 本地开发调用另一个测试账户
          // const list = await testLoginycl();
          // console.log(list)
          // this.setToken(list);
          this.setUserInfo(unref(list));
          resolve(unref(list));
        } catch (e) {
          reject(e);
        }
      }).then(async (userInfo) => {
        // console.log(userInfo,98765);
        
        await this.getUserInfoAction(userInfo);
        //
        const res = await getTenantList();
        this.setTenantList(res);
        //本地开发联调
        // const userInfo = await getUserInfoTemporary();
        // this.setUserInfo(userInfo);
        // const { role = [] } = userInfo;
        // if (isArray(role)) {
        //   const roleList = role.map((item) => item.value) as RoleEnum[];
        //   this.setRoleList(roleList);
        // } else {
        //   this.setRoleList([]);
        // }
        await this.afterLoginAct();
        console.log('登陆成功!');
      });

      // await this.setToken(list.tokenValue);
      // const userinfo = await getUserInfoTemporary();
      // await this.setUserInfo(list);
      // this.setUserInfo(userinfo);
    },
    async afterLoginAct() {
      const permissionStore = usePermissionStore();
      const routes = await permissionStore.buildRoutesAction();
      routes.forEach((route) => {
        router.addRoute(route as unknown as RouteRecordRaw);
      });
      router.addRoute(PAGE_NOT_FOUND_ROUTE as unknown as RouteRecordRaw);
      permissionStore.setDynamicAddedRoute(true);
      await router.replace(PageEnum.BASE_DANGER);
      // );
    },
    // async afterLoginAction(userInfo) {
    //   if (!this.getToken) return null;
    //   const sessionTimeout = this.sessionTimeout;
    //   if (sessionTimeout) {
    //     this.setSessionTimeout(false);
    //   } else {
    //     const permissionStore = usePermissionStore();
    //     if (!permissionStore.isDynamicAddedRoute) {
    //       const routes = await permissionStore.buildRoutesAction();
    //       routes.forEach((route) => {
    //         router.addRoute(route as unknown as RouteRecordRaw);
    //       });
    //       router.addRoute(PAGE_NOT_FOUND_ROUTE as unknown as RouteRecordRaw);
    //       permissionStore.setDynamicAddedRoute(true);
    //     }
    //     await router.replace(PageEnum.BASE_HOME);
    //   }
    //   const { roles = [] } = userInfo;
    //   if (isArray(roles)) {
    //     const roleList = roles.map((item) => item.value) as RoleEnum[];
    //     this.setRoleList(roleList);
    //   } else {
    //     userInfo.roles = [];
    //     this.setRoleList([]);
    //   }
    // },
    async getUserInfoAction(userInfo) {
      // const userInfo = await getUserInfoTemporary();
      const { role = [] } = userInfo;
      if (isArray(role)) {
        const roleList = role.map((item) => item.value) as RoleEnum[];
        // console.log(roleList,9898);
        
        this.setRoleList(roleList);
      } else {
        this.setRoleList([]);
      }
    },
    loginoutInfo() {
      const appStore = useAppStore();
      appStore.resetAllState();
      emitter.clear();

      if (import.meta.env.MODE === 'development') {
        window.location.reload();
      } else {
        window.location.href = outlogPage!;
      }
    },
    /**
     * @description: logout
     */
    async logout() {
      // if (!!timeout) {
      doLogout()
        .then((res) => {
          if (res) {
            this.loginoutInfo();
          }
        })
        .catch(() => {
          this.loginoutInfo();
        });
      // const appStore = useAppStore();
      // appStore.resetAllState();
      // emitter.clear();

      // if (import.meta.env.MODE === 'development') {
      //   window.location.reload();
      // } else {
      //   window.location.href = `https://iam.trinasolar.com/pkmslogout?client_id=ehs-parp&redirect_uri=${
      //     import.meta.env.VITE_GLOB_LOCATION
      //   }/admin`;
      // }

      // ls.remove(TOKEN_KEY);
      // const tabStore = useMultipleTabStore();
      // const userStore = useUserStore();
      // const permissionStore = usePermissionStore();
      // permissionStore.resetState();
      // tabStore.resetState();
      // userStore.resetState();
      // removeTabChangeListener();
      // this.setToken(undefined);
      // this.setSessionTimeout(false);
      // this.setUserInfo(null);
      // sessionStorage.clear();
      // localStorage.clear();
      // router.push(homePath)
      // 退出登录 清除token 跳转至重定向地址
      // if (!DEVELOPMENT) {
      //   window.location.href = callBackPage as string;
      // }
      // }
      // if (this.getToken) {
      //   try {
      //     // if (!DEVELOPMENT) {
      //     // await doLogout();
      //     // }else{
      //     console.log('退出登录');
      //     // }
      //     ls.remove(TOKEN_KEY);
      //     const tabStore = useMultipleTabStore();
      //     const userStore = useUserStore();
      //     const appStore = useAppStore();
      //     const permissionStore = usePermissionStore();
      //     appStore.resetAllState();
      //     permissionStore.resetState();
      //     tabStore.resetState();
      //     userStore.resetState();
      //     removeTabChangeListener();
      //     this.setToken(undefined);
      //     this.setSessionTimeout(false);
      //     this.setUserInfo(null);
      //     sessionStorage.clear();
      //     localStorage.clear();
      //     // router.push(homePath)
      //     // 退出登录 清除token 跳转至重定向地址
      //     if (!DEVELOPMENT) {
      //       window.location.href = callBackPage as string;
      //     }
      //     // location.reload()
      //   } catch {
      //     console.log('注销Token失败');
      //   }
      // }
    },

    /**
     * @description: Confirm before logging out
     */
    confirmLoginOut() {
      const { t } = useI18n();
      createConfirm({
        iconType: 'warning',
        title: () => h('span', t('sys.app.logoutTip')),
        content: () => h('span', t('sys.app.logoutMessage')),
        onOk: async () => {
          await this.logout();
        },
      });
    },
  },
  persist: {
    storage: localStorage,
    paths: ['deptInfo', 'tenantList', 'token'],
  },
});

// Need to be used outside the setup
export function useUserStoreWithOut() {
  return useUserStore(store);
}
