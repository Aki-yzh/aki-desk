
<template>
  <!-- 布局 -->
  <transition name="fade" mode="out-in">
    <component
      :is="layout[store.layout].component"
      :layout="layout[store.layout]"
      :theme="theme[store.theme]"
      :store="store" />
  </transition>
  <router-view></router-view>
</template>

<script setup>
import { defineAsyncComponent, onMounted } from 'vue'

import { layoutList } from '~/config/layout'
import { themeList } from '~/config/theme'
import { sendEvent } from '~/event/send'
import { storage } from '~/lib/storage'

// 布局处理
const layout = layoutList.reduce((result, current, index, source) => {
  result[current.name] = {
    name: current.name,
    next: source[index + 1] ? source[index + 1].name : source[0].name,
    icon: defineAsyncComponent(() => import(`@/assets/layout/${current.name}.svg`)),
    component: defineAsyncComponent(() => import(`./${current.name}.vue`))
  }
  return result
}, {})

// 主题处理
const theme = themeList.reduce((result, current, index, source) => {
  result[current.name] = {
    name: current.name,
    next: source[index + 1] ? source[index + 1].name : source[0].name,
    icon: defineAsyncComponent(() => import(`@/assets/theme/${current.name}.svg`)),
    component: defineAsyncComponent(() => import(`./${current.name}.vue`))
  }
  return result
}, {})

// 存储数据
const store = storage(
  {
    top: false, // 置顶
    layout: layout.maco.name, // 布局
    theme: theme.dark.name // 主题
  },
  {
    top: (val) => {
      sendEvent('plugin-sticky', val)
    },
    theme: (val) => {
      document.body.setAttribute('class', val)
    }
  }
)

onMounted(() => {
  document.body.setAttribute('class', store.theme)
})
</script>
