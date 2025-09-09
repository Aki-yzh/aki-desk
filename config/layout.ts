
import { debugFilter } from './utils'

// 布局配置
interface layout {
  name: string
  debug?: boolean
}

// 布局列表
export const layoutList: layout[] = debugFilter([{ name: 'maco' }, { name: 'wine' }])
