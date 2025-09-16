<template>
  <BasicForm @register="register" class="form" >
    <template #phone>
      <ChoseCountry
        @change-code="handleChangeCountry"
        @change-phone="handleChangePhone"
        ref="phone"
      />
    </template>
    <template #station>
      <Transfer ref="station" :stationData="stationData" />
    </template>
  </BasicForm>
</template>
<script setup lang="ts">
  import { BasicForm } from '/@/components/Form/index';
  import { t } from '../data';
  import Transfer from './Transfer.vue';
  import { defineProps, ref, onMounted,onBeforeUnmount, nextTick, onUnmounted } from 'vue';
  import { propTypes } from '/@/utils/propTypes';
  import { addObj, editObj, viewObj } from '/@/api/modules/system/sysUserApi';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { ChoseCountry } from '/@/components/Modules';
  import { useUserInfo } from '../hook/userInfo';
  import {watch} from 'vue'

  const emit = defineEmits(['success-and-close']);
  const stationData = ref<number[]>([]);
  const props = defineProps({
    isUpdate: propTypes.bool.def(false),
    id: propTypes.string,
  });
  const { createMessage } = useMessage();

  const station = ref();
  const phone = ref();
  onMounted(() => {
      watch(props,(curr)=>{
        if(curr.id){
          setFormData() 
        } 
      },{immediate:true})
  });

  async function setFormData() {
    nextTick(async () => {
      if (props.isUpdate) {
        const resData = await viewObj(props.id);
        resData.orgIds = resData.userOrgList.map(item=>item.id + '')
        await setFieldsValue({
          ...resData,
        });
        phone.value.handleSetCountryAndPhone(resData.phoneLocationCode, resData.phone);
        stationData.value = resData.deviceOrgIds; //场站数据
        station.value.getInitSelected();
      }
    });
  }
  async function submit() {
    try {
      await validate(); //表单校验
      const params = getFieldsValue();
      console.log(111);
      // params.phoneLocationCode = params.phoneLocationCode ? params.phoneLocationCode : '86';
      // const ids: number[] = station.value.baseStationList.map((item) => item.id);
      // const deviceOrgIds: number[] | undefined = ids?.filter(
      //   (item) => station.value.targetKeys.findIndex((el) => el === item) === -1,
      // );
      console.log(params);
      // props.isUpdate
      //   ? await editObj({
      //       ...params,
      //       roleIds:
      //         typeof params.roleIds === 'string' ? params.roleIds.split(',') : params.roleIds,
      //       id: props.id,
      //       deviceOrgIds: deviceOrgIds.length ? deviceOrgIds : undefined,
      //     })
      //   : await addObj({ ...params, deviceOrgIds: deviceOrgIds.length ? deviceOrgIds : undefined });
      console.log(333);
      props.isUpdate
        ? await editObj({
            ...params,
            id: Number(props.id),
            roleIds: typeof params.roleIds === 'number' ? [params.roleIds] : params.roleIds,
          })
        : await addObj({ ...params });
      props.isUpdate
        ? createMessage.success(t('user.modalForm.editSuccess'))
        : createMessage.success(t('user.modalForm.addSuccess'));
      emit('success-and-close');
    } catch (err) {
      console.log(err);
    }
  }

  const {
    register,
    validate,
    getFieldsValue,
    setFieldsValue,
    resetFields,
    handleChangeCountry,
    handleChangePhone,
  } = useUserInfo();

  defineExpose({
    submit,
  });
</script>
