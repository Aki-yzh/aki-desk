

// 配置过滤
export const debugFilter = (list: any) => {
  return list.filter(({ debug }: any) => process.env.NODE_ENV === 'development' || !debug)
}
