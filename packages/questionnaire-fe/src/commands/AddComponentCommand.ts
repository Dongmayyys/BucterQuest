import { Command, AppDispatch } from './types'
import {
  addComponent,
  deleteComponent as deleteComponentAction,
  ComponentInfoType
} from '@/store/modules/componentsSlice'

/**
 * AddComponentCommand —— 添加组件
 *
 * execute: 在指定位置插入新组件
 * undo:    删除该组件
 *
 * 注意：fe_id 由 reducer 内部生成，execute 后需要从 store 中捕获实际的 fe_id，
 * 但由于 addComponent 的 reducer 会将新组件设为 selectedId，
 * 我们可以在 execute 后读取 selectedId 来获取新组件的 fe_id。
 */
export class AddComponentCommand implements Command {
  private dispatch: AppDispatch
  private componentType: string
  private title: string
  private props: Record<string, any>
  private createdFeId: string | null = null
  private getState: () => any

  constructor(
    dispatch: AppDispatch,
    getState: () => any,
    componentType: string,
    title: string,
    props: Record<string, any>
  ) {
    this.dispatch = dispatch
    this.getState = getState
    this.componentType = componentType
    this.title = title
    this.props = props
  }

  execute() {
    this.dispatch(
      addComponent({
        type: this.componentType,
        title: this.title,
        props: this.props
      })
    )
    // 捕获新创建的 fe_id（addComponent 会将新组件设为 selectedId）
    this.createdFeId = this.getState().components.selectedId
  }

  undo() {
    if (this.createdFeId) {
      this.dispatch(deleteComponentAction(this.createdFeId))
    }
  }

  getDescription() {
    return `添加了${this.title}`
  }
}
