
import { app, BrowserWindow, protocol } from 'electron'

import { initDevtools } from './devtool'
import { initLock } from './locker'
import { initTray } from './tray'
import { createBootWindow } from './window'

import { initIPC } from '~/event/handle'
import { createPlugin } from '~/server/plugin'
import { initShortcut } from './shortcut'

// 初始化应用锁
initLock()

// 注册协议
protocol.registerSchemesAsPrivileged([{ scheme: 'monit', privileges: { secure: true, standard: true } }])

// 准备就绪
app.on('ready', () => {
  // 初始化系统托盘
  initTray()

  // 初始化事件监听
  initIPC()

  // 安装调试插件
  initDevtools()

  // 初始化快捷键
  initShortcut()

  // 初始化自启动窗口
  createBootWindow()

  // 检查更新 已移除
})

// 激活窗口
app.on('activate', () => {
  // 不自动打开 guide
})

// 阻止托盘退出
app.on('window-all-closed', () => {})
