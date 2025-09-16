import { useForm } from '/@/components/Form';
import { getFormSchema, SearchData } from '../data';
import { ref, Ref, nextTick, watch } from 'vue';
import { useECharts } from '/@/hooks/web/useECharts';
import { getChart } from '../services/index';
import dayjs from 'dayjs';
export const useNoticeBoard = () => {
  const isActive = ref<number | undefined>(undefined);
  const isResert = ref<boolean>(false);
  const list = ref<SearchData>({});
  watch(
    () => isResert.value,
    async (val) => {
      if (val) {
        await handleClick(0);
        await nextTick(() => {
          handleSubmit();
        });
      }
    },
    {
      immediate: true,
      deep: true,
    },
  );
  const [registerForm, { getFieldsValue, setFieldsValue }] = useForm({
    labelWidth: 150,
    schemas: getFormSchema(),
    submitFunc: handleSubmit,
    resetFunc: resetFieldsFun,
    showActionButtonGroup: true,
    baseColProps: { sm: 22, lg: 5 },
    actionColOptions: {
      span: 4,
    },
    fieldMapToTime: [['dateTime', ['startTime', 'endTime'], ['YYYY-MM-DD', 'YYYY-MM-DD']]],
  });
  async function handleSubmit() {
    let data = getFieldsValue();
    data.startTime = data.startTime + ' 01:01:01';
    data.endTime = data.endTime + ' 23:59:59';
    list.value = await getChart(data);
    isResert.value = false;
  }
  async function resetFieldsFun() {
    isResert.value = true;
  }
  const chartRef = ref<HTMLDivElement | null>(null);
  const chartPieRef = ref<HTMLDivElement | null>(null);
  const chartCirRef = ref<HTMLDivElement | null>(null);
  const chartLineRef = ref<HTMLDivElement | null>(null);
  const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>);
  const { setOptions: setPieOptions } = useECharts(chartPieRef as Ref<HTMLDivElement>);
  const { setOptions: setCirOptions } = useECharts(chartCirRef as Ref<HTMLDivElement>);
  const { setOptions: setLineOptions } = useECharts(chartLineRef as Ref<HTMLDivElement>);
  const fliterData = (data) => {
    let nameData: string[] = [];
    let numData: string[] = [];
    if (data) {
      data.map((item) => {
        nameData.push(item.name);
        numData.push(item.num);
      });
    }
    return [nameData, numData];
  };
  const setPieData = async (data) => {
    const valueData = data.map((item) => {
      return {
        name: item.name,
        value: item.num,
      };
    });
    await nextTick();
    setPieOptions({
      tooltip: {
        trigger: 'item',
        formatter: '{b} : {c} ({d}%)',
      },
      grid: {
        top: '5%',
        left: '2%',
        right: '4%',
        bottom: '5%',
        containLabel: true,
      },
      label: {
        alignTo: 'edge',
        formatter: '{b}',
        minMargin: 5,
        edgeDistance: 10,
        lineHeight: 15,
        rich: {
          time: {
            fontSize: 10,
            color: '#777',
          },
        },
      },
      series: [
        {
          type: 'pie',
          radius: ['35%', '75%'],
          data: valueData,
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
        },
      ],
    });
  };
  const setTarData = async (data) => {
    const valueData = fliterData(data);
    await nextTick();
    setOptions({
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      grid: {
        top: '5%',
        left: '2%',
        right: '4%',
        bottom: '3%',
        containLabel: true,
      },
      xAxis: {
        type: 'category',
        data: valueData![0],
        axisLabel: {
          interval: 0, //坐标刻度之间的显示间隔
          rotate: 45, //调整数值改变倾斜的幅度（范围-90到90）
          color: '#333', //X坐标轴文字的颜色
        },
      },
      yAxis: {
        type: 'value',
        minInterval: 1,
        splitLine: {
          show: true,
          lineStyle: {
            type: 'dashed',
          },
        },
      },
      series: [
        {
          data: valueData![1],
          type: 'bar',
          barWidth: 30,
        },
      ],
    });
  };
  const detCirData = async (data) => {
    const valueData = fliterData(data);
    await nextTick();
    setCirOptions({
      xAxis: {
        type: 'category',
        data: valueData![0],
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      yAxis: {
        type: 'value',
      },
      grid: {
        top: '5%',
        left: '2%',
        right: '4%',
        bottom: '4%',
        containLabel: true,
      },
      series: [
        {
          data: valueData![1],
          type: 'bar',
        },
      ],
    });
  };
  const setLineData = async (data) => {
    const valueData = fliterData(data);
    await nextTick();
    setLineOptions({
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow',
        },
      },
      legend: {},
      grid: {
        top: '6%',
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true,
      },
      xAxis: {
        type: 'value',
        boundaryGap: [0, 0.01],
        minInterval: 1,
      },
      yAxis: {
        type: 'category',
        data: valueData[0].reverse(),
      },
      series: [
        {
          name: '',
          type: 'bar',
          data: valueData[1].reverse(),
        },
      ],
    });
  };
  const handleClick = async (e) => {
    isActive.value = e;
    await setDefaultDateRange(e);
  };
  const setDefaultDateRange = async (e) => {
    let startDate: Date | undefined | string = undefined;
    let endDate: Date | undefined | string = undefined;
    switch (e) {
      case 0:
        startDate = dayjs().startOf('month').format('YYYY-MM-DD');
        endDate = dayjs().format('YYYY-MM-DD');
        break;
      case 1:
        startDate = dayjs().startOf('year').format('YYYY-MM-DD');
        endDate = dayjs().format('YYYY-MM-DD');
        break;
      case 2:
        startDate = dayjs().add(-1, 'week').startOf('week').add(1, 'day').format('YYYY-MM-DD');
        endDate = dayjs().add(-1, 'week').endOf('week').add(1, 'day').format('YYYY-MM-DD');
        break;
      case 3:
        startDate = dayjs().add(-1, 'month').startOf('month').format('YYYY-MM-DD');
        endDate = dayjs().add(-1, 'month').endOf('month').format('YYYY-MM-DD');
        break;
      case 4:
        startDate = dayjs().subtract(1, 'year').startOf('year').format('YYYY-MM-DD');
        endDate = dayjs().subtract(1, 'year').endOf('year').format('YYYY-MM-DD');
        break;
      default:
        startDate = dayjs().startOf('month').format('YYYY-MM-DD');
        endDate = dayjs().format('YYYY-MM-DD');
    }
    await nextTick(async () => {
      await setFieldsValue({
        dateTime: [startDate, endDate],
      });
    });
  };
  return {
    registerForm,
    chartRef,
    chartPieRef,
    chartCirRef,
    chartLineRef,
    isActive,
    handleClick,
    getFieldsValue,
    detCirData,
    setTarData,
    setPieData,
    setLineData,
    list,
    handleSubmit,
  };
};
