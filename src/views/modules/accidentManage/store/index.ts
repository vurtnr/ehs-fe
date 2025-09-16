import { defineStore } from 'pinia';
import { store } from '/@/store';

export const useReportStore = defineStore({
  id: 'use-report',
  state: () => ({
    fileList: [],
  }),
  getters: {
    getFileList(): string[] {
      return this.fileList || [];
    },
  },
  actions: {
    setFileList(data) {
      this.fileList = data;
    },
  },
});

export function useReportStoreWithOut() {
  return useReportStore(store);
}
