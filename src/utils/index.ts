import type { RouteLocationNormalized, RouteRecordNormalized } from 'vue-router';
import type { App, Plugin } from 'vue';

import { unref } from 'vue';
import { isObject } from '/@/utils/is';
import { useI18n } from '/@/hooks/web/useI18n';

export const noop = () => {};

/**
 * @description:  Set ui mount node
 */
export function getPopupContainer(node?: HTMLElement): HTMLElement {
  return (node?.parentNode as HTMLElement) ?? document.body;
}
export function formatValueStr(options: Array<any>) {
  const { t } = useI18n();
  if (!options) {
    return '';
  }
  const matchItem = options.map(v => {
    let str = `${t(v.realName)}-${t(v.staffNumber)}`;
    if (v.deptName) {
      str += `-${t(v.deptName)}`;
    }
    return str;
  }).join(',');
  let str = matchItem ? matchItem : '';
  return str;
}

/**
 * Add the object as a parameter to the URL
 * @param baseUrl url
 * @param obj
 * @returns {string}
 * eg:
 *  let obj = {a: '3', b: '4'}
 *  setObjToUrlParams('www.baidu.com', obj)
 *  ==>www.baidu.com?a=3&b=4
 */
export function setObjToUrlParams(baseUrl: string, obj: any): string {
  let parameters = '';
  for (const key in obj) {
    parameters += key + '=' + encodeURIComponent(obj[key]) + '&';
  }
  parameters = parameters.replace(/&$/, '');
  return /\?$/.test(baseUrl) ? baseUrl + parameters : baseUrl.replace(/\/?$/, '?') + parameters;
}

// 深度合并
export function deepMerge<T = any>(src: any = {}, target: any = {}): T {
  let key: string;
  for (key in target) {
    src[key] = isObject(src[key]) ? deepMerge(src[key], target[key]) : (src[key] = target[key]);
  }
  return src;
}

export function openWindow(
  url: string,
  opt?: { target?: TargetContext | string; noopener?: boolean; noreferrer?: boolean },
) {
  const { target = '__blank', noopener = true, noreferrer = true } = opt || {};
  const feature: string[] = [];

  noopener && feature.push('noopener=yes');
  noreferrer && feature.push('noreferrer=yes');

  window.open(url, target, feature.join(','));
}

// dynamic use hook props
export function getDynamicProps<T, U>(props: T): Partial<U> {
  const ret: Recordable = {};

  Object.keys(props).map((key) => {
    ret[key] = unref((props as Recordable)[key]);
  });

  return ret as Partial<U>;
}

export function getRawRoute(route: RouteLocationNormalized): RouteLocationNormalized {
  if (!route) return route;
  const { matched, ...opt } = route;
  return {
    ...opt,
    matched: (matched
      ? matched.map((item) => ({
          meta: item.meta,
          name: item.name,
          path: item.path,
        }))
      : undefined) as RouteRecordNormalized[],
  };
}

export const withInstall = <T>(component: T, alias?: string) => {
  const comp = component as any;
  comp.install = (app: App) => {
    app.component(comp.name || comp.displayName, component);
    if (alias) {
      app.config.globalProperties[alias] = component;
    }
  };
  return component as T & Plugin;
};

export function deleteEmptyChildren(treeData: Array<any>) {
  treeData.forEach((item) => {
    if (item.children && item.children.length > 0) {
      item = deleteEmptyChildren(item.children);
    } else {
      delete item.children;
    }
    return item;
  });
  return treeData;
}

export function getAllParentKeys(treeData: Array<any>, key: string) {
  const getParentIds = function (list, id) {
    for (const i in list) {
      if (list[i].id == id) {
        return [];
      }
      if (list[i].children) {
        const ro = getParentIds(list[i].children, id);
        if (ro !== undefined) return ro.concat(list[i].id);
      }
    }
  };
  return getParentIds(treeData, key) || [];
}

export function formatDictValue(options: Array<any>, value: string) {
  const { t } = useI18n();
  if (!value || !options) {
    return '';
  }
 
  
  const matchItem = options.find((item) => item['value'] === value);
  //  console.log(options,value,matchItem,t(matchItem['label']),889);
  return matchItem && matchItem['label'] ? t(matchItem['label']) : '';
}

export function turnArray(
  array: Array<Record<string, any>>,
  valueKey: string,
  labelKey: string,
): Array<{ value: string | number; label: string }> {
  return array.map((item: Record<string, any>) => ({
    value: item[valueKey],
    label: item[labelKey],
  }));
}

// 验证手机号 中国
export function regexpPhoneCall(phone: string): boolean {
  return /^1[3-9]\d{9}$/.test(phone);
}

// 验证手机号 中国
export function regexpChinaPhone(phone: string): boolean {
  return /^1[345789]\d{9}$/.test(phone);
}
// 验证手机号 卡塔尔
export function regexpQatarPhone(phone: string): boolean {
  return /^[3567]\d{7}$/.test(phone);
}

// 验证邮箱
export function regexpEmail(email: string): boolean {
  return /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/.test(email);
}
