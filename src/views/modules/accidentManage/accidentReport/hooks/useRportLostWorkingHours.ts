import { nextTick, createVNode } from 'vue';
import { FormSchema, useForm } from '/@/components/Form';
import { lostTimeAdd, lostTimeUpdate, lostTimeQuery } from '../services/index';
import { useMessage } from '/@/hooks/web/useMessage';
import dayjs from 'dayjs';
export function useRportLostWorkingHours(emit, props) {
  console.log('props', props.data);
  const { createMessage, createConfirm } = useMessage();
  const FormSchemas: Array<FormSchema> = [
    {
      field: 'oprDesc1',
      component: 'RangePicker',
      label: '损工时间范围',
      required: true,
      rules: [
        {
          validator: async (rule, _value) => {
            if (_value) {
              let value = _value;
              if (props.data.accBaseId) {
                value = [
                  dayjs(_value[0]).format('YYYY-MM-DD'),
                  dayjs(_value[1]).format('YYYY-MM-DD'),
                ];
              } else {
                value = _value;
              }
              // console.log('value', dayjs(value[0]).format('YYYY-MM-DD'));
              const date1 = dayjs(props.data.occurDate); //事故发生时间
              const date2 = dayjs(value[0]);
              if (date2.isBefore(date1)) {
                return Promise.reject(
                  `损工开始时间不得早于事故事件的发生时间(${props.data.occurDate})`,
                );
              }
              const value0 = value[0].split('-');
              const value1 = value[1].split('-');
              if (value0[0] !== value1[0] || value0[1] !== value1[1]) {
                return Promise.reject(`损工时间不支持跨月`);
              }

              const lastDayOfMonth = dayjs().endOf('month').startOf('day');
              if (dayjs(value[1]).isAfter(lastDayOfMonth, 'day')) {
                return Promise.reject(`损工结束日期不能晚于当月的最后一天`);
              }

              const _id = props.data.accBaseId ? props.data.accBaseId : props.data.id;
              let data = await lostTimeQuery({ accBaseId: _id });
              if (props.data.accBaseId) {
                data = data.filter((item) => {
                  return item.accBaseId !== props.data.accBaseId;
                });
              }
              console.log('data', data);
              if (data.length > 0) {
                const currentStartDate = new Date(value[0]).getTime();
                const currentEndDate = new Date(value[1]).getTime();
                let result = false;
                let itemInfo: any = {};
                data.forEach((item) => {
                  const oldStartDate = new Date(item.startDate).getTime();
                  const oldEndDate = new Date(item.endDate).getTime();
                  if (
                    (currentStartDate >= oldStartDate && currentStartDate <= oldEndDate) ||
                    (currentEndDate >= oldStartDate && currentEndDate <= oldEndDate)
                  ) {
                    result = true;
                    itemInfo = item;
                    return false;
                  }
                });
                if (result) {
                  return Promise.reject(
                    `所选损工时间范围与历史填报有重复，请检查后重试。损工时间范围：${itemInfo.startDate}/${itemInfo.endDate},损失工时：${itemInfo.lostTime}h`,
                  );
                }
              }
            }
          },
          trigger: 'blur',
        },
      ],
      componentProps: {
        style: {
          width: '100%',
        },
        valueFormat: 'YYYY-MM-DD',
        format: 'YYYY-MM-DD',
      },
      colProps: {
        span: 24,
      },
    },
    {
      field: 'oprDesc',
      component: 'InputNumber',
      suffix: '小时',
      label: '损失工时',
      required: true,
      componentProps: () => {
        return {
          maxLength: '250',
          precision: '2',
          style: {
            width: '100%',
          },
        };
      },
      colProps: {
        span: 24,
      },
    },
  ];
  const [registerForm, { getFieldsValue, setFieldsValue, validateFields }] = useForm({
    labelWidth: 120,
    fieldMapToTime: [['oprDesc1', ['startDate', 'endDate'], ['YYYY-MM-DD', 'YYYY-MM-DD']]],
    schemas: FormSchemas,
    // 日期选择框格式
    showActionButtonGroup: false,
  });

  const handleSubmit = async () => {
    await validateFields();
    const fields = getFieldsValue();
    const day = +fields.endDate.split('-')[2] - +fields.startDate.split('-')[2];
    if (day === 0 && +fields.oprDesc > 8) {
      createConfirm({
        iconType: 'warning',
        title: '提示',
        content: createVNode('div', {}, [
          createVNode('span', {}, '损失工时超过损工时间范围间隔天数*8h'),
        ]),
        onOk: () => submitHandle(),
      });
    } else if (day > 0 && +fields.oprDesc > day * 8) {
      createConfirm({
        iconType: 'warning',
        title: '提示',
        content: createVNode('div', {}, [
          createVNode('span', {}, '损失工时超过损工时间范围间隔天数*8h'),
        ]),
        onOk: () => submitHandle(),
      });
    } else {
      submitHandle();
    }
  };

  const submitHandle = async () => {
    const fields = getFieldsValue();
    const data = props.data;
    const params = {
      id: '',
      accBaseId: '',
      startDate: fields.startDate,
      endDate: fields.endDate,
      lostTime: fields.oprDesc,
    };
    if (data.accBaseId) {
      params.id = data.id;
      params.accBaseId = data.accBaseId;
      await lostTimeUpdate(params);
    } else {
      params.accBaseId = data.id;
      await lostTimeAdd(params);
    }
    createMessage.success('操作成功！');
    await nextTick();
    emit('close-and-load');
  };
  const cancel = () => {
    emit('close-and-load');
  };
  return { handleSubmit, cancel, registerForm, setFieldsValue };
}
