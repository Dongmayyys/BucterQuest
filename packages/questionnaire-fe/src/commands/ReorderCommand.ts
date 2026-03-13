import { Command, AppDispatch } from './types'
import { reorderComponents } from '@/store/modules/componentsSlice'

/**
 * ReorderCommand —— 拖拽排序
 *
 * 4 种 Command 中最简单的：正反操作天然对称（交换 source/dest）。
 * 不需要 merge —— 每次拖拽都是完整操作，不存在"连续拖拽同一组件"的场景。
 */
export class ReorderCommand implements Command {
  private dispatch: AppDispatch
  private sourceIndex: number
  private destinationIndex: number

  constructor(dispatch: AppDispatch, sourceIndex: number, destinationIndex: number) {
    this.dispatch = dispatch
    this.sourceIndex = sourceIndex
    this.destinationIndex = destinationIndex
  }

  execute() {
    this.dispatch(
      reorderComponents({
        sourceIndex: this.sourceIndex,
        destinationIndex: this.destinationIndex
      })
    )
  }

  undo() {
    // 天然对称：反向交换即可
    this.dispatch(
      reorderComponents({
        sourceIndex: this.destinationIndex,
        destinationIndex: this.sourceIndex
      })
    )
  }

  getDescription() {
    return `移动了组件顺序`
  }
}
