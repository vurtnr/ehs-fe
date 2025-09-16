import { defineStore } from 'pinia';
import { store } from '/@/store';
import { DeviceParams, queryDeviceSubDetail } from '../services';

interface DangerState {
  DangerInfo: DeviceParams;
}

export const useDangerStore = defineStore({
  id: 'app-Danger',
  state: (): DangerState => ({
    DangerInfo: {},
  }),
  getters: {
    getDangerInfo(): DeviceParams {
      return this.DangerInfo || {};
    },
  },
  actions: {
    async setDangerInfoAction(id: string) {
      const res = await queryDeviceSubDetail(id);
      if (res) this.DangerInfo = res;
    },
  },
});

export function useDangerStoreWithOut() {
  return useDangerStore(store);
}
