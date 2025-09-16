import { basicProps } from '../components/props';
import { ref, Ref, defineProps } from 'vue';
import { useECharts } from '/@/hooks/web/useECharts';
export const useEchart = () => {
  const chartRef = ref<HTMLDivElement | null>();
  const { setOptions } = useECharts(chartRef as Ref<HTMLDivElement>);
  const props = defineProps({
    ...basicProps,
    loading: Boolean,
  });
  const adminEcharts = async (data, title, xData) => {
    if (title.indexOf('分布') != -1) {
      setOptions({
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            lineStyle: {
              width: 1,
              color: '#019680',
            },
          },
          formatter: function (params) {
            let relVal = params[0].axisValueLabel + '<br>隐患' + ' : ' + params[0].value;
            return relVal;
          },
        },
        grid: { left: '1%', right: '1%', top: '2%', bottom: '1%', containLabel: true },
        xAxis: {
          type: 'category',
          data: xData,
          axisLabel: {
            interval: 0,
            rotate: -60,
            width: 80,
            overflow: 'truncate',
          },
          silent: true
        },
        yAxis:
          title == '月份分布'
            ? [
              {
                type: 'value',
                name: 'bar',
                minInterval: 1,
                min: 0,
              },
              {
                type: 'value',
                name: 'line',
                min: 0,
                axisLabel: {
                  show: false,
                },
              },
            ]
            : [
              {
                type: 'value',
                minInterval: 1,
              },
            ],
        axisLine: {
          lineStyle: {
            color: '#cccccc',
          },
        },
        series:
          title == '月份分布'
            ? [
              {
                name: '隐患',
                data: data,
                type: 'bar',
                barMaxWidth: 20,
              },
              {
                name: '',
                data: data,
                type: 'line',
                yAxisIndex: 1,
              },
            ]
            : [
              {
                name: '隐患',
                data: data,
                type: 'bar',
                barMaxWidth: 20,
              },
            ],
        dataZoom: [
          {
            // type: 'inside',
            // start:0,
            // end:11,
            type: 'slider',
            startValue: 0,
            endValue: 11,
            moveHandleSize: 7,
            // show: title == '区域分布' ? true : false,
            show: xData?.length > 12 ? true : false,
            zoomLock: true,
            height: 20,
            bottom: 0,
            brushSelect: false
          }
        ]
      });
    } else {
      setOptions({
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            lineStyle: {
              width: 1,
              color: '#019680',
            },
          },
        },
        series: [
          {
            name: '',
            type: 'pie',
            // radius: '70%',
            radius: ['40%', '70%'],
            center: ['50%', '50%'],
            data: data,
            label: {
              formatter: '{b} \n {d}%',
              color: '#777777',
            },
            itemStyle: {
              borderRadius: 10,
              borderColor: '#f7f2f2',
              borderWidth: 2
            },
            animationType: 'scale',
            emphasis: {
              label: {
                show: true,
                fontSize: 15,
                fontWeight: 'bold',
                color: '#000',
              }
            },
            animationEasing: 'exponentialInOut',
            animationDelay: function () {
              return Math.random() * 400;
            },
          },
        ],
      });
    }
  };
  return {
    ...props,
    chartRef,
    adminEcharts,
  };
};
