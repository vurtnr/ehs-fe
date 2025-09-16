import { TreeItem } from '/@/components/Tree/index';

export const tree: TreeItem[] = [
  {
    title: 'parent 1',
    key: '0-0',
    slots: { name: 'custom' },
    children: [
      { title: 'leaf1', slots: { title: 'custom' }, key: '0-0-0' },
      {
        title: 'leaf2',
        name: 'leaf2',
        key: '0-0-1',
        children: [
          { title: 'leaf2-1', slots: { title: 'custom' }, key: '0-0-0-0' },
          { title: 'leaf2-2', slots: { title: 'custom' }, key: '0-0-0-1' },
        ],
      },
    ],
  },
  // {
  //   title: 'parent 2',
  //   key: '1-1',
  //   children: [
  //     { title: 'leaf', key: '1-1-0' },
  //     { title: 'leaf', key: '1-1-1' },
  //   ],
  // },
  // {
  //   title: 'parent 3',
  //   key: '2-2',
  //   children: [
  //     { title: 'leaf', key: '2-2-0' },
  //     { title: 'leaf', key: '2-2-1' },
  //   ],
  // },
];

export enum BuFields{
  jdEhsFzr = 'false',
  jdFzr = 'false',
  jdHrFzr = 'false',
  sysEhsFpr = 'false',
  BuGly = 'true',
  BuFzr = 'true',
  BuEhsFzr = 'true',
  BuHrFzr = 'true'

}
export enum JdFields{
jdEhsFzr = 'true',
  jdFzr = 'true',
  jdHrFzr = 'true',
  sysEhsFpr = 'false',
  BuGly = 'false',
  BuFzr = 'false',
  BuEhsFzr = 'false',
  BuHrFzr = 'false'
}
export enum CqFields{
jdEhsFzr = 'false',
  jdFzr = 'false',
  jdHrFzr = 'false',
  sysEhsFpr = 'true',
  BuGly = 'false',
  BuFzr = 'false',
  BuEhsFzr = 'false',
  BuHrFzr = 'false'
}
export enum CjFields{
  jdEhsFzr = 'false',
  jdFzr = 'false',
  jdHrFzr = 'false',
  sysEhsFpr = 'false',
  BuGly = 'false',
  BuFzr = 'false',
  BuEhsFzr = 'false',
  BuHrFzr = 'false'
}

export let FieldToValue = {
  '1':BuFields,
  '2':JdFields,
  '3':CqFields,
  '4':CjFields
}