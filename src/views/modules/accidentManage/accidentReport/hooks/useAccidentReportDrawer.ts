import { BasicDrawer, useDrawerInner } from '/@/components/Drawer';
import { ref } from 'vue';
import { queryLog } from '../services';
export function useAccidentReportDrawer() {
  const dataInfo = ref();
  const name = ref();
  const accNo = ref();
  const [register] = useDrawerInner(async (data) => {
    dataInfo.value = await queryLog({ id: data.id });
    name.value = dataInfo.value.length > 0 ? dataInfo.value[0].name : '';
    accNo.value = dataInfo.value.length > 0 ? dataInfo.value[0].accNo : '';
  });
  return { register, BasicDrawer, dataInfo, name, accNo };
}
