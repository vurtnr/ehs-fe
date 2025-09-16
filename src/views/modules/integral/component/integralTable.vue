<template>
  <BasicTable @register="registerTable" />
  <div class="w-full flex pt-2 justify-end absolute right-10 bottom-4px z-1">
      <Space>
        <a-button type="primary" @click="handleClose" >{{
          t('关闭')
        }}</a-button>
      </Space>
    </div>
</template>

<script setup lang="ts">
import { useI18n } from '/@/hooks/web/useI18n';
import { propTypes } from '/@/utils/propTypes';
import { BasicTable } from '/@/components/Table';
import { useIntegralTable } from '../hooks/useTable';
const { t } = useI18n();
const props = defineProps({
    id: propTypes.number.def(0),
    orgId:propTypes.number.def(0),
    action: propTypes.string.def('reject'),
  });
const emit = defineEmits(['close-modal']);
const {registerTable} = useIntegralTable(props.id,props.orgId)
const handleClose = ()=>{
  emit('close-modal')
}
</script>


