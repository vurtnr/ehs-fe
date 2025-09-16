<template>
  <div class="w-full bg-white m-4 mr-0 overflow-hidden relative">
    <div class="mt-15px mr-15px text-right">
      <a-button type="primary" :loading="loading" @click="downLoad">导出</a-button>
      <!-- <a-button type="primary" class="ml-5px" @click="showModel">导入</a-button> -->
    </div>
    <template
      v-if="selectObj.orgType == '0' || selectObj.orgType == '1' || selectObj.orgType == '2' || selectObj.orgType == '3' "
    >
      <div class="w-full contentDiv">
        <BasicForm @register="register" />
      </div>
      <div class="text-center   w-full" v-if="selectObj.orgType !== '0'">
        <a-button type="primary" @click="handleSubmit">提交</a-button>
      </div>
      <div class="text-center   w-full"  v-if="selectObj.orgType == '0' && companyData.length > 0">
        <a-button type="primary" @click="handleSubmit">保存</a-button>
      </div>
    </template>
  </div>
  <Modal @register="registerModal" />
</template>
<script lang="ts">
  import type { TreeSelectProps } from 'ant-design-vue';
  import { useModal } from '/@/components/Modal';
  import Modal from './BatchAdd.vue';
  import { defineComponent, ref, watch, computed, onUnmounted, unref } from 'vue';
  import { useSelectStore } from './store';
  import { downloadByData } from '/@/utils/file/download';
  import { useMessage } from '/@/hooks/web/useMessage';
  import { BasicForm, useForm, FormSchema } from '/@/components/Form';
  import { useUserStore } from '/@/store/modules/user';
  import { changeTenant } from '/@/views/firstPage/services';
  import { ApiSelect } from '/@/components/Form';
  const userStore = useUserStore();
  const { createSuccessModal } = useMessage();
  import dayjs from 'dayjs';
  import {
    selectOrgUserByOrgId,
    updateOrAddOrgUser,
    getEhsEmpData,
    exportOrgUser,
  } from '/@/api/modules/setUp/organization';

  export default defineComponent({
    components: { Modal, BasicForm },
    setup() {
      const ceo = ref([])
      const cwfzc = ref([])
      const zxzc = ref([])
      const qqcpzc = ref([])
      const ywrlzyb = ref([])
      const jtrlzyb = ref([])
      const EHSglyjkfzr = ref([])
      const jtehsgly = ref([])
      const jtehs = ref([])
      const values = ref<Array<string>>([]);
      const BUresponsible = ref<Array<string>>([]);
      const EHSresponsible = ref<Array<string>>([]);
      const HRresponsible = ref<Array<string>>([]);
      const HRresponBase = ref<Array<string>>([]);
      const treeData = ref<TreeSelectProps['treeData']>();
      const selectStore = useSelectStore();
      const loading = ref<boolean>(false);
      const keyword = ref<string>('');
      const keywordBU = ref<string>('');
      const keywordEHS = ref<string>('');
      const keywordHR = ref<string>('');
      const keywordHRBase = ref<string>('');
      const type = ref('');
      const showType = ref<string>('');
      const selectObj = computed(() => selectStore.getSelect);
      const [registerModal, { openModal }] = useModal();
      const FormSchemas: Array<FormSchema> = [
        {
          field: 'ceo',
          label: '董事长CEO',
          colProps: {
            span: 13,
          },
          rules: [{ required: true, trigger: 'blur', type: 'array' }],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              disabled:true,
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keyword.value,
              },
              onSearch: (value: string) => {
                keyword.value = value;
              },
              // immediate: true,
              // mode: 'multiple',
            };
          },
        },
        {
          field: 'cwfzc',
          label: '常务副总裁',
          colProps: {
            span: 13,
          },
          rules: [{ required: true, trigger: 'blur', type: 'array' }],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              disabled:true,
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keyword.value,
              },
              onSearch: (value: string) => {
                keyword.value = value;
              },
              // immediate: true,
              // mode: 'multiple',
            };
          },
        },
        {
          field: 'zxzc',
          label: '执行总裁',
          colProps: {
            span: 13,
          },
          rules: [{ required: true, trigger: 'blur', type: 'array' }],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keyword.value,
              },
              onSearch: (value: string) => {
                console.log(value,789);
                
                keyword.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          field: 'qqcpzc',
          label: '全球产品总裁',
          colProps: {
            span: 13,
          },
          rules: [{ required: true, trigger: 'blur', type: 'array' }],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keyword.value,
              },
              onSearch: (value: string) => {
                keyword.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          field: 'ywrlzyb',
          label: '业务人力资源部',
          colProps: {
            span: 13,
          },
          rules: [{ required: true, trigger: 'blur', type: 'array' }],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keyword.value,
              },
              onSearch: (value: string) => {
                keyword.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          field: 'jtrlzyb',
          label: '集团人力资源部',
          colProps: {
            span: 13,
          },
          rules: [{ required: true, trigger: 'blur', type: 'array' }],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keyword.value,
              },
              onSearch: (value: string) => {
                keyword.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          field: 'EHSglyjkfzr',
          label: 'EHS管理与监控负责人',
          colProps: {
            span: 13,
          },
          rules: [{ required: true, trigger: 'blur', type: 'array' }],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keyword.value,
              },
              onSearch: (value: string) => {
                keyword.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          field: 'jtehsgly',
          label: '集团EHS管理员',
          colProps: {
            span: 13,
          },
          rules: [{ required: true, trigger: 'blur', type: 'array' }],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keyword.value,
              },
              onSearch: (value: string) => {
                keyword.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          field: 'jtehs',
          label: '集团EHS',
          colProps: {
            span: 13,
          },
          rules: [{ required: true, trigger: 'blur', type: 'array' }],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keyword.value,
              },
              onSearch: (value: string) => {
                keyword.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          field: 'EHSvalues',
          label: '基地EHS负责人',
          colProps: {
            span: 13,
          },
          rules: [{ required: true, trigger: 'blur', type: 'array' }],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keyword.value,
              },
              onSearch: (value: string) => {
                keyword.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          field: 'values',
          label: '基地负责人',
          colProps: {
            span: 13,
          },
          rules: [
            {
              required: true,
              trigger: 'blur',
              type: 'array',
            },
          ],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keyword.value,
              },
              onSearch: (value: string) => {
                keyword.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          label: 'BU 负责人',
          field: 'BUresponsible',
          colProps: {
            span: 13,
          },
          rules: [
            {
              required: true,
              trigger: 'blur',
              type: 'array',
            },
          ],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keywordBU.value,
              },
              onSearch: (value: string) => {
                keywordBU.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          label: 'BU EHS负责人',
          field: 'EHSresponsible',
          colProps: {
            span: 13,
          },
          rules: [
            {
              required: true,
              trigger: 'blur',
              type: 'array',
            },
          ],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keywordEHS.value,
              },
              onSearch: (value: string) => {
                keywordEHS.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          label: 'BU HR负责人',
          field: 'HRresponsible',
          colProps: {
            span: 13,
          },
          rules: [
            {
              required: true,
              trigger: 'blur',
              type: 'array',
            },
          ],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keywordHR.value,
              },
              onSearch: (value: string) => {
                keywordHR.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
        {
          label: '基地HR负责人',
          field: 'HRresponBase',
          colProps: {
            span: 13,
          },
          rules: [
            {
              required: true,
              trigger: 'blur',
              type: 'array',
            },
          ],
          component: 'ApiSelect',
          componentProps: () => {
            return {
              showSearch: true,
              api: async (params: { req: string }) => {
                const res = await getEhsEmpData(params);
                const option = res?.map((item) => {
                  return {
                    label: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                    value: item.name + '-' + item.emplid + (item.dept ? '-' + item.dept : ''),
                  };
                });
                return Promise.resolve(option);
              },
              style: {
                width: '80%',
              },
              params: {
                req: keywordHRBase.value,
              },
              onSearch: (value: string) => {
                keywordHRBase.value = value;
              },
              // immediate: true,
              mode: 'multiple',
            };
          },
        },
      ];
  
      const [register, { setFieldsValue, updateSchema, getFieldsValue, validate }] = useForm({
        labelWidth: 150,
        schemas: FormSchemas,
        showActionButtonGroup: false,
      });

 
      
      let companyData = ref<Record<string, any>>({});

      watch(selectObj.value, async (newval) => {
        values.value = [];
        BUresponsible.value = [];
        EHSresponsible.value = [];
        HRresponsible.value = [];
        HRresponBase.value = [];
        const EHSvalues = ref([]);
        let data;
        type.value = newval.orgType;
        showType.value = newval.orgType;
        console.log(type.value,newval,98);
        if (newval.orgType !== '4') {
          data = await selectOrgUserByOrgId(newval);
          companyData.value = data;
        }
        if (data?.length) {
          if (newval.orgType === '2') {
            values.value = data.find((item) => item.type === 2)?.personNameList;
            EHSvalues.value = data.find((item) => item.type === 3)?.personNameList;
            HRresponBase.value = data.find((item) => item.type === 5)?.personNameList;
          } else if (newval.orgType === '3') {
            values.value = data.find((item) => item.type === 4)?.personNameList;
          } else if (newval.orgType === '1') {
            values.value = data.find((item) => item.type === 1)?.personNameList;
            BUresponsible.value = data.find((item) => item.type === 22)?.personNameList;
            EHSresponsible.value = data.find((item) => item.type === 23)?.personNameList;
            HRresponsible.value = data.find((item) => item.type === 24)?.personNameList;
          } else if(newval.orgType === '0'){
            ceo.value = data.find((item) => item.type === 31)?.personNameList;
            cwfzc.value = data.find((item) => item.type === 32)?.personNameList;
            zxzc.value = data.find((item) => item.type === 33)?.personNameList;
            qqcpzc.value = data.find((item) => item.type === 34)?.personNameList;
            ywrlzyb.value = data.find((item) => item.type === 35)?.personNameList;
            jtrlzyb.value = data.find((item) => item.type === 36)?.personNameList;
            EHSglyjkfzr.value = data.find((item) => item.type === 37)?.personNameList;
            jtehsgly.value = data.find((item) => item.type === 25)?.personNameList;
            jtehs.value = data.find((item) => item.type === 26)?.personNameList;
          }
        }
        await updateSchema([
          {
            field: 'EHSvalues',
            ifShow: newval.orgType === '2' ? true : false,
          },
          {
            field: 'HRresponBase',
            ifShow: newval.orgType === '2' ? true : false,
          },
          {
            field: 'values',
            label:
              newval.orgType === '2'
                ? '基地负责人'
                : newval.orgType === '3'
                ? '系统EHS分配人'
                : 'BU 管理员',
            ifShow:newval.orgType  != '0'
          },
          {
            field: 'BUresponsible',
            ifShow: newval.orgType === '1' ? true : false,
          },
          {
            field: 'EHSresponsible',
            ifShow: newval.orgType === '1' ? true : false,
          },
          {
            field: 'HRresponsible',
            ifShow: newval.orgType === '1' ? true : false,
          },
          {
            field:'ceo',
            ifShow: newval.orgType === '0' ? true : false,
          },
          {
            field:'cwfzc',
            ifShow: newval.orgType === '0' ? true : false,
          },
          {
            field:'zxzc',
            ifShow: newval.orgType === '0' ? true : false,
          },
          {
            field:'qqcpzc',
            ifShow: newval.orgType === '0' ? true : false,
          },
          {
            field:'ywrlzyb',
            ifShow: newval.orgType === '0' ? true : false,
          },
          {
            field:'jtrlzyb',
            ifShow: newval.orgType === '0' ? true : false,
          },
          {
            field:'EHSglyjkfzr',
            ifShow: newval.orgType === '0' ? true : false,
          },
          {
            field:'jtehsgly',
            ifShow: newval.orgType === '0' ? true : false,
          },
          {
            field:'jtehs',
            ifShow: newval.orgType === '0' ? true : false,
          }
        ]);
        await setFieldsValue({
          values,
          EHSvalues,
          BUresponsible,
          EHSresponsible,
          HRresponsible,
          HRresponBase,
          ceo,
          cwfzc,
          zxzc,
          qqcpzc,
          ywrlzyb,
          jtrlzyb,
          EHSglyjkfzr,
          jtehsgly,
          jtehs
        });
      });
      onUnmounted(() => {
        selectStore.changeSelect({
          orgType: '0',
          nodeId: 0,
        });
      });
      interface updateObj {
        id?: number | null; // 有则修改,无则添加（查询分配负责人的id）
        orgId?: number; // 基地id / 厂区id
        factoryId?: number; //
        appoint?: string; // 系统EHS分配人
        leader?: string; // 基地负责人
        ehsLeader?: string; // 基地EHS负责人
        leaderName?: string; // 基地负责人名字
        appointName?: string; // 厂区负责人名字
        orgUserTypeDTOList: {}[]; //列表
        staffNumber?: []; //工号
        type?: number; //类型: 1：BU管理员、2：基地负责人、3：基地EHS负责人、4：EHS分配人
      }
      const handleSubmit = async () => {
        await validate();
        const res = Object.values(getFieldsValue());
        console.log(res,getFieldsValue(), 'ressss');
        const array = res[0].value;
        const updateObj: updateObj = { orgId: selectObj.value.nodeId, orgUserTypeDTOList: [] };
        try {
          if (selectObj.value.orgType === '2') {//基地
            updateObj.orgUserTypeDTOList.push({
              // staffNumber: array.join(','),
              staffNumber: await fliterData(array),
              type: 2,
            });
            updateObj.orgUserTypeDTOList.push({
              staffNumber: await fliterData(res[1].value),
              type: 3,
            });
            updateObj.orgUserTypeDTOList.push({
              staffNumber: await fliterData(res[5].value),
              type: 5,
            });
          } else if (selectObj.value.orgType === '3') {//厂区
            updateObj.orgUserTypeDTOList.push({
              staffNumber: await fliterData(array),
              type: 4,
            });
          } else if (selectObj.value.orgType === '1') {//bu级别
            let items: number[] = [22, 23, 24];
            let keys: number[] = [2, 3, 4];
            updateObj.orgUserTypeDTOList.push({
              staffNumber: await fliterData(array),
              type: 1,
            });
            items.map((item, k) => {
              updateObj.orgUserTypeDTOList.push({
                staffNumber: fliterData(res[keys[k]]._value),
                type: item,
              });
            });
          } else if(selectObj.value.orgType === '0'){//集团级别
            let items:number[] = [33,34,35,36,37,25,26]
            let keys:number[] = [8,9,10,11,12,13,14]
            items.map((item, k) => {
              updateObj.orgUserTypeDTOList.push({
                staffNumber: fliterData(res[keys[k]]._value),
                type: item,
              });
            });
          }
          // return
          await updateOrAddOrgUser(updateObj);
          createSuccessModal({
            title: '信息',
            content: '操作成功',
          });
          //重新调用切换bu接口 里面有orgVos 基地负责人信息 上报事故按钮权限判断需要
          const resInfo = await changeTenant({ tenantId: userStore.getUserInfo.tenantId });
          userStore.setUserInfo(unref(resInfo));
        } catch (e) {
          throw e;
        }
      };
      const fliterData = (data) => {
        console.log(data,9898);
        
        let value = data.map((item) => {
          // console.log(item, item.match(/\d+/g), item.match(/-([\s\S]*?)-/)[1]);
          // return item.match(/\d+/g);
          return item.match(/-([\s\S]*?)-/)[1];
        });
        // console.log(value.flat(Infinity).join(','),data,90990);
        
        return value.flat(Infinity).join(',');
      };
      async function downLoad() {
        try {
          loading.value = true;
          const blob = await exportOrgUser();
          downloadByData(
            blob,
            `组织相关负责人信息${dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss')}.xlsx`,
          );
          loading.value = false;
        } catch {
          loading.value = false;
        }
      }
      function showModel() {
        openModal(true);
      }
      
      const save = () => {
        
      }
      return {
        treeData,
        selectObj,
        handleSubmit,
        showModel,
        registerModal,
        // searchPeople,
        register,
        downLoad,
        loading,
        // nameList,
        showType,
        companyData,
        save
      };
    },
  });
</script>
<style scoped lang="less">
  .contentDiv{
    max-height: calc(100% - 90px);
    overflow: auto;
  }
  .inputRight {
    width: 100%;
    .inputDiv {
      width: 100%;
      padding: 15px;
      display: flex;
      align-items: center;
      .title {
        width: 120px;
        margin: 0;
      }
    }
  }
</style>
