import { Command, AppDispatch } from './types'
import {
  deleteComponent as deleteComponentAction,
  insertComponentAt,
  setSelectedId,
  ComponentInfoType
} from '@/store/modules/componentsSlice'

/**
 * DeleteComponentCommand —— 删除组件
 *
 * 4 种 Command 中最复杂的一个。
 * undo 需要同时恢复：
 *   1. 组件完整数据（type/title/props/fe_id）
 *   2. 组件在列表中的原始位置（index）
 *   3. 删除前的 selectedId（因为 deleteComponent 会自动切换选中项）
 */
export class DeleteComponentCommand implements Command {
  private dispatch: AppDispatch
  private getState: () => any
  private targetFeId: string

  // 在 execute 时捕获，undo 时恢复
  private deletedComponent: ComponentInfoType | null = null
  private deletedIndex: number = -1
  private previousSelectedId: string = ''

  constructor(dispatch: AppDispatch, getState: () => any, targetFeId: string) {
    this.dispatch = dispatch
    this.getState = getState
    this.targetFeId = targetFeId
  }

  execute() {
    const state = this.getState().components
    const list: ComponentInfoType[] = state.componentList

    // 保存删除前的完整信息（供 undo 使用）
    this.deletedIndex = list.findIndex((c: ComponentInfoType) => c.fe_id === this.targetFeId)
    this.deletedComponent = this.deletedIndex >= 0
      ? JSON.parse(JSON.stringify(list[this.deletedIndex]))
      : null
    this.previousSelectedId = state.selectedId

    this.dispatch(deleteComponentAction(this.targetFeId))
  }

  undo() {
    if (!this.deletedComponent || this.deletedIndex < 0) return

    // 1. 恢复组件到原位置
    this.dispatch(
      insertComponentAt({
        component: this.deletedComponent,
        index: this.deletedIndex
      })
    )

    // 2. 恢复删除前的选中状态
    this.dispatch(setSelectedId(this.previousSelectedId))
  }

  getDescription() {
    return `删除了${this.deletedComponent?.title || '组件'}`
  }
}
