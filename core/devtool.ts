

import installExtension, { VUEJS_DEVTOOLS } from 'electron-devtools-installer'

// 初始化调试工具
export const initDevtools = () => {
  try {
    installExtension(VUEJS_DEVTOOLS)
  } catch (err: any) {
    console.error('Vue Devtools 安装失败：', err.message)
  }
}
