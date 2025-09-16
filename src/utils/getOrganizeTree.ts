import { getOrganizeTreeData } from '/@/views/modules/system/sysUser/service/index';
import { getMenuTreeData } from '/@/views/modules/system/sysRole/service/index';
import { OrganizeTree } from '/@/views/modules/system/sysUser/service/type';
import { useI18n } from '/@/hooks/web/useI18n';
const { t } = useI18n();
// 获取组织tree数据
export const getOrganizeTreefinalData = async () => {
  let rootData = [
    {
      key:'0',
      value:'0',
      infoId:0,
      name:'天合光能集团',
      title:'天合光能集团',
      children:[],
    }
  ]
  let res = await getOrganizeTreeData();
  const loop = (menus: OrganizeTree[]) => {
    return menus.map((menu: OrganizeTree) => {
      let children = menu.deptTree || menu.children;
      return {
        ...menu,
        title: t(menu.infoName || menu.name),
        key: (menu.infoId || (menu.id && menu.parentId + '-' + menu.id)) as string,
        children: children ? loop(children) : [],
        value:(menu.infoId || (menu.id && menu.parentId + '-' + menu.id)) as string,
      };
    });
  };
  rootData[0].children = loop(res);
  return rootData
};

// 获取菜单列表
export const getAddRoleMenuTreeData = async()=>{
  let res = await getMenuTreeData();
  const loop = (menus: OrganizeTree[]) => {
    return menus.map((menu: OrganizeTree) => {
      let children = menu.deptTree || menu.children;
      return {
        ...menu,
        title: t(menu.infoName || menu.name),
        key: menu.id,
        children: children ? loop(children) : [],
        value:(menu.infoId || (menu.id && menu.parentId + '-' + menu.id)) as string,
      };
    });
  };
  return loop(res)
}
