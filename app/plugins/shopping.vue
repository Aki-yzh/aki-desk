
<template>
  <div class="w-full max-w-[1200px] mx-auto bg-white/6 dark:bg-black/18 backdrop-blur-md rounded-lg shadow-lg p-6 border border-white/10 flex flex-col h-[520px]" style="font-family: 'Segoe UI Rounded', 'Segoe UI', 'Microsoft YaHei', system-ui, -apple-system, 'PingFang SC', sans-serif; color: rgba(250,250,250,0.95)">
    <div class="text-center mb-4 flex-none">
      <div class="text-lg font-semibold text-primary">购物清单</div>
      <div class="text-sm text-sky-100" aria-hidden>{{ items.length }} 项</div>
    </div>
    <div v-if="!items.length" class="flex flex-col items-center justify-center py-8 flex-1">
      <p class="text-sm text-slate-300">暂无条目，使用下方输入添加购物项</p>
    </div>
  <div v-else class="task-list flex-1 overflow-y-auto mb-4" tabindex="0">
      <ul class="space-y-2">
        <li v-for="(item, i) in items" :key="item.id" class="flex items-center justify-between px-2 py-1 bg-white/5 dark:bg-black/22 rounded-md">
          <div class="flex items-center space-x-3 min-w-0">
            <input type="checkbox" v-model="item.checked" class="form-checkbox h-5 w-5 text-cyan-500" />
            <div class="text-sm truncate" :class="item.checked ? 'line-through text-slate-300' : 'text-slate-100'" style="max-width:720px">{{ item.title }}</div>
          </div>
          <div class="flex items-center space-x-2">
            <button @click="remove(i)" class="text-rose-400 text-sm">删除</button>
          </div>
        </li>
      </ul>
    </div>
  <div class="flex items-center space-x-2 mb-3 flex-none input-row no-drag">
      <input v-model="newItem" @keydown.enter.prevent="add" placeholder="添加商品..." class="flex-1 input text-sm rounded-full bg-transparent" style="color: rgba(250,250,250,0.95)" />
      <button @click="add" class="btn bg-sky-500 hover:bg-sky-600 text-white px-3 py-1 rounded-full">添加</button>
    </div>
  </div>
</template>


<script setup>
import { ref } from 'vue'
import { storage } from '~/lib/storage'

const newItem = ref('')
const store = storage({
  items: [
    { id: Date.now() + 1, title: '牛奶', checked: false },
    { id: Date.now() + 2, title: '面包', checked: false }
  ]
})
const items = store.items

function add() {
  const v = newItem.value && newItem.value.trim()
  if (!v) return
  items.push({ id: Date.now(), title: v, checked: false })
  newItem.value = ''
}
function remove(index) {
  items.splice(index, 1)
}
</script>


<style>
html, body { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
input::placeholder { color: rgba(255,255,255,0.6); }
.task-list::-webkit-scrollbar { width: 6px; }
.task-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 4px; }
input.rounded-full { border-radius: 9999px; }

/* 覆盖全局隐藏滚动条规则，单独为列表显示滚动条 */
.task-list { overflow-y: auto; }
.task-list::-webkit-scrollbar { display: block; width: 8px; }
.task-list::-webkit-scrollbar-track { background: transparent; }
.task-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 6px; }
.task-list { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.12) transparent; }

/* 确保底部输入常驻且不会被列表内容覆盖 */
.input-row { padding-top: 6px; }
.task-list { padding-bottom: 12px; }

/* 确保可交互元素响应事件（如果全局有 drag） */
.no-drag, .input-row input, .input-row button { -webkit-app-region: no-drag; }
/* 让输入行在容器底部恒定可见（sticky） */
.input-row { position: sticky; bottom: 8px; background: transparent; }
</style>
