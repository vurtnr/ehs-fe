import { ref, nextTick } from 'vue';
import { useAccidentStore } from '../store/index';
import { getEhsEmpData } from '/@/api/modules/setUp/organization';
import { debounce } from 'lodash-es';
import { USER_INFO_KEY, APP_LOCAL_CACHE_KEY } from '/@/enums/cacheEnum';
import { createLocalStorage } from '/@/utils/cache';
export const useCorrective = () => {
  const ls = createLocalStorage();
  const store = useAccidentStore();
  const peopleOption = ref([]);
  let lsData = ls.get(APP_LOCAL_CACHE_KEY)[USER_INFO_KEY];
  const createInfo =
    lsData.value.realname + '-' + lsData.value.empno + '-' + lsData.value.tenantName;
    let list = ref([
    {
      correctTitle: '',
      oprInfos: '',
      oprId: '',
      createInfo: createInfo,
      planTime: '',
      stat: 1,
      id: 0,
    },
  ]);
  const columns = [
    {
      title: '措施名称',
      dataIndex: 'correctTitle',
      key: 'correctTitle',
      slots: { customRender: 'correctTitle' },
    },
    {
      title: '责任人',
      dataIndex: 'oprId',
      key: 'oprId',
      slots: { customRender: 'oprId' },
    },
    {
      title: '计划完成时间',
      dataIndex: 'planTime',
      key: 'planTime',
      slots: { customRender: 'planTime' },
    },
    { title: '操作', dataIndex: 'del', key: 'del', slots: { customRender: 'del' } },
  ];
  const handleChange = async (value, record, dataIndex) => {
    await nextTick(() => {
      if (dataIndex == 'oprId') {
        peopleOption.value.map((item) => {
          if (item.value == value) {
            record.oprInfos = item.label;
          }
        });
      }
      record[dataIndex] = value;
      store.setCorrect(list.value);
    });
  };
  const changeTime = (date, dateString) => {
    console.log(date, dateString, '时间');
  };
  const dete = (k) => {
    nextTick(() => {
      list.value.splice(k, 1);
    });
    console.log(list.value, k, '删除行数据');
  };
  const add = () => {
    nextTick(() => {
      list.value.push({
        correctTitle: '',
        oprInfos: '',
        oprId: '',
        createInfo: createInfo,
        planTime: '',
        stat: 1,
        id: 0,
      });
      console.log(list.value);
    });
  };
  const fetchUser = debounce(async (value) => {
    if (!value) {
      return;
    }
    const res = await getEhsEmpData({ req: value });
    nextTick(() => {
      peopleOption.value = res?.map((item) => {
        return {
          label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
          value: item.emplid,
        };
      });
    });
  }, 300);
    return {
        fetchUser,
        add,
        dete,
        changeTime,
        handleChange,
        columns,
        list,
        peopleOption,
    }
}