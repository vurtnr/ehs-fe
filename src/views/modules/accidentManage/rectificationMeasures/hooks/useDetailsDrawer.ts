import { BasicDrawer, useDrawerInner } from '/@/components/Drawer';
import { ref } from 'vue';
import { queryCorrectById } from '../services';
export function useDetailsDrawer() {
  const dataInfo = ref();
  const [register] = useDrawerInner(async (data) => {
    dataInfo.value = await queryCorrectById({ id: data.id });
  });
  return { register, BasicDrawer, dataInfo };
}
