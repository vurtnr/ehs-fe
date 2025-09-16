<template>
    <div>
      <p class="text-base my-2 text-inherit text-left inline-flex"
        ><span class="mx-2 inline w-[4px] h-6 bg-[#1677ff]"></span>{{ title }}</p
      >
    </div>
  </template>
  <script lang="ts" setup>
    import { defineProps } from 'vue';
    defineProps({
      title: {
        type: String,
        default: '',
      },
    });
  </script>
  <style lang="less" scoped></style>
  