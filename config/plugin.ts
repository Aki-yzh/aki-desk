

import { debugFilter } from './utils'

// 插件配置
interface plugin {
  icon: string
  name: string
  size: number[]
  description: string
  debug?: boolean
  multiple?: boolean
}

// 插件列表
export const pluginList: plugin[] = debugFilter([
  // removed: github plugin
  // 增大购物清单窗口初始尺寸，避免底部输入被裁切
  { icon: '🛒', name: 'shopping', size: [3, 5], description: '购物' },
  { icon: '📝', name: 'todo', size: [4, 6], description: '待办' },

  // 便笺：允许多开窗口
  { icon: '🗒️', name: 'note', size: [3, 4], description: '便笺', multiple: true },

  { icon: '⏱️', name: 'clock', size: [4, 2], description: '时钟' },
  // { icon: '👏', name: 'guide', size: [2, 2], description: '欢迎' },

])

// 判断插件存在
export const pluginExist = (name: string): boolean => {
  return pluginList.some((item) => item.name === name)
}

// 获取插件配置
export const getPluginConfig = (name: string): plugin => {
  return pluginList.find((item) => item.name === name) as plugin
}
