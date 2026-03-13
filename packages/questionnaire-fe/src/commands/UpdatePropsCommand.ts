import { Command, AppDispatch } from './types'
import { updateComponentProps } from '@/store/modules/componentsSlice'
import { ComponentPropsType } from '@/components/QuestionComponents'

/**
 * UpdatePropsCommand —— 修改组件属性
 *
 * 支持 merge：连续修改同一组件的属性会被合并为一条命令。
 * 例如输入 "你好世界" 四个字 → 4 次 dispatch → merge 后只有 1 条：
 *   { oldProps: "题目", newProps: "你好世界" }
 * undo 一次直接回到 "题目"。
 *
 * merge 规则：同类命令 + 同一组件 → 保留最初的 oldProps + 最新的 newProps
 */
export class UpdatePropsCommand implements Command {
  private dispatch: AppDispatch
  private componentId: string
  private oldProps: ComponentPropsType
  private newProps: ComponentPropsType
  private oldTitle: string
  private newTitle: string

  constructor(
    dispatch: AppDispatch,
    componentId: string,
    oldProps: ComponentPropsType,
    newProps: ComponentPropsType,
    oldTitle: string = '',
    newTitle: string = ''
  ) {
    this.dispatch = dispatch
    this.componentId = componentId
    this.oldProps = oldProps
    this.newProps = newProps
    this.oldTitle = oldTitle
    this.newTitle = newTitle
  }

  execute() {
    this.dispatch(
      updateComponentProps({
        fe_id: this.componentId,
        newProps: this.newProps
      })
    )
  }

  undo() {
    this.dispatch(
      updateComponentProps({
        fe_id: this.componentId,
        newProps: this.oldProps
      })
    )
  }

  getDescription() {
    return `修改了组件属性`
  }

  /**
   * 合并逻辑：同类命令 + 同一 componentId → 可合并
   * 保留最早的 oldProps（最初状态） + 最新的 newProps（最终状态）
   */
  merge(other: Command): Command | null {
    if (!(other instanceof UpdatePropsCommand)) return null
    if (other.componentId !== this.componentId) return null

    return new UpdatePropsCommand(
      this.dispatch,
      this.componentId,
      this.oldProps,   // 保留最初的旧值
      other.newProps,  // 使用最新的新值
      this.oldTitle,
      other.newTitle
    )
  }
}
