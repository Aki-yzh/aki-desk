

import { createRouter, createWebHashHistory } from 'vue-router'
import { pluginList } from '~/config/plugin'

// 自动生成路由
const routes = pluginList.map((item) => {
  return {
    name: item.name,
    path: '/' + item.name,
    component: async () => {
      // 动态导入插件组件，若文件缺失则返回一个简单占位组件，避免路由加载抛错
      try {
        const mod = await import('./plugins/' + item.name)
        // 支持默认导出和命名导出
        return (mod && (mod.default || mod)) as any
      } catch (e) {
        return {
          // 简单的运行时组件，显示插件已被删除的信息
          template: '<div style="padding:16px">插件已删除或不可用</div>'
        }
      }
    }
  }
})

// 创建路由
const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
