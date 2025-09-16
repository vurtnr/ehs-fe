import { FormSchema } from '/@/components/Form';
import { useI18n } from '/@/hooks/web/useI18n';
const { t } = useI18n();

export const stationSchemas: FormSchema[] = [
  {
    field: 'id',
    component: 'InputNumber',
    label: 'id',
    show: false,
  },
  {
    field: 'baseName',
    component: 'Input',
    label: t('station.stationTable.baseName'),
    required: true,
    colProps: {
      span: 24,
    },
  },
  {
    field: 'pvCap',
    component: 'InputNumber',
    label: t('station.stationTable.pvCap'),
    required: true,
    componentProps: {
      min: 1,
      max: 999999999,
      precision: 2,
      style: {
        width: '100%',
      },
    },
    colProps: {
      span: 24,
    },
  },
  {
    field: 'quantityModule',
    component: 'InputNumber',
    label: t('station.stationTable.quantityModule'),
    required: true,
    componentProps: {
      min: 1,
      max: 999999999,
      precision: 0,
      style: {
        width: '100%',
      },
    },
    colProps: {
      span: 24,
    },
  },
  {
    field: 'installDay',
    component: 'DatePicker',
    label: t('station.stationTable.installDay'),
    componentProps: {
      style: {
        width: '100%',
      },
      valueFormat: 'YYYY-MM-DD',
    },
    colProps: {
      span: 24,
    },
  },
  {
    field: 'longlat',
    component: 'Input',
    label: t('station.stationTable.longlat'),
    slot: 'longlat',
    componentProps: {
      style: {
        width: '100%',
      },
    },
    colProps: {
      span: 24,
    },
  },
  {
    field: 'lng',
    component: 'Input',
    label: 'lng',
    show: false,
  },
  {
    field: 'lat',
    component: 'Input',
    label: 'lat',
    show: false,
  },
  {
    field: 'timezone',
    component: 'Input',
    label: t('station.stationTable.timezone'),
    componentProps: {
      style: {
        width: '100%',
      },
    },
    colProps: {
      span: 24,
    },
  },
  {
    field: 'pca',
    component: 'Input',
    label: t('station.stationTable.pca'),
    colProps: {
      span: 24,
    },
    slot: 'pca',
  },
  {
    field: 'address',
    component: 'Input',
    label: t('station.stationTable.address'),
    colProps: {
      span: 24,
    },
  },
  {
    field: 'image',
    component: 'Input',
    label: t('station.stationTable.image'),
    slot: 'image',
    colProps: {
      span: 24,
    },
  },
  {
    field: 'picPath',
    component: 'Input',
    label: 'picPath',
    show: false,
  },
];
export const countrySchemas: FormSchema[] = [
  {
    field: 'country',
    component: 'Input',
    label: '',
    slot: 'country',
    colProps: {
      span: 24,
    },
  },
  {
    field: 'phoneLocationCode',
    component: 'Input',
    label: 'phoneLocationCode',
    show: false,
  },
  {
    field: 'phone',
    component: 'Input',
    label: 'phone',
    show: false,
  },
];
