
import { globalShortcut } from 'electron'

import { createPlugin, focusAllPlugin } from '~/server/plugin'

// 初始化快捷键
export const initShortcut = () => {
  // 开启配置插件
  // 打开配置插件的快捷键已移除
  // 激活全部插件
  globalShortcut.register('CommandOrControl+Shift+Alt+m', () => {
    focusAllPlugin()
  })
}
