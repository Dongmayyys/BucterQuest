import { componentMap } from '@/components/QuestionComponents'

/**
 * 根据组件类型获取对应默认属性和标题
 * 从集中映射表查找，新增题型无需修改此文件
 * @param type 组件类型
 * @returns 组件默认属性和标题，未找到返回 null
 */
export function getComponentDefaultProps(type: string) {
  const entry = componentMap[type]
  if (!entry) return null

  return {
    title: entry.title,
    props: entry.defaultProps
  }
}
