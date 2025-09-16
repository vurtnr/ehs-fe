import { computed, getCurrentInstance, ref, unref } from 'vue';
import G6, { IG6GraphEvent } from '@antv/g6';
import type { Graph, NodeConfig } from '@antv/g6';
import { useI18n } from '/@/hooks/web/useI18n';

export const useDevice = (isNcu: boolean, status: number, isDetail: number) => {
  // 当前组件实例
  const instance = getCurrentInstance();

  // 设备渲染div
  const nodeWrap = ref<HTMLElement>();
  // G6 图实例
  const graph = ref<Nullable<Graph>>();
  // G6 实例数据源
  const grapthData = ref<{ nodes: Array<NodeConfig> }>({ nodes: [] });
  // canvans画布的长宽 用作resize时
  const canvansWidth = computed(() => nodeWrap.value?.clientWidth as number);
  const canvansHeight = computed(() => nodeWrap.value?.clientHeight as number);

  const { t } = useI18n();

  const initGraphData = (nodes: Array<NodeConfig>) => {
    if (graph.value) {
      graph.value?.destroy();
    }
    if (nodeWrap.value) {
      const tooltip = new G6.Tooltip({
        offsetX: 0, // 偏移距离
        offsetY: -130,
        trigger: 'mouseenter', // 触发方式 可选 mouseenter，
        getContent(e: IG6GraphEvent) {
          const res0 =
            e?.item?._cfg?.model?.subName != undefined && e?.item?._cfg?.model?.subName != undefined
              ? ` <li style="border-bottom:1px solid #cccccc;float:left;width:100%;margin:0 0 10px 0;padding:0 0 3px 0;">
              <div style="float:left;font-weight:600;color:#111111;font-size:16px;">${t(
                'component.modules.deviceDetails',
              )}</div>
              </li>`
              : '';
          const res1 = ncuTooltip([
            'deviceName',
            `${e?.item?._cfg?.model?.subName}`,
            'deviceNo',
            `${e?.item?._cfg?.model?.itemNo}`,
          ]);
          const resGo =
            e?.item?._cfg?.model?.itemNo != '' && e?.item?._cfg?.model?.itemNo != undefined
              ? `<li><a style="float:right;" href="#/equipment/equipment?itemNo=${
                  e?.item?._cfg?.model?.itemNo
                }">${t('component.modules.deviceDetail')}</a></li>`
              : '';
          const outDivStrat = `<ul id="ncuTooltip" style="list-style:none;padding:0;width:300px;padding: 0 10px;font-size:14px; line-height:28px;">`;
          const outDivEnd = `</ul>`;
          if (isDetail == 1) {
            //场站管理
            const outDiv = outDivStrat + res0 + res1 + resGo + outDivEnd;
            return outDiv;
          } else {
            //模拟场站详情
            const outDiv = outDivStrat + res0 + res1 + res1 + res1 + res1 + resGo + outDivEnd;
            return outDiv;
          }
        },
        itemTypes: ['node'],
      });

      graph.value = new G6.Graph({
        container: nodeWrap.value as HTMLElement,
        width: canvansWidth.value,
        height: canvansHeight.value,
        minZoom: 0.4,
        maxZoom: 1,
        fitView: true,
        plugins: status ? [tooltip] : undefined,
        modes: {
          default: ['drag-canvas', 'zoom-canvas'],
        },
        nodeStateStyles: {
          click: {
            stroke: '#0076FF',
            lineWidth: 2,
          },
        },
        defaultNode: {
          size: [32, 32],
          style: {
            lineWidth: 1,
            fill: '#30D158',
            stroke: '#34C759',
            radius: 4,
          },
          labelCfg: {
            style: {
              fill: '#ffffff',
            },
          },
        },
      });
      //详情tooltip渲染
      const ncuTooltip = (val) => {
        const nameLeft = 'component.modules.' + val[0];
        const nameRight = 'component.modules.' + val[2];
        const tooltipDetail =
          // val[1] != '' && val[1] != undefined ?
          ` <li><div style="font-weight:600;color:#555555;width:120px;display:inline-block;line-height:28px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap; 
          "> 
          ${t(nameLeft)}:
          ${val[1] || ''}
            </div> <div style="font-weight:600;color:#555555;width:150px;display:inline-block;line-height:28px;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap; 
            "> ${t(nameRight)}:
            ${val[3] || ''}
            </div></li>`;
        // : ''
        return tooltipDetail;
      };
      // 图例点击时间
      graph.value.on('node:click', (e) => {
        if (isNcu) {
          const clickNodes = graph.value?.findAllByState('node', 'click');
          clickNodes?.forEach((cn) => {
            graph.value?.setItemState(cn, 'click', false);
          });
          if (e.item != null) {
            graph.value?.setItemState(e.item, 'click', true);
            if (e.item._cfg?.model) {
              instance?.emit('get-data', {
                name: e.item._cfg?.model?.name,
              });
            }
          }
        }
      });

      grapthData.value.nodes = [];
      for (const tcu of nodes) {
        grapthData.value.nodes.push(tcu);
      }
      if (grapthData.value.nodes.length > 0) {
        graph.value?.data(unref(grapthData));
        graph.value?.render();
      }
    }
  };

  const destoryGraph = () => {
    graph.value?.destroy();
  };

  return {
    nodeWrap,
    graph,
    initGraphData,
    destoryGraph,
  };
};
