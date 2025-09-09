<!-- 布局参考 daily-tasks-widget.html，外观为更柔和的半透明风格 -->

<template>
  <div class="w-full max-w-[1600px] mx-auto todo-container bg-white/6 dark:bg-black/18 backdrop-blur-md rounded-lg shadow-lg p-6 border border-white/10" style="font-family: 'Segoe UI Rounded', 'Segoe UI', 'Microsoft YaHei', system-ui, -apple-system, 'PingFang SC', sans-serif; color: rgba(250,250,250,0.95); overflow: visible; position: relative;">
    <!-- header: date (title removed) -->
    <div class="header text-center mb-4">
      <div class="drag-handle absolute left-3 top-3 w-8 h-8 rounded-full bg-white/6 flex items-center justify-center text-white text-sm" aria-hidden></div>
      <div class="text-sm text-sky-100" aria-hidden>{{ todayStr }}</div>
    </div>
    <!-- 管理面板开关 -->
    <div class="absolute top-3 right-3">
      <button @click="showManager = !showManager" class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white text-sm no-drag">≡</button>
    </div>

    <!-- progress ring (larger) -->
    <div class="flex justify-center mb-4">
      <div class="relative w-24 h-24">
        <svg width="96" height="96" viewBox="0 0 80 80" class="block mx-auto">
          <circle cx="40" cy="40" r="38" fill="none" stroke="#e6eef8" stroke-width="4" />
          <circle
            :style="{ strokeDashoffset: progressOffset }
            "
            cx="40" cy="40" r="38" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"
            stroke-dasharray="238.76" transform="rotate(-90 40 40)" />
        </svg>
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="text-sm font-semibold text-white">{{ overallProgress }}%</div>
        </div>
      </div>
    </div>

    <!-- task list (draggable) -->
    <div class="task-list max-h-64 overflow-y-auto mb-4">
      <Draggable v-model="visibleReorder" item-key="id" animation="150" class="space-y-2">
        <template #item="{ element: t }">
          <li :key="t.id" class="flex items-center justify-between px-2 py-1 bg-white/5 dark:bg-black/22 rounded-md">
            <div class="flex items-center space-x-3 min-w-0">
              <button @click="toggleTaskById(t.id)" :aria-pressed="t.done" class="flex items-center justify-center w-6 h-6 rounded-full border-2 transition-colors" :class="t.done ? 'bg-sky-500 border-sky-500 text-white' : 'border-gray-300'">
                <span v-if="t.done" class="text-xs">✓</span>
              </button>
              <div class="text-sm truncate" :class="t.done ? 'line-through text-slate-300' : 'text-slate-100'" style="max-width:720px">{{ t.title }}</div>
            </div>
            <div class="flex items-center space-x-2">
              <span v-if="t.freq && t.freq !== 'none'" class="freq-badge text-xs px-2 py-0.5 rounded">{{ freqLabel(t.freq) }}</span>
              <div class="flex items-center space-x-1">
                <button @click.stop.prevent="moveTaskUp(t.id)" class="text-sm px-2 py-1 bg-white/8 rounded no-drag">▲</button>
                <button @click.stop.prevent="moveTaskDown(t.id)" class="text-sm px-2 py-1 bg-white/8 rounded no-drag">▼</button>
              </div>
              <button @click="removeTaskById(t.id)" class="text-rose-400 text-sm">删除</button>
            </div>
          </li>
        </template>
      </Draggable>
    </div>

    <!-- completion message -->
    <div v-if="overallProgress === 100 && visibleTasks.length > 0" class="mb-3 px-3 py-2 rounded bg-sky-50 text-sky-700 text-sm text-center">🎉 今日任务全部完成！</div>

    <!-- add input (single line) -->
    <div class="mb-2 add-row">
      <input v-model="newTitle" @keydown.enter.prevent="addTask" placeholder="添加新任务..." class="w-full input text-sm rounded-full bg-transparent min-w-0 no-drag" style="color: rgba(250,250,250,0.95)" ref="inputRef" />
    </div>
    <!-- select + add button on their own row to avoid crowding -->
    <div class="flex items-center space-x-2 mb-3">
      <select v-model="newFreq" class="text-sm bg-white border border-gray-200 rounded px-2 py-1 text-black relative z-50 no-drag">
        <option value="none">无</option>
        <option value="daily">每日</option>
        <option value="weekly">每周</option>
        <option value="monthly">每月</option>
      </select>
      <button @click="addTask" class="btn bg-sky-500 hover:bg-sky-600 text-white px-3 py-1 rounded-full no-drag">添加</button>
    </div>

    <!-- 管理面板（合并到主 template 中，避免重复 <template>） -->
    <div v-if="showManager" class="manager-overlay" @click.self="showManager = false">
      <div class="manager-panel">
        <div class="flex items-center justify-between mb-3">
          <h3>任务管理</h3>
          <button @click="showManager = false" class="px-3 py-1 rounded bg-gray-200">关闭</button>
        </div>
        <ul>
          <li v-for="t in tasks" :key="t.id" class="flex items-center justify-between py-2 border-b">
            <div class="flex items-center space-x-3">
              <div class="text-sm font-medium">{{ t.title }}</div>
              <select v-model="t.freq" @change="onFreqChange(t.id, t.freq)" class="ml-2 text-sm bg-transparent">
                <option value="none">无</option>
                <option value="daily">每日</option>
                <option value="weekly">每周</option>
                <option value="monthly">每月</option>
              </select>
            </div>
            <div>
              <button @click="removeTaskById(t.id)" class="text-red-500">删除</button>
            </div>
          </li>
        </ul>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import Draggable from 'vuedraggable'
import { storage } from '~/lib/storage'

const store = storage({ tasks: [ { id: Date.now(), title: '喝8杯水', done: false, freq: 'none', lastDone: null } ] })
const tasks = store.tasks
const newTitle = ref('')
const newFreq = ref('none')
const inputRef = ref(null)
const showManager = ref(false)

const todayStr = computed(() => {
  const d = new Date()
  return d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })
})

function addTask() {
  const v = newTitle.value && newTitle.value.trim()
  if (!v) return
  const freq = newFreq.value || 'none'
  tasks.push({ id: Date.now(), title: v, done: false, freq, lastDone: null })
  newTitle.value = ''
  newFreq.value = 'none'
  setTimeout(() => { try { inputRef.value && inputRef.value.focus() } catch (e) {} }, 20)
}

function findIndexById(id) {
  return tasks.findIndex(t => t.id === id)
}

function removeTaskById(id) { const i = findIndexById(id); if (i >= 0) tasks.splice(i, 1) }

function toggleTaskById(id) {
  const i = findIndexById(id)
  if (i < 0) return
  tasks[i].done = !tasks[i].done
  if (tasks[i].done) tasks[i].lastDone = new Date().toISOString()
}

function onFreqChange(id, freq) {
  const i = findIndexById(id)
  if (i < 0) return
  tasks[i].freq = freq
}

function moveTaskUp(id) {
  const visible = tasks.map((t, idx) => ({ t, idx })).filter(x => shouldShowTask(x.t))
  const pos = visible.findIndex(x => x.t.id === id)
  if (pos <= 0) return
  const a = visible[pos - 1].idx
  const b = visible[pos].idx
  const tmp = tasks[a]
  tasks.splice(a, 1, tasks[b])
  tasks.splice(b, 1, tmp)
}

function moveTaskDown(id) {
  const visible = tasks.map((t, idx) => ({ t, idx })).filter(x => shouldShowTask(x.t))
  const pos = visible.findIndex(x => x.t.id === id)
  if (pos < 0 || pos >= visible.length - 1) return
  const a = visible[pos].idx
  const b = visible[pos + 1].idx
  const tmp = tasks[a]
  tasks.splice(a, 1, tasks[b])
  tasks.splice(b, 1, tmp)
}

function freqLabel(f) {
  if (f === 'daily') return '每日'
  if (f === 'weekly') return '每周'
  if (f === 'monthly') return '每月'
  return ''
}

function clearCompleted() {
  for (let i = tasks.length - 1; i >= 0; i--) {
    if (tasks[i].done) tasks.splice(i, 1)
  }
}

function isSameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

function getWeekKey(d) {
  const date = new Date(d.getTime())
  // ISO week year-week
  const target = new Date(date.valueOf())
  target.setHours(0,0,0,0)
  // Thursday in current week decides the year.
  target.setDate(target.getDate() + 3 - (target.getDay() + 6) % 7)
  const firstThursday = new Date(target.getFullYear(), 0, 4)
  const weekNumber = 1 + Math.round(((target - firstThursday) / 86400000 - 3 + (firstThursday.getDay() + 6) % 7) / 7)
  return `${target.getFullYear()}-${weekNumber}`
}

function isSameWeek(a, b) {
  return getWeekKey(a) === getWeekKey(b)
}

function isSameMonth(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
}

function shouldShowTask(t) {
  if (!t.freq || t.freq === 'none') return true
  if (!t.lastDone) return true
  const last = new Date(t.lastDone)
  const now = new Date()
  if (t.freq === 'daily') return !isSameDay(last, now)
  if (t.freq === 'weekly') return !isSameWeek(last, now)
  if (t.freq === 'monthly') return !isSameMonth(last, now)
  return true
}

const visibleTasks = computed(() => tasks.filter(t => shouldShowTask(t)))

// computed getter/setter used by draggable to reorder only visible tasks
const visibleReorder = computed({
  get() {
    return tasks.filter(t => shouldShowTask(t))
  },
  set(newList) {
    const origVisible = tasks.filter(t => shouldShowTask(t))
    if (!origVisible.length) return
    // build reordered tasks array: keep hidden tasks in place, replace visible task block with new order
    const newIds = newList.map(t => t.id)
    const reordered = []
    let inserted = false
    for (const t of tasks) {
      if (shouldShowTask(t)) {
        if (!inserted) {
          for (const nid of newIds) {
            const found = newList.find(x => x.id === nid)
            if (found) reordered.push(found)
          }
          inserted = true
        }
        // skip original visible
      } else {
        reordered.push(t)
      }
    }
    if (!inserted) reordered.push(...newList)
    // replace tasks array contents
    tasks.splice(0, tasks.length, ...reordered)
  }
})

// 进度计算：每日任务始终纳入进度（计入当前周期是否已完成），其他任务按 visibleTasks 计算
function isTaskCompletedForProgress(t) {
  const now = new Date()
  if (t.freq === 'daily') {
    if (t.lastDone) {
      try { if (isSameDay(new Date(t.lastDone), now)) return true } catch (e) {}
    }
    return !!t.done
  }
  return !!t.done
}

const overallProgress = computed(() => {
  const targets = tasks.filter(t => t.freq === 'daily' || shouldShowTask(t))
  if (!targets.length) return 0
  const doneCount = targets.filter(t => isTaskCompletedForProgress(t)).length
  return Math.round((doneCount / targets.length) * 100)
})

// 圆环偏移量计算 (r=38 周长 ~238.76)
const progressOffset = computed(() => {
  const r = 38
  const circumference = 2 * Math.PI * r
  const offset = circumference - (overallProgress.value / 100) * circumference
  return `${offset}`
})

onMounted(() => { try { inputRef.value && inputRef.value.focus() } catch (e) {} })
</script>

<!-- 全局样式：调整 placeholder、尝试屏蔽常见外部浮动控件（若那不是本组件产生的） -->
<style>
/* 圆润字体优先 */
html, body { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }

/* placeholder 更浅色 */
.app-root input::placeholder, input::placeholder {
  color: rgba(255,255,255,0.6) !important;
}

/* 调整滚动条为更细并适配深色 */
.task-list::-webkit-scrollbar { width: 6px; }
.task-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 4px; }

/* 如果右下角是外部浮动的“hander/handle/resize”控件，这里尝试屏蔽常见类名（仅当你确认不是其他重要 UI 时启用） */
.plugin-handle, .widget-handle, .side-handle, .drag-handle, .floating-handle, .blue-handle {
  display: none !important;
}

/* 确保原生下拉项在半透明深色背景下也可读 */
select, select option {
  color: rgba(250,250,250,0.95);
  background: transparent;
}

/* 频率徽章 */
.freq-badge { background: rgba(255,255,255,0.9); color: #111; }

/* 管理面板样式 */
.manager-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.35); display:flex; align-items:center; justify-content:center; z-index:50 }
.manager-panel { width: min(900px, 90%); max-height:80%; overflow:auto; background: rgba(255,255,255,0.95); color: #111; padding:16px; border-radius:8px }
.manager-panel h3 { margin:0 0 8px 0; }

/* 输入行和下拉修复：允许输入收缩，确保下拉浮层可见 */
.add-row { align-items: center; }
.add-row .input { min-width: 0; }
.add-row select { position: relative; z-index: 50; color: #111 !important; background: rgba(255,255,255,0.95); }

/* 适配窄窗口时让主容器支持横向内缩而不裁切下拉 */
.todo-container { overflow: visible; }

/* 拖动区域：允许通过 header 拖动窗口，表单控件需要 no-drag */
.header { -webkit-app-region: drag; }
.header .drag-handle { -webkit-app-region: drag; }
.no-drag { -webkit-app-region: no-drag; }

.header .text-sm { pointer-events: none; }
</style>

