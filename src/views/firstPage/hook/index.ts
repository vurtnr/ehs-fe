import {
  GetTypeCountData,
  GetCloseTimeCountData,
  GetAreaCountData,
  getIndexChart,
} from '../services/index';
import { month, RepairList } from '../data';
import { ref, onUpdated } from 'vue';
export const userFirstPage = () => {
  const loading = ref<boolean>(true);
  const typeCountData = ref<GetTypeCountData>(); //风险等级
  const troubleTypeData = ref<[]>();//隐患类型
  const closeTimeCount = ref<GetCloseTimeCountData>(); //关闭-五个状态值
  const AreaCount = ref<GetAreaCountData>(); //地图数据
  const DepartmentCount = ref(); //echarts dom
  const MouthCount = ref(); //月份图表数据
  const stateCount = ref(); //关闭状态详细饼图
  const refRegion = ref<HTMLDivElement | null>(); //区域dom
  const refDepartment = ref<HTMLDivElement | null>(); //部门dom
  const refMoom = ref<HTMLDivElement | null>(); //月份dom
  const refTypes = ref<HTMLDivElement | null>(); //类型dom
  const refLevel = ref<HTMLDivElement | null>(); //等级dom
  const refClose = ref<HTMLDivElement | null>(); //关闭类型dom
  const refReport = ref();
  const cont = ref<number>(0); //控制首次初始化首页之后不再调用接口
  // 饼图
  const handlebar = async (x, y, z, child, title) => {
    const keysData = ref<Array<number>>([]);
    const keys = ref<Array<string>>([]);
    const values = ref<Array<string>>([]);
    if (y == null) {
      x?.map((item: any) => {
        if (!!item.typeName) {
          keys.value.push(item.typeName)
        } else {
          keys.value.push(item.stateName)
        }
        values.value.push(item.value)
      }) // 处理数据
      for (let i = 0; i < values.value?.length; i++) {
        z.push({ value: values.value[i], name: keys.value[i] });
      }
    } else {
      keysData.value = Object.values(x)
      for (let i = 0; i < keysData.value?.length; i++) {
        z.push({ value: keysData.value[i], name: y[i] });
      }
    }
    child.value.adminEcharts(z, title);
  };
  // 折线图
  const handleline = async (x, child, title) => {
    if (title != '区域分布') {
      if (title == '月份分布') {
        child.value.adminEcharts(Object.values(x), title, month);
      } else {
        const yData = x?.map((item) => {
          return item.num;
        });
        let xData = x?.map((item) => {
          return item.deptName;
        });
        child.value.adminEcharts(yData, title, xData);
      }
    } else {
      const yData = x?.map((item) => {
        return item.num;
      });
      let xData = x?.map((item) => {
        return item.orgName;
      });
      child.value.adminEcharts(yData, title, xData);
    }
  };
  const loadStatus = (type: string) => {
    if (type === 'overview') {
      console.log(closeTimeCount.value)
      handlebar(closeTimeCount.value, null, [], refClose, ''); //关闭状态
    } else {
      handlebar(stateCount.value, null, [], refClose, ''); //关闭状态
      console.log(type)
    }
  }
  onUpdated(async () => {
    // debugger
    if (cont.value == 0) {
      changeEchartsId(null, []);
      cont.value = 1
    }

  });
  const changeEchartsId = async (id: number | string | null, time: string[]) => {
    let params = <{ base?: number | string, startTime: string, endTime: string }>{}
    if (time) {
      if (id == null) {
        params = { startTime: time[0], endTime: time[1] }
      } else {
        params = { base: id, startTime: time[0], endTime: time[1] }
      }
    } else {
      if (id == null) {
        params = { startTime: '', endTime: '' }
      } else {
        params = { base: id, startTime: '', endTime: '' }
      }
    }
    console.log(params)
    const res = await getIndexChart(params); //五个图表一起请求
    // console.log(keys.value)
    typeCountData.value = res.typeCountByIdVO; //风险等级
    closeTimeCount.value = res.stateOverviewVO; //关闭状态
    AreaCount.value = res.areaCountVOS; //区域分布
    DepartmentCount.value = res.departmentCountVOS; //部门分布
    MouthCount.value = res.mouthCountVO; //月份分布
    troubleTypeData.value = res.troubleTypeByIdVO; //隐患类型
    stateCount.value = res.hiddenDangerStateVO //关闭状态详细饼图
    // handlebar(closeTimeCount.value, RepairList, [], refClose, ''); //关闭状态
    //@ts-ignore
    loadStatus(String(refClose?.value?.type))   //关闭状态
    handlebar(typeCountData.value, null, [], refLevel, ''); //风险等级
    handlebar(troubleTypeData.value, null, [], refTypes, ''); //隐患类型
    handleline(AreaCount.value, refRegion, '区域分布');
    handleline(DepartmentCount.value, refDepartment, '部门分布');
    handleline(MouthCount.value, refMoom, '月份分布');
    refReport.value.reportCount({ id: id }); //资讯
  };
  setTimeout(() => {
    loading.value = false;
  }, 500);
  return {
    loading,
    loadStatus,
    refRegion,
    refDepartment,
    refMoom,
    refTypes,
    refLevel,
    refClose,
    refReport,
    changeEchartsId,
  };
};
