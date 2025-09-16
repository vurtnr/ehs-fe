<template>
  <div class="treeDiv w-80 m-4">
    <div class="flex w-full justify-around mt-2">
      <Button type="primary"  @click="addOrigintionModal">添加组织</Button>
      <Button type="primary"  @click="openAssignModal">分配人员</Button>
    </div>
  <BasicTree
    class="bg-white m-4 mr-0 overflow-hidden treeBox"
    :treeData="selectStore.treeData"
    toolbar
    search
    showIcon
    defaultExpandLevel="3"
    :clickRowToExpand="false"
    :fieldNames="{ key: 'id', title: 'name' }"
    @drop="onDrop"
    v-model:expandedKeys="expandedKeys"
    @expand="expandFun"
    @select="selectKey"
  > 
    <template #title="{ id, name, orgType, status }">
      <div
        style="width: 100%; min-height: 20px; display: flex"
        v-if="!editing[id]"
        @mouseenter="moveover(id)"
        @mouseleave="moveout(id)"
      >
        <span class="node-title w-40 overflow-hidden overflow-ellipsis" :class="status == 1 ? 'text-[#ccc]' : ''" :title="name">{{
          name
        }}</span>
        <div >
          <span class="w-2.3 h-2.3 dot" v-auth="['system:org:changeOrgNodeStatus']" :class="status == 0 ? 'bg-[#00dd00]' : 'bg-[#ccc]'" v-if="orgType != '0'" @click="changeOrgNodeStatus(Number(id),status)" title="点击修改状态"></span>
          <span v-if="hovering[id]" class="pl-5px">
            <span class="pl-5px">
              <!-- <Icon icon="ant-design:edit-outlined" title="编辑" @click.stop="startEdit(id,orgType)" /> -->
              <Icon icon="ant-design:edit-outlined" title="编辑" @click.stop="startEdit(id)" />
            </span>
            <span class="pl-5px" v-if="orgType !== '4'">
              <Icon
                icon="ant-design:plus-circle-outlined"
                title="添加"
                @click.stop="addNode(id, orgType)"
              />
            </span>
            <span class="pl-5px" v-if="orgType !== '0'">
              <Icon icon="ant-design:minus-circle-outlined" title="删除" @click="showModal(id)" />
            </span>
          </span>
        </div>
      </div>
      <div v-else>
        <a-input
          ref="new"
          type="text"
          :bordered="false"
          :maxlength="10"
          class="editInput"
          v-model:value="editingTitle[id]"
          @keydown.enter="onBlur(id)"
        />
        <Icon
          icon="ant-design:check-circle-outlined"
          class="pl-5px"
          @click="onBlur(id)"
          title="确认"
        />
        <Icon
          icon="ant-design:close-circle-outlined"
          class="pl-5px"
          @click="cancel(id)"
          title="取消"
        />
      </div>
    </template>
  </BasicTree>
  <Modal
    v-model:visible="deleteVisible"
    :closable="false"
    :maskClosable="false"
    title="是否确认删除？"
    @ok="deleteNode"
  >
    <!-- <p>是否确认删除?</p> -->
  </Modal>
  </div>
</template>
<script lang="ts" setup>
  import { Icon } from '/@/components/Icon';
  import { BasicTree } from '/@/components/Tree/index';
  import { useTree } from './hooks/useTree';
  import { Modal,Button } from 'ant-design-vue';
  const emit = defineEmits(['openModal','openOrginationModal','openAssignModal']);
  const {
    selectKey,
    moveover,
    moveout,
    onBlur,
    addNode,
    changeOrgNodeStatus,
    cancel,
    onDrop,
    deleteNode,
    showModal,
    deleteVisible,
    editing,
    expandFun,
    hovering,
    startEdit,
    editingTitle,
    expandedKeys,
    selectStore,
    addOrigintionModal,
    openAssignModal
  } = useTree(emit);

  
</script>
<style scoped lang="less">
  :deep(.editInput) {
    padding: 0;
    margin-right: 5px;
    width: 80%;
    height: 24px;
    border-bottom: 1px solid #333;
  }
  :deep(.ant-spin-nested-loading){
    height: calc(100% - 40px);
    overflow: auto;
  }
  .treeDiv{
    // justify-around
    height: unset !important;
    background-color: #fff;
    .treeBox{
      height: calc(100% - 60px) !important;
      overflow: auto;
    }
  }
  .vben-tree{
    margin-top: 0.5rem !important;
  }
  .dot{
    display: inline-block;
    border-radius: 50%;
    position: absolute;
    right: 6px;
    top: 6px;
    
  }
</style>
