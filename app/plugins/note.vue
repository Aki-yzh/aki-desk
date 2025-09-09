<template>
  <div class="w-full max-w-[1200px] mx-auto bg-white/6 dark:bg-black/18 backdrop-blur-md rounded-lg shadow-lg p-4 border border-white/10 flex flex-col" style="font-family: 'Segoe UI Rounded', 'Segoe UI', 'Microsoft YaHei', system-ui, -apple-system, 'PingFang SC', sans-serif; color: rgba(250,250,250,0.95)">
    <div class="flex-none mb-2 text-center">
      <div class="text-lg font-medium">便笺</div>
    </div>
  <textarea v-model="text" class="flex-1 resize-none bg-transparent p-2 rounded-md text-sm" placeholder="在此输入便笺内容..."></textarea>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { storage } from '~/lib/storage'

// 使用响应式存储，键名为当前窗口标题，确保多实例各自保存
const store = storage({ text: '' })
const text = store.text as unknown as string



onMounted(() => {
  // 尝试获取焦点到 textarea
  setTimeout(() => {
    const el = document.querySelector('textarea') as HTMLTextAreaElement
    if (el) el.focus()
  }, 20)
})
</script>

<style>
textarea { width: 100%; height: 100%; min-height: 180px; color: rgba(250,250,250,0.95); border: 1px solid rgba(255,255,255,0.06); padding:8px; }
textarea::placeholder { color: rgba(255,255,255,0.5); }
</style>
