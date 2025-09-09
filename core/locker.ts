
import { app } from 'electron'

import { focusAllPlugin } from '~/server/plugin'

// 初始化应用锁
export const initLock = () => {
  // 限制实例个数
  if (!app.requestSingleInstanceLock()) {
    app.quit()
  }

  // 激活全部插件
  app.on('second-instance', () => {
    focusAllPlugin()
  })
}
