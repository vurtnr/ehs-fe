<template>
  <div class="grid grid-cols-4 w-full h-[100%]">
    <div class="col-span-1 grid grid-rows-3 echarts h-full">
      <Echarts
        class="w-full row-span-1"
        :loading="loading"
        @handleExport="handleExport"
        :export="1"
        :title="'区域分布'"
        ref="refRegion"
      />
      <Echarts
        class="w-full row-span-1 my-4"
        :loading="loading"
        @handleExport="handleExport"
        :title="'部门分布'"
        :export="2"
        ref="refDepartment"
      />
      <Echarts
        class="w-full row-span-1"
        :loading="loading"
        @handleExport="handleExport"
        :export="3"
        :title="'月份分布'"
        ref="refMoom"
      />
    </div>
    <div class="col-span-2 grid grid-rows-8 mx-3">
      <div class="relative flex justify-between pt-[20px] ml-[30px]">
        <div>
          <a-range-picker v-model:value="time" valueFormat="YYYY-MM-DD" @change="changeTime" />
        <div class="text-center absolute mt-3">
          <div class="text-xl font-600 text-center w-full">
            <div class="calc(100%-25px) inline-block">
              当前选择基地：{{ !!baseName ? baseName : '所有基地' }}
            </div>
            <Popover placement="right">
              <template #content>
                <p>1、【已关闭】状态的隐患不参与数据统计</p>
                <p>2、点击地图气泡也可以选择基地</p>
              </template>
              <div
                class="bg-sky-500 text-white text-lg text-center w-5 h-5 leading-5 rounded-full inline-block ml-1"
                >?</div
              >
            </Popover>
          </div>
          <!-- <button @click="$router.push({path:'/404',query:{status:409}})">onClick</button> -->
          <!-- <Tooltip class="mt-[2px] ml-5" placement="top" :color="'white'" >
            <template #title>
              
            </template>
            <QuestionCircleTwoTone class="text-2xl" />
          </Tooltip> -->
          <!-- <div class="text-blue-400 mt-[3px] clear-left">【已关闭】状态的隐患不参与数据统计</div> -->
        </div>
        </div>
        <div >
          <Select
            v-if="buOptions.length > 1"
            :allowClear="true"
            class="w-50"
            :placeholder="'请选择事业部/产品线'"
            :options="buOptions"
            @change="changeBu"
          />
          <!-- <div v-if="options.length > 1" class="text-center ml-5 text-blue-400 mt-2"> （点击地图气泡也可以选择基地）</div> -->
        </div>
        <div >
          <Select
            v-if="options.length > 1"
            class="w-50"
            :allowClear="true"
            :placeholder="'请选择基地'"
            :options="options"
            @change="changeBase"
          />
          <!-- <div v-if="options.length > 1" class="text-center ml-5 text-blue-400 mt-2"> （点击地图气泡也可以选择基地）</div> -->
        </div>
      </div>
      <Statistics class="row-span-1 w-full" :loading="loading" ref="refReport" />
      <Eath class="row-span-6 w-full mt-3" @changeEchartsId="changeId" />
    </div>
    <div class="col-span-1 grid grid-rows-3">
      <Echarts
        class="w-full row-span-1 !md:mt-0 !md:my-4"
        @handleExport="handleExport"
        :export="5"
        :loading="loading"
        @loadStatus="loadStatus"
        :title="'关闭状态'"
        ref="refClose"
      />
      <Echarts
        class="w-full row-span-1"
        :loading="loading"
        @handleExport="handleExport"
        :export="4"
        :title="'风险等级'"
        ref="refLevel"
      />
      <Echarts
        class="w-full row-span-1"
        :loading="loading"
        @handleExport="handleExport"
        :export="6"
        :title="'隐患类型'"
        ref="refTypes"
      />
      <!-- <Policy class="w-full row-span-1" :loading="loading" :title="'资讯'" /> -->
    </div>
  </div>
</template>
<script lang="ts" setup>
  import { onUpdated, ref } from 'vue';
  import Echarts from './components/echarts.vue';
  import Eath from './components/newEath.vue';
  // import Policy from './components/policy.vue';
  import Statistics from './components/statistics.vue';
  import { userFirstPage } from './hook';
  import { downloadByData } from '/@/utils/file/download';
  import { Select, Popover } from 'ant-design-vue';
  import dayjs from 'dayjs';
  import 'dayjs/locale/zh-cn';
  import { exportIndexChart } from './services';
  import { getBase } from '../modules/hiddenDanger/services';
  import { useUserStore } from '/@/store/modules/user';
import { getOrg } from '/@/views/modules/hiddenDanger/services';
  const time = ref<string[]>([]); //选择的时间区间
  const baseName = ref<string | number>(''); //选择的时间区间
  const baseId = ref<number | string>(''); //点击的基地id
  const cont = ref<number>(0);
  const options = ref<{ label: string; value: number }[]>([]);
  const buOptions = ref<Recordable[]>([])
  const userStore = useUserStore();
  const handleExport = async (type: number, title: string) => {
    let params = <any>{
      export: Number(type),
      base: Number(baseId.value),
      baseName: '',
    };
    if (time.value) {
      params.startTime = time.value[0];
      params.endTime = time.value[1];
    }
    if (baseName.value) {
      params.baseName = String(baseName.value);
    }
    const blob = await exportIndexChart(params);
    downloadByData(
      blob,
      `${baseName.value ? baseName.value : '所有基地'}` +
        '-' +
        title +
        '_' +
        dayjs().format('YYYY-MM-DD HH-mm-ss') +
        '_' +
        dayjs() +
        '.xlsx',
    );
  };
  const changeId = async (id: number | string, base: string | number) => {
    if (!!base) {
      baseName.value = base + '基地';
    } else {
      baseName.value = '所有基地';
    }
    baseId.value = id;
    if (id == '') {
      await changeEchartsId(null, time.value);
    } else {
      await changeEchartsId(id, time.value);
    }
  };
  const changeBu = async(orgId) => {
    let jdList = await getOrg({ orgType: 2,orgId})
    options.value = jdList.map(item=>{
      return {
        label:item.orgName,
        value:item.id
      }
    })
  }
  const changeBase = (val, item) => {
    console.log(val,item,888);
    if (item == undefined) {
      baseName.value = '所有基地';
      baseId.value = '';
      changeEchartsId(null, time.value);
    } else {
      baseName.value = item.label;
      baseId.value = val;
      changeEchartsId(baseId.value, time.value);
    }
  };
  const changeTime = () => {
    if (time.value != null) {
      time.value[0] = String(dayjs(time.value[0]).startOf('day').format('YYYY-MM-DD HH:mm:ss'));
      time.value[1] = String(dayjs(time.value[1]).endOf('day').format('YYYY-MM-DD HH:mm:ss'));
    }
    if (!!baseId.value) {
      changeEchartsId(baseId.value, time.value);
    } else {
      changeEchartsId(null, time.value);
    }
  };
  const {
    loading,
    refRegion,
    refDepartment,
    refMoom,
    loadStatus,
    refTypes,
    refClose,
    refReport,
    refLevel,
    changeEchartsId,
  } = userFirstPage();
  onUpdated(async () => {
    if (cont.value == 0) {
      // console.log('G');
      console.log(userStore.getUserInfo,8998);
      let {role,orgRole} = userStore.getUserInfo
      //如果是超级管理员有所有的bu   不是超管  事业部/产品线只是当前用户绑定的组织
      if(role && role.find(item=>item.roleCode == 'root')){
        let buList = await getOrg({ orgType: 1 })
        buOptions.value = buList.map(item=>{
          return {
            label:item.orgName,
            value:item.id
          }
        })
      }else{
        buOptions.value = orgRole.map(item=>{
          return {
            label:item.orgName,
            value:item.orgId
          }
        })
      }
      
      dayjs.locale('zh-cn');
      cont.value = 1;
      const res = await getBase({
        staffNumber: userStore.getUserInfo.empno,
      });
      res.map((item) => {
        options.value.push({
          label: item.base,
          value: item.baseId,
        });
      });
    }
  });
</script>
<style>
  .ant-card-bordered {
    margin: 0 0 8px 0;
  }
  .ant-card {
    background: none;
    border: none;
  }
</style>
