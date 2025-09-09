

<template>
  <section v-show="show" class="flex-col-center modal z-30 gap-2">
    <!-- 图像 -->
    <img class="h-2/3" :src="image" alt="图像" />
    <!-- 备注 -->
    <p class="bg-theme text-primary w-full text-center text-lg">{{ remark }}</p>
  </section>
</template>

<script setup lang="ts">
interface Props {
  show?: boolean
  image?: string
  remark?: string
}

withDefaults(defineProps<Props>(), {
  show: true,
  image: 'https://img.fzf404.art/monit/qrcode.webp',
  remark: '请扫码前往 Monit 官网！'
})
</script>
