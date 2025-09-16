<template>
  <div ref="drawer">
    <BasicDrawer
      @register="register"
      :isDetail="true"
      width="50%"
      v-bind="$attrs"
      :closable="false"
      :getContainer="() => $refs.drawer"
    >
      <template #titleToolbar>
        <Spin :spinning="loading">
          <a-button
            type="primary"
            :disabled="buttons.indexOf('4') == -1 && buttons.indexOf('5') == -1"
            @click="handlebtn('reject')"
            class="mr-2"
            >{{ infoList.state === '1' ? t('驳回') : t('退回') }}</a-button
          >
          <a-button
            type="primary"
            :disabled="
              buttons.indexOf('1') == -1 && buttons.indexOf('6') == -1 && buttons.indexOf('8') == -1
            "
            @click="handlebtn('assign')"
            class="mr-2"
            >{{ t('指派') }}</a-button
          >
          <a-button
            type="primary"
            @click="handlebtn('complete')"
            :disabled="buttons.indexOf('2') == -1"
            class="mr-2"
            >{{ t('完成') }}</a-button
          >
          <a-button
            type="primary"
            :disabled="buttons.indexOf('3') == -1"
            class="mr-2"
            @click="handlebtn('test')"
            >{{ t('验证') }}</a-button
          >
          <a-button
            type="primary"
            :disabled="!(infoList.state != 8 && buttons.indexOf('10') != -1)"
            @click="handlebtn('close')"
            >{{ t('关闭') }}</a-button
          >
        </Spin>
      </template>
      <div class="w-full h-full">
        <div class="w-11/12 h-full mx-auto flex flex-col space-y-4">
          <div class=" ">
            <div class="text-2xl font-bold">
              {{ infoList.baseName }}--{{ infoList.factoryAreaName }}--{{ infoList.workshopName
              }}{{ infoList.location ? `--${infoList.location}` : '' }}
            </div>
            <div
              class="mt-4 border-2"
              :class="`${infoList.state < 5 ? 'bg-[#FCFFE6]' : 'bg-[#FDC9C9]'} ${
                infoList.state < 5 ? 'border-[#EAFF8F]' : 'border-[#FF7A8A]'
              }`"
            >
              <div class="ml-2 mt-2">
                <div class="text-lg font-bold pt-3">
                  <CheckCircleTwoTone
                    two-tone-color="#52c41a"
                    :style="{
                      fontSize: '30px',
                    }"
                    v-if="
                      infoList.state == 1 ||
                      infoList.state == 2 ||
                      infoList.state == 4 ||
                      infoList.state == 3
                    "
                  />
                  <ExclamationCircleTwoTone
                    two-tone-color="#F45858FF"
                    :style="{
                      fontSize: '30px',
                    }"
                    v-if="
                      infoList.state == 5 ||
                      infoList.state == 6 ||
                      infoList.state == 7 ||
                      infoList.state == 8
                    "
                  />
                  <span
                    :class="`${infoList.state < 5 ? 'text-[#52c41a]' : 'text-red-500'}`"
                    class="ml-2"
                    >{{ state['s' + infoList.state] }}</span
                  >
                </div>
                <div class="ml-5" v-if="infoList.state == 1">
                  上报人：{{ infoList.createBy }}--{{ infoList.department }}
                </div>
                <div class="ml-5" v-else-if="infoList.state == 2">
                  <div>被指派人：{{ infoList.sortedInfo[0].assignor }}</div>
                  <div>要求完成时间：{{ infoList.sortedInfo[0].requireCompleteTime }}</div>
                </div>
                <div class="ml-5" v-else-if="infoList.state == 3">
                  <div>改善人：{{ infoList.sortedInfo[0].complete }}</div>
                  <div>完成时间：{{ infoList.sortedInfo[0].completeTime }}</div>
                </div>
                <div class="ml-5" v-else-if="infoList.state == 4">
                  <div>验证人：{{ infoList.sortedInfo[0].verify }}</div>
                  <div>验证时间：{{ infoList.sortedInfo[0].verifyTime }}</div>
                </div>
                <div class="ml-5" v-else-if="infoList.state == 5">
                  驳回原因：{{ infoList.sortedInfo[0].reasonsRejection }}
                </div>
                <div class="ml-5" v-else-if="infoList.state == 6">
                  不通过原因：{{ infoList.sortedInfo[0].reasonsRejection }}
                </div>
                <div class="ml-5" v-else-if="infoList.state == 7">
                  退回原因：{{ infoList.sortedInfo[0].reasonsRejection }}
                </div>
                <div class="ml-5" v-else-if="infoList.state == 8">
                  关闭原因：{{ infoList.sortedInfo[0].reasonsRejection }}
                </div>
                <div class="ml-5" v-else-if="infoList.state == 10">
                  关闭原因：{{ infoList.sortedInfo[0].reasonsRejection }}
                </div>
                <div class="mt-2 h-2"></div>
              </div>
            </div>
          </div>
          <div class="h-[35%]">
            <div class="bg-white mt-2 h-full overflow-y-auto border-2">
              <div class="flex relative">
                <span class="mt-2 ml-2 text-xl font-bold">隐患描述</span>
                <Tag color="cyan" class="absolute right-10 top-3">{{
                  userStore.getUserInfo.tenantName
                }}</Tag>
              </div>
              <div class="mt-2 ml-4">
                <div>隐患编号：{{ infoList.hiddenDangerNo }}</div>
                <div>隐患描述：{{ infoList.description }}</div>
                <div style="flex-flow: column" class="overflow-hidden">
                  <ImagePreviewGroup v-if="imgList.length">
                    <Image
                      v-for="(item, index) in imgList"
                      class="h-[100%] w-[100%]"
                      :key="index"
                      :width="200"
                      :height="100"
                      :src="`${globalLocation}${item}`"
                    />
                  </ImagePreviewGroup>
                </div>
                <div class="z-999">可能后果：{{ infoList.consequence }}</div>
                <div v-show="infoList.checkType">检查类型：{{ infoList.checkType }}</div>
                <div v-show="infoList.troubleType">隐患类型：{{ infoList.troubleType }}</div>
                <div v-show="infoList.type">风险等级：{{ infoList.type }}</div>
              </div>
              <div class="mt-4"></div>
            </div>
          </div>
          <!-- <div class="mt-4">
            <span class="text-xl font-bold">可能后果</span>
            <div class="bg-white mt-2 min-h-60px max-h-smallList overflow-y-auto border-2">
              {{ infoList.consequence }}
            </div>
          </div> -->
          <div class="mt-6 max-h-middleList overflow-y-auto border-2">
            <div class="mt-2 ml-2 text-xl font-bold">处理过程</div>
            <div class="mt-4"></div>
            <div class="ml-4">
              <Timeline>
                <TimelineItem v-for="(item, index) in infoList.sortedInfo" :key="index">
                  <div v-if="item.type === 1">
                    <span class="ml-2">{{ item.reportTime }}</span> <br />
                    <div class="ml-4">
                      <span>{{ item.report }} 上报成功</span><br />
                      <span>上报时间</span>
                      <span class="ml-2">{{ item.reportTime }}</span>
                    </div>
                  </div>
                  <div v-else-if="item.type === 2">
                    <span class="ml-2">{{ item.assignTime }}</span> <br />
                    <div class="ml-4">
                      <span>
                        {{ item.assignPeople }}
                        {{ infoList.sortedInfo[index + 1]?.type === 2 ? ' 重新指派 ' : ' 指派 ' }}
                        {{ item.assignor }} 整改
                      </span>
                      <br />
                      <!-- <span>上级主管：<span>xxx-xxx</span></span
                      ><br /> -->
                      <span>指派时间</span>
                      <span class="ml-2">{{ item.assignTime }}</span> <br />
                      <span v-if="item.reassignReason"
                        >重新指派理由：{{ item.reassignReason }}<br
                      /></span>
                      <span v-if="item.suggest">处理建议：{{ item.suggest }}<br /></span>
                      <span>要求完成时间：{{ item.requireCompleteTime }}<br /></span>
                      <span v-if="!(infoList.sortedInfo[index + 1]?.type === 8)">
                        上报人激励积分：<span>{{ item.integral }}</span>
                      </span>
                    </div>
                  </div>
                  <div v-else-if="item.type === 3">
                    <span class="ml-2 whitespace-nowrap">{{ item.updateTime }}</span>
                    <br />
                    <div class="ml-4">
                      <span class="whitespace-nowrap">{{ item.complete }} 完成 </span><br />
                      <span>改善时间</span>
                      <span class="ml-2 whitespace-nowrap">{{
                        dayjs(item.completeTime).format('YYYY-MM-DD')
                      }}</span>
                      <br />
                      <span class="whitespace-nowrap">改善措施：</span>
                      <span>
                        {{ item.completeProcess }}
                        <br />
                      </span>
                      <span style="flex-flow: column">
                        <span>完成图片：</span>
                        <span v-show="item.imgIds">
                          <ImagePreviewGroup>
                            <Image
                              v-for="(imgUrl, imgIndex) in item.imgIds.split(',')"
                              :key="imgIndex"
                              :width="40"
                              :src="`${globalLocation}${imgUrl}`"
                              class="mr-1"
                            />
                          </ImagePreviewGroup>
                        </span>
                      </span>
                    </div>
                  </div>
                  <div v-else-if="item.type === 4">
                    <span class="ml-2">{{ item.updateTime }}</span>
                    <br />
                    <div class="ml-4">
                      <span>{{ item.verify }} 完成核验</span>
                      <br />
                      <span>核验时间</span>
                      <span class="ml-2">{{ item.verifyTime }}</span
                      ><br />
                      <span v-if="item.verifyResults"
                        >验证结果：<span>{{ item.verifyResults }}</span
                        ><br
                      /></span>
                      <span>
                        被指派人积分：
                        <span>{{ item.assigneePoints }}</span> </span
                      ><br />
                      <span>
                        实际完成人积分：
                        <span>{{ item.incentivePoints }}</span>
                      </span>
                    </div>
                  </div>
                  <div v-else-if="item.type === 5">
                    <span class="ml-2">{{ item.rejectTime }}</span>
                    <br />
                    <div class="ml-4">
                      <span>{{ item.reject }} 驳回</span>
                      <br />
                      <span>驳回时间</span>
                      <span class="ml-2">{{ item.rejectTime }}</span>
                      <br />
                      <span>驳回原因：</span>
                      <span class="ml-2">{{ item.reasonsRejection }}</span>
                    </div>
                  </div>
                  <div v-else-if="item.type === 7">
                    <span class="ml-2">{{ item.rejectTime }} </span>
                    <br />
                    <div class="ml-4">
                      <span>{{ item.reject }} 核验不通过</span><br />
                      <span>核验时间</span>
                      <span class="ml-2">{{ item.rejectTime }}</span
                      ><br />
                      <span>不通过原因：</span>
                      <span class="ml-2">{{ item.reasonsRejection }}</span>
                    </div>
                  </div>
                  <div v-else-if="item.type === 8">
                    <span class="ml-2">{{ item.rejectTime }}</span>
                    <br />
                    <div class="ml-4">
                      <span>{{ item.reject }} 退回</span><br />
                      <span>退回时间</span>
                      <span class="ml-2">{{ item.rejectTime }}</span
                      ><br />
                      <span>退回原因：</span>
                      <span class="ml-2">{{ item.reasonsRejection }}</span>
                    </div>
                  </div>
                  <div v-else-if="item.type === 9">
                    <span class="ml-2">{{ item.rejectTime }}</span>
                    <br />
                    <div class="ml-4">
                      <span
                        >{{ item.reject }}
                        {{ item.reject === null || item.reject === '' ? '自动关闭' : '关闭' }}</span
                      ><br />
                      <span>关闭时间</span>
                      <span class="ml-2">{{ item.rejectTime }}</span
                      ><br />
                      <span>关闭原因：</span>
                      <span class="ml-2">{{ item.reasonsRejection }}</span>
                    </div>
                  </div>
                  <div v-else-if="item.type === 10">
                    <span class="ml-2">{{ item.rejectTime }}</span>
                    <br />
                    <div class="ml-4">
                      <span>{{ item.reject }} 编辑隐患</span><br />
                      <span>操作人</span>
                      <span class="ml-2">{{ item.reportAgain }}</span
                      ><br />
                      <span>操作时间</span>
                      <span class="ml-2">{{ item.reportAgainTime }}</span
                      ><br />
                      <span>操作内容</span>
                      <span class="ml-2">编辑隐患</span>
                    </div>
                  </div>
                  <div v-else>
                    <span class="ml-2">{{ item.reportAgainTime }}</span>
                    <br />
                    <div class="ml-4">
                      <span>{{ item.reportAgain }} 再次上报</span><br />
                      <span>再次上报时间</span>
                      <span class="ml-2">{{ item.reportAgainTime }}</span>
                    </div>
                  </div>
                </TimelineItem>
              </Timeline>
            </div>
          </div>
        </div>
      </div>
      <BackTop />
    </BasicDrawer>
  </div>
</template>

<script setup lang="ts">
  import { ref } from 'vue';
  import { state } from '../tableData';
  import dayjs from 'dayjs';
  import { BasicDrawer, useDrawerInner } from '/@/components/Drawer';
  import { useI18n } from '/@/hooks/web/useI18n';
  import {
    ImagePreviewGroup,
    Image,
    Timeline,
    TimelineItem,
    BackTop,
    Spin,
    Tag,
  } from 'ant-design-vue';
  import {
    CheckCircleTwoTone,
    // CloseCircleTwoTone,
    ExclamationCircleTwoTone,
  } from '@ant-design/icons-vue';
  import { info } from '../services';
  import { useGlobSetting } from '/@/hooks/setting';
  import { useUserStore } from '/@/store/modules/user';

  const { globalLocation } = useGlobSetting();
  const userStore = useUserStore();
  const { t } = useI18n();
  let hiddenDangerNo = '';
  let id = 0;
  // 单条隐患详情
  const infoList = ref<any>({});
  const imgList = ref<string[]>([]);
  const buttons = ref<string[]>([]);
  const loading = ref<boolean>(true);
  const [register] = useDrawerInner(async (data) => {
    hiddenDangerNo = data;
    await loadDrawer();
  });
  const emit = defineEmits(['handleClick']);
  async function loadDrawer() {
    loading.value = true;
    if (!!hiddenDangerNo) {
      infoList.value = {};
      imgList.value = [];
      infoList.value = await info({ hiddenDangerNo });
      // console.log(infoList.value.button)
      buttons.value = infoList.value.button;
      id = infoList.value.id;
      if (infoList.value.imgIds) {
        imgList.value = infoList.value.imgIds.split(',');
      }
    }
    loading.value = false;
  }
  function handlebtn(action: string) {
    if (action == 'assign') {
      emit('handleClick', id, action, Number(infoList.value.state), infoList.value.createTime);
    } else if (action == 'complete') {
      emit('handleClick', id, action, Number(infoList.value.state), infoList.value.assignTime);
    } else if (action == 'test') {
      emit('handleClick', id, action, Number(infoList.value.state), infoList.value.completeTime);
    } else if (action == 'close') {
      emit('handleClick', id, action);
    } else {
      emit('handleClick', id, action, Number(infoList.value.state));
    }
  }
  defineExpose({
    loadDrawer,
  });
</script>

<style >
.ant-image-img{
  height: 100%;
}
</style>
