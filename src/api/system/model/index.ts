export interface Menu {
  id: string;
  name: string;
  children?: Menu[];
  parentId: string;
  visible: string;
  weight: number;
  key: string;
}

export interface DictListModel {
  label: string;
  value: string;
}
