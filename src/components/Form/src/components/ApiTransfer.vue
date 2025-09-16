<template>
  <Transfer
    :data-source="getdataSource"
    :filter-option="filterOption"
    :render="(item) => item.title"
    :showSelectAll="showSelectAll"
    :selectedKeys="selectedKeys"
    :targetKeys="getTargetKeys"
    :showSearch="showSearch"
    @change="handleChange"
  />
</template>

<script lang="ts">
  import { computed, defineComponent, watch, ref, unref, watchEffect } from 'vue';
  import { Transfer } from 'ant-design-vue';
  import { isFunction } from '/@/utils/is';
  import { get, omit } from 'lodash-es';
  import { propTypes } from '/@/utils/propTypes';
  import { useI18n } from '/@/hooks/web/useI18n';
  import { TransferDirection, TransferItem } from 'ant-design-vue/lib/transfer';
  export default defineComponent({
    name: 'ApiTransfer',
    components: { Transfer },
    props: {
      value: { type: Array as PropType<Array<string>> },
      api: {
        type: Function as PropType<(arg?: Recordable) => Promise<TransferItem[]>>,
        default: null,
      },
      params: { type: Object },
      dataSource: { type: Array as PropType<Array<TransferItem>> },
      immediate: propTypes.bool.def(true),
      alwaysLoad: propTypes.bool.def(false),
      // alwaysShowSelected: propTypes.bool.def(true),
      afterFetch: { type: Function as PropType<Fn> },
      change: { type: Function as PropType<Fn> },
      resultField: propTypes.string.def(''),
      labelField: propTypes.string.def('title'),
      valueField: propTypes.string.def('key'),
      showSearch: { type: Boolean, default: false },
      disabled: { type: Boolean, default: false },
      filterOption: {
        type: Function as PropType<(inputValue: string, item: TransferItem) => boolean>,
      },
      selectedKeys: { type: Array as PropType<Array<string>> },
      showSelectAll: { type: Boolean, default: false },
      targetKeys: { type: Array as PropType<Array<string>> },
    },
    emits: ['options-change', 'change'],
    setup(props, { attrs, emit }) {
      const _dataSource = ref<TransferItem[]>([]);
      const _targetKeys = ref<string[]>([]);
      // 用于封存已选中的项目，保证回显
      const _selectedItems = ref<TransferItem[]>([]);
      const { t } = useI18n();

      const getAttrs = computed(() => {
        return {
          ...(!props.api ? { dataSource: unref(_dataSource) } : {}),
          ...attrs,
        };
      });
      const getdataSource = computed(() => {
        const { labelField, valueField } = props;
        // 判断传入的options为空时，仍然回显已选择的项目
        if (unref(_dataSource).length == 0) {
          return _selectedItems.value;
        }
        return unref(_dataSource).reduce((prev, next: Recordable) => {
          if (next) {
            prev.push({
              ...omit(next, [labelField, valueField]),
              title: next[labelField],
              key: next[valueField],
            });
          }
          // 传入的options不为空时，将options中没有，但是已经选择的项目加入到options中
          if (_selectedItems.value.length > 0) {
            _selectedItems.value.map((item) => {
              if (!!!prev.find((i) => i.key === item.key)) {
                prev.push({
                  ...item,
                });
              }
            });
          }
          return prev;
        }, [] as TransferItem[]);
      });
      const getTargetKeys = computed<string[]>(() => {
        if (unref(_targetKeys).length > 0) {
          return unref(_targetKeys);
        }
        if (Array.isArray(props.targetKeys)) {
          return props.targetKeys;
        }
        return [];
      });

      function handleChange(keys: string[], direction: TransferDirection, moveKeys: string[]) {
        if (props.change) {
          props?.change(keys, direction, moveKeys);
        }
        _targetKeys.value = keys; // 拿到options中已选中的项目，存起来
        console.log(keys);
        if (direction === 'right') {
          console.log('HHHHHHHHHHHHH');
          moveKeys.map((item) => {
            if (!!getdataSource.value.find((i) => i.key === item)) {
              _selectedItems.value.push({
                ...getdataSource.value.find((i) => i.key === item),
              });
            }
          });
        } else {
          console.log('GGGGGGGGG');
          moveKeys.map((item) => {
            if (!!_selectedItems.value.find((i) => i.key === item)) {
              _selectedItems.value.splice(
                _selectedItems.value.indexOf(_selectedItems.value.find((i) => i.key === item)),
                1,
              );
            }
          });
          console.log(_selectedItems.value)
        }
        // console.log(_selectedItems.value);
        emit('change', keys);
      }

      watchEffect(() => {
        props.immediate && !props.alwaysLoad && fetch();
      });

      watch(
        () => props.params,
        () => {
          fetch();
        },
        // { deep: true, immediate: true },
        { deep: true },
      );

      async function fetch() {
        const api = props.api;
        if (!api || !isFunction(api)) {
          if (Array.isArray(props.dataSource)) {
            _dataSource.value = props.dataSource;
          }
          return;
        }
        _dataSource.value = [];
        try {
          const res = await api(props.params);
          if (Array.isArray(res)) {
            _dataSource.value = res;
            emitChange();
            return;
          }
          if (props.resultField) {
            _dataSource.value = get(res, props.resultField) || [];
          }
          emitChange();
        } catch (error) {
          console.warn(error);
        } finally {
        }
      }
      function emitChange() {
        emit('options-change', unref(getdataSource));
      }
      return { getTargetKeys, getdataSource, t, getAttrs, handleChange };
    },
  });
</script>
