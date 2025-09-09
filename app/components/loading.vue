

<template>
  <section v-show="show" class="flex-col-center modal z-30 gap-2">
    <!-- 加载动画 -->
    <LoadSVG class="text-primary load-rotating w-16" />
    <!-- 备注 -->
    <p class="font-intro" v-if="typeof remark === 'string'">{{ remark }}</p>
    <p class="font-intro" v-else v-for="item in remark">{{ item }}</p>
  </section>
</template>

<script setup lang="ts">
import LoadSVG from '@/assets/layout/load.svg'

interface Props {
  show?: boolean
  remark?: string | string[]
}

withDefaults(defineProps<Props>(), {
  show: true,
  remark: '加载中...'
})
</script>
