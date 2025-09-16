<template>
  <div :class="prefixCls">
    <Popover
      title=""
      trigger="click"
      placement="bottomRight"
      :overlayClassName="`${prefixCls}__overlay`"
      @visibleChange="handleVisibleChange"
    >
      <Badge :count="count" size="small" :numberStyle="numberStyle">
        <BellOutlined />
      </Badge>
      <template #content>
        <div>
          <List
            item-layout="vertical"
            size="large"
            :pagination="pagination"
            :data-source="fileList"
          >
            <template #renderItem="{ item }">
              <ListItem key="item.id">
                <div class="flex items-center space-x-4">
                  <div class="font-bold">{{ item.fileName }}</div>
                  <Tag v-if="item.status === 3" color="blue">{{ t('component.did') }}</Tag>
                  <Tag v-if="item.status === 2" color="green">{{ t('component.finish') }}</Tag>
                  <Tag v-if="item.status === 1" color="processing"
                    ><template #icon> <SyncOutlined :spin="true" /> </template
                    >{{ t('component.doing') }}</Tag
                  >
                  <Icon
                    v-if="item.status !== 1"
                    icon="ant-design:download-outlined"
                    :size="20"
                    color="#0066FF"
                    :title="t('component.download')"
                    class="cursor-pointer"
                    @click="downloadFile(item.url, item.id)"
                  />
                </div>
              </ListItem>
            </template>
          </List>
        </div>
      </template>
    </Popover>
  </div>
</template>
<script lang="ts">
  import { defineComponent, ref, computed } from 'vue';
  import { Popover, Badge, Tag } from 'ant-design-vue';
  import { BellOutlined, SyncOutlined } from '@ant-design/icons-vue';
  import { tabListData, ListItem } from './data';
  import { useDesign } from '/@/hooks/web/useDesign';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { queryExpertList, downLoadTsData } from '/@/api/modules/system/sysConfigApi';
  import { useGlobSetting } from '/@/hooks/setting';
  import { Icon } from '/@/components/Icon/index';
  import { List } from 'ant-design-vue';
  import { useAppStore } from '/@/store/modules/app';
  import { useI18n } from '/@/hooks/web/useI18n';

  export default defineComponent({
    components: {
      Popover,
      BellOutlined,
      Badge,
      List,
      ListItem: List.Item,
      Icon,
      Tag,
      SyncOutlined,
    },
    setup() {
      const { globalLocation } = useGlobSetting();
      const { t } = useI18n();
      const appStore = useAppStore();
      const { prefixCls } = useDesign('header-notify');
      const { createMessage } = useMessage();
      const listData = ref(tabListData);
      const timer = ref<TimeoutHandle>();
      const fileList = ref<Array<{ id: number; fileName: string; url: string }>>([]);
      const loading = ref<boolean>(false);
      const count = computed(() => appStore.getCount);

      function onNoticeClick(record: ListItem) {
        createMessage.success('你点击了通知，ID=' + record.id);
        // 可以直接将其标记为已读（为标题添加删除线）,此处演示的代码会切换删除线状态
        record.titleDelete = !record.titleDelete;
      }

      async function polling() {
        clearTimeout(timer.value);
        await appStore.selectDownloadCount();
        timer.value = setTimeout(polling, 5 * 60 * 1000);
      }
      polling();

      async function handleVisibleChange() {
        fileList.value = await queryExpertList();
      }

      async function downloadFile(url: string, id: number) {
        await downLoadTsData({ id });
        await appStore.selectDownloadCount();
        await handleVisibleChange();
        window.open(globalLocation + url);
      }

      const pagination = {
        pageSize: 10,
      };
      return {
        prefixCls,
        listData,
        count,
        onNoticeClick,
        handleVisibleChange,
        globalLocation,
        loading,
        pagination,
        fileList,
        downloadFile,
        t,
        numberStyle: {
          top: '12px',
          right: '5px',
        },
      };
    },
  });
</script>
<style lang="less">
  @prefix-cls: ~'@{namespace}-header-notify';

  .@{prefix-cls} {
    padding-top: 2px;

    &__overlay {
      max-width: 360px;
    }

    .ant-tabs-content {
      width: 300px;
    }

    .ant-badge {
      font-size: 18px;

      .ant-badge-multiple-words {
        padding: 0 4px;
      }

      svg {
        width: 0.9em;
      }
    }
  }
</style>
