import { defineStore } from 'pinia';
import { store } from '/@/store';
import { displayOrgTree } from '/@/api/modules/setUp/organization';

interface selectType {
  orgType: string;
  nodeId: number;
}
export const useSelectStore = defineStore({
  id: 'app-select',
  state: () => {
    return {
      select: {
        orgType: '',
        nodeId: 0,
      },
      treeData: [],
    };
  },
  getters: {
    getSelect(): selectType {
      return this.select;
    },
  },
  actions: {
    changeSelect(obj) {
      this.select.orgType = obj.orgType;
      this.select.nodeId = Number(obj.id);
    },
    getTree() {
      displayOrgTree().then((res) => {
        this.treeData = res;
      });
    },
    changeTree(arr) {
      this.treeData = arr;
    },
  },
});

export function useDangerStoreWithOut() {
  return useSelectStore(store);
}
