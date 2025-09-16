import { defineStore } from 'pinia';
import { store } from '/@/store';
import { querySystemSetting, SysSetting } from '../service';
import { useUserStore } from '/@/store/modules/user';
import { computed } from 'vue';

interface SysSettingState {
  sysSettingInfo?: SysSetting;
  deptId?: null | number;
}

export const useSystemSettingStore = defineStore({
  id: 'app-sys-settings',
  state: (): SysSettingState => ({
    sysSettingInfo: {},
    deptId: null,
  }),
  getters: {
    getSysSettingInfo(): SysSetting {
      return this.sysSettingInfo || {};
    },
    // 部门id
    getDeptId(): number | null {
      return this.deptId || null;
    },
  },
  actions: {
    setSysSettingInfo(sysSettingInfo: SysSetting) {
      this.sysSettingInfo = sysSettingInfo;
    },
    getdeptId() {
      const userStore = useUserStore();
      const userInfo = computed(() => userStore.getUserInfo);
      this.deptId = userInfo.value.deptId;
    },
    async querySysSettingInfo() {
      this.getdeptId();
      const res = await querySystemSetting(this.deptId);
      this.setSysSettingInfo(res);
    },
  },
});
export function useSystemSettingStoreWithOut() {
  return useSystemSettingStore(store);
}
