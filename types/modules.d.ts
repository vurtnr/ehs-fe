// 全局电站属性接口
declare interface Station {
  id?: number;
  baseName?: string;
  pvCap?: number;
  quantityNcu?: number;
  quantityTcu?: number;
  installDay?: string;
  timezone?: string;
  lng?: string;
  lat?: string;
  quantityModule?: number;
  picPath?: string;
  address?: string;
  province?: string;
  city?: string;
  area?: string;
  regionCode?: string;
}

declare interface ResponseResultForPage<T> {
  records: Array<T>;
  total: number;
  page: number;
}
