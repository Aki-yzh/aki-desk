

import { debugFilter } from './utils'

// 主题配置
interface theme {
  name: string
  debug?: boolean
}

// 主题列表
export const themeList: theme[] = debugFilter([{ name: 'dark' }, { name: 'light' }, { name: 'punk' }])
