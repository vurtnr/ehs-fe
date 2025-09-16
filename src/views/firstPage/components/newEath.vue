<template>
  <div id="container" class="w-full" style="height: inherit"></div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { getLatitudeAndLongitude, GetLatAndLngData, getReportCount } from '../services/index';
  import { onMountedOrActivated } from '/@/hooks/core/onMountedOrActivated';
  import { GDPSpeed, LabelsData } from '../data';
  const { AMap } = window as any;
  const positionData = ref<Array<GetLatAndLngData>>([]);
  const id = ref<string | number>('');
  const baseName = ref<string | number>('');
  const infoBase = ref<string>('');
  const todayReport = ref<number>(0);
  const monthReport = ref<number>(0);
  const SOC = ref<string>('CHN');
  const emit = defineEmits(['changeEchartsId', 'getTime']);
  onMountedOrActivated(async () => {
    const infoWindow = new AMap.InfoWindow({
      isCustom: true,
      anchor: 'bottom-center',
      autoMove: true,
      closeWhenClickMap: true,
    });
    positionData.value = await getLatitudeAndLongitude();
    const colors = {};
    // 图片 url
    // image: new URL('../../../assets/images/points.png', import.meta.url).href,
    const getColorByDGP = function (adcode) {
      if (!colors[adcode]) {
        const gdp = GDPSpeed[adcode];
        if (!gdp) {
          colors[adcode] = 'rgb(192,192,192)';
        } else {
          let r = 192;
          let g = 192;
          let b = 192;
          let a = gdp / 10;
          colors[adcode] = 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
        }
      }
      return colors[adcode];
    };

    const disCountry = new AMap.DistrictLayer.Country({
      zIndex: 10,
      SOC: SOC.value,
      depth: 1,
      styles: {
        'nation-stroke': '#555',
        'coastline-stroke': '#0088ff',
        'province-stroke': 'grey',
        fill: function (props) {
          return getColorByDGP(props.adcode_pro);
        },
      },
    });

    const map = new AMap.Map('container', {
      zooms: [4.6, 4.6],
      center: [106.122082, 33.719192],
      zoom: 4.6,
      isHotspot: false,
      mapStyle: 'drankblue',
      defaultCursor: 'pointer',
      layers: [disCountry],
      viewMode: '2D',
    });
    //点击地图空白处查全部数据
    map.on('click', function () {
      emit('changeEchartsId', '');
    });
    //添加批量点位数据
    const markerList = ([] = positionData.value.map((item) => {
      //LabelMarker
      const marketOne = new AMap.Marker({
        position: new AMap.LngLat(Number(item.longitude), Number(item.latitude)),
        offset: new AMap.Pixel(-10, -10),
      });
      // marketOne.setLabel({
      //   direction: 'right',
      //   offset: new AMap.Pixel(-30, 30), //设置文本标注偏移量
      //   content: "<div class='info'>" + item.city + '</div>', //设置文本标注内容
      // });
      return marketOne;
    }));
    // // 将创建的点标记添加到已有的地图实例：
    map.add(markerList);
    markerList.map((item) => {
      item.on('click', showInfoM); //挂载事件
      item.on('mouseover', showInfo); //挂载事件  鼠标接近标点
      item.on('mouseout', showInfo); //挂载事件  鼠标离开标点
    });
    //mark点位鼠标移入移出事件
    async function showInfo(e) {
      for (let i = 0; i < positionData.value?.length; i++) {
        if (
          e.target._position.lng == positionData.value![i].longitude &&
          e.target._position.lat == positionData.value![i].latitude
        ) {
          id.value = positionData.value![i].id as number;
          baseName.value = positionData.value![i].city as string;
          if (!!infoWindow.getIsOpen()) {
            infoWindow.close(map, [
              Number(positionData.value![i].longitude) - 0.5,
              Number(positionData.value![i].latitude) + 1.5,
            ]);
          } else {
            infoWindow.setContent(`<div class="w-50 h-25 rounded-lg bg-gradient-to-b from-cyan-200 via-white to-cyan-200 ">
              <a-spin :spinning="true" />
          </div>`);
            infoWindow.open(map, [
              Number(positionData.value![i].longitude) - 0.5,
              Number(positionData.value![i].latitude) + 1.8,
            ]);
            const res = await getReportCount({ id: positionData.value![i].id });
            infoBase.value = String(positionData.value![i].city);
            todayReport.value = res.todayReport ? res.todayReport : 0;
            monthReport.value = res.monthReport ? res.monthReport : 0;
            infoWindow.setContent(`<div class="w-50 h-25 rounded-lg bg-gradient-to-b from-cyan-200 via-white to-cyan-200 ">
          <div class="text-2xl font-600 text-center">${infoBase.value}基地</div>
          <div class="w-full h-[2px] bg-gray-300"></div>
          <div class="grid grid-cols-2 gap-1 text-xl font-600 text-center">
            <div>当日上报</div>
            <div>当月上报</div>
            <div>${todayReport.value}</div>
            <div>${monthReport.value}</div>
          </div>
          <div class="rotate-45 transform-gpu h-[15px] w-[15px] bg-cyan-200 absolute bottom-[-5px] left-[46%] "></div>
        </div>`);
          }
          // infoWindow.open(map,[Number(positionData.value![i].longitude)-0.5,Number(positionData.value![i].latitude)+1.5])
          break;
        }
      }
    }
    //mark点位click事件
    function showInfoM(e) {
      for (let i = 0; i < positionData.value?.length; i++) {
        if (
          e.target._position.lng == positionData.value![i].longitude &&
          e.target._position.lat == positionData.value![i].latitude
        ) {
          id.value = positionData.value![i].id as number;
          baseName.value = positionData.value![i].city as string;
          break;
        }
      }
      //查找当前点位id的主页面数据
      emit('changeEchartsId', id.value, baseName.value);
    }
    map.on('complete', function () {
      var layer = new AMap.LabelsLayer({
        // 开启标注避让，默认为开启，v1.4.15 新增属性
        collision: false,
        // 开启标注淡入动画，默认为开启，v1.4.15 新增属性
        animation: true,
      });
      for (var i = 0; i < LabelsData?.length; i++) {
        var labelsMarker = new AMap.LabelMarker(LabelsData[i]);
        layer.add(labelsMarker);
      }
      map.add(layer);
    });
  });
</script>

<style>
  .amap-logo {
    display: none;
    opacity: 0 !important;
  }
  .amap-copyright {
    opacity: 0;
  }
  .amap-control {
    display: none;
    opacity: 0 !important;
  }
  .info {
    position: relative;
    margin: 0;
    top: 0;
    right: 0;
    min-width: 0;
    padding: 5px;
    border-radius: 0.25rem;
    background-color: white;
    width: auto;
    border-width: 0;
    box-shadow: 0 2px 6px 0 rgba(114, 124, 245, 0.5);
  }
  .amap-marker-label {
    border: 0;
    background-color: transparent;
  }
</style>
