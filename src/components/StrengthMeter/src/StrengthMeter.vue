<template>
  <div :class="prefixCls" class="relative">
    <InputPassword
      v-if="showInput"
      v-bind="$attrs"
      allowClear
      :value="innerValueRef"
      @change="handleChange"
      :disabled="disabled"
    >
      <template #[item]="data" v-for="item in Object.keys($slots)">
        <slot :name="item" v-bind="data || {}"></slot>
      </template>
    </InputPassword>
    <div :class="`${prefixCls}-bar`">
      <div :class="`${prefixCls}-bar--fill`" :data-score="score"></div>
    </div>
  </div>
</template>

<script lang="ts">
  import { defineComponent, computed, ref, watch, unref, watchEffect } from 'vue';
  import { Input } from 'ant-design-vue';
  import { useDesign } from '/@/hooks/web/useDesign';
  import { propTypes } from '/@/utils/propTypes';

  export default defineComponent({
    name: 'StrengthMeter',
    components: { InputPassword: Input.Password },
    props: {
      value: propTypes.string,
      lens: propTypes.number.def(6),
      level: propTypes.string,
      showInput: propTypes.bool.def(true),
      disabled: propTypes.bool,
    },
    emits: ['score-change', 'change'],
    setup(props, { emit }) {
      const innerValueRef = ref('');
      const { prefixCls } = useDesign('strength-meter');
      const levelArray = computed(() => props.level.replaceAll(',', ''));
      const score = ref<number>(-1);
      const regexMap = new Map([
        ['0', { regex: /^[A-Za-z]+$/, score: 0 }],
        ['1', { regex: /^[0-9]+$/, score: 0 }],
        ['2', { regex: /[`~!@#$%^&*()_+<>?:"{},.\/;'[\]]/im, score: 0 }],
        ['01', { regex: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, score: 1 }],
        [
          '02',
          {
            regex:
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*[`~!@#$%^&*()_+<>?:"{},.\/;'[\]])[A-Za-z$`~!@#$%^&*()_+<>?:"{},.\/;'[\]]+$/,
            score: 1,
          },
        ],
        [
          '12',
          {
            regex:
              /^(?=.*\d)(?=.*[`~!@#$%^&*()_+<>?:"{},.\/;'[\]])[A-Za-z\d$`~!@#$%^&*()_+<>?:"{},.\/;'[\]]+$/,
            score: 1,
          },
        ],
        [
          '012',
          {
            regex:
              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[`~!@#$%^&*()_+<>?:"{},.\/;'[\]])[A-Za-z\d$`~!@#$%^&*()_+<>?:"{},.\/;'[\]]+$/,
            score: 2,
          },
        ],
      ]);

      function handleChange(e: ChangeEvent) {
        innerValueRef.value = e.target.value;
      }

      watchEffect(() => {
        innerValueRef.value = props.value || '';
      });

      watch(
        () => unref(innerValueRef),
        (val) => {
          if (val === '') {
            score.value = -1;
          } else {
            if (val.length < props.lens) {
              score.value = 0;
            } else {
              score.value = checkPasswordStrength(val);
            }
            emit('change', val);
          }
        },
      );

      function checkPasswordStrength(password) {
        var regex = /^[A-Za-z\d.+*\/?<>'";:[\]{}=_()&^%$#@!`~\\|\-]{6,}$/;
        if (!regex.test(password)) {
          // 不包含大小写字母、数字、特殊字符
          return 0;
        }
        var count = 0;
        if (/[a-z]/.test(password)) count++;
        if (/[A-Z]/.test(password)) count++;
        if (/\d/.test(password)) count++;
        if (/[.+*\/?<>'";:[\]{}=_()&^%$#@!`~\\|\-]/.test(password)) count++;
        if (count == 4) {
          // 包含大小写字母、数字、特殊字符
          return 2;
        } else if (count >= 2) {
          // 包含其中两项
          return 1;
        } else {
          // 只包含其中一种
          return 0;
        }
      }

      return {
        handleChange,
        prefixCls,
        innerValueRef,
        score,
      };
    },
  });
</script>
<style lang="less" scoped>
  @prefix-cls: ~'@{namespace}-strength-meter';

  .@{prefix-cls} {
    &-bar {
      position: relative;
      height: 6px;
      margin: 10px auto 6px;
      background-color: @disabled-color;
      border-radius: 6px;

      &::before,
      &::after {
        position: absolute;
        z-index: 10;
        display: block;
        width: 33.333333333%;
        height: inherit;
        background-color: transparent;
        border-color: @white;
        border-style: solid;
        border-width: 0 5px;
        content: '';
      }

      &::before {
        left: 33.333333333%;
      }

      &::after {
        right: 33.333333333%;
      }

      &--fill {
        position: absolute;
        width: 0;
        height: inherit;
        background-color: transparent;
        border-radius: inherit;
        transition: width 0.5s ease-in-out, background 0.25s;

        &[data-score='0'] {
          width: 33.333333333%;
          background-color: darken(@error-color, 10%);
        }

        &[data-score='1'] {
          width: 66.666666666%;
          background-color: @warning-color;
        }

        &[data-score='2'] {
          width: 100%;
          background-color: @success-color;
        }
      }
    }
  }
</style>
