import { onBeforeMount, ref, onMounted, nextTick } from 'vue';
import { useTable } from '/@/components/Table';
import { columns, searchFormSchema, t } from '../data';
import dayjs from 'dayjs';

import { selectSysLogByName, exportSysLogList } from '/@/api/modules/system/sysLogApi';
import { selectDictModelWithList } from '/@/api/common';
import { useMessage } from '/@/hooks/web/useMessage';
import { downloadByData } from '/@/utils/file/download';

export function useSysLogTable() {
  const sysLogStatusOptions = ref([]);
  const sysUerPlatformOptions = ref([]);
  // 导出按钮loading
  const downLoading = ref<boolean>(false);
  // 通知框
  const { createMessage } = useMessage();

  onBeforeMount(async () => {
    sysLogStatusOptions.value = await selectDictModelWithList({ dictCode: 'sys_log_status' });
    sysUerPlatformOptions.value = await selectDictModelWithList({ dictCode: 'sys_user_platform' });
  });
  interface argType {
    req?: string | undefined;
    fieldTime: string[];
    size: number;
    current: number;
  }
  // table配置项
  const [registerTable, { getForm }] = useTable({
    title: t('sysLog.table.title'),
    // table查询调用的方法
    api: (...arg) => {
      const argObj: argType = arg[0];
      const { fieldTime, ...argObjOth } = argObj;
      const startTime = fieldTime
        ? dayjs(fieldTime[0]).format('YYYY-MM-DD')
        : dayjs().subtract(7, 'day').format('YYYY-MM-DD');
      const endTime = fieldTime
        ? dayjs(fieldTime[1]).format('YYYY-MM-DD')
        : dayjs(new Date()).format('YYYY-MM-DD');
      const day = dayjs(startTime).diff(endTime, 'day');
      const params = {
        startTime: startTime,
        endTime: endTime,
        ...argObjOth,
      };
      if (Number(day) < -7) {
        return new Promise(function (resolve) {
          resolve(t('sysLog.msg.interval'));
        }).then((res: string) => {
          createMessage.error(res);
        });
      }
      return selectSysLogByName(params);
    },
    rowKey: 'id',
    columns,
    formConfig: {
      baseColProps: { sm: 24, lg: 8 },
      labelWidth: 90,
      schemas: searchFormSchema,
      autoSubmitOnEnter: true,
      resetButtonOptions: {
        preIcon: 'ant-design:delete-outlined',
      },
      submitButtonOptions: {
        preIcon: 'ant-design:search-outlined',
      },
    },
    showIndexColumn: false,
    useSearchForm: true,
    bordered: true,
  });
  // 初始化操作时间
  onMounted(async () => {
    await nextTick();
    const dateArray: Date[] = [
      new Date(dayjs().subtract(7, 'day').format('YYYY-MM-DD')),
      new Date(dayjs(new Date()).format('YYYY-MM-DD')),
    ];
    getForm().setFieldsValue({ fieldTime: dateArray });
  });
  // 导出
  async function handleExport() {
    try {
      downLoading.value = true;
      const { fieldTime, ...params } = getForm().getFieldsValue();
      const [startTime, endTime] = fieldTime;
      const SysLogList = await exportSysLogList({
        ...params,
        startTime: dayjs(startTime).format('YYYY-MM-DD'),
        endTime: dayjs(endTime).format('YYYY-MM-DD'),
      });
      const blob = SysLogList.data;
      console.log(SysLogList);
      if (blob) {
        downloadByData(
          blob,
          `${t('sysLog.msg.log')}${dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')}.xlsx`,
        );
      }
      downLoading.value = false;
    } catch (error) {
      downLoading.value = false;
    }
  }
  return {
    downLoading,
    registerTable,
    handleExport,
  };
}
