import { Command } from './types'

/**
 * CommandManager —— 双栈历史管理器
 *
 * 职责：管理 undoStack / redoStack，调度 execute / undo / redo。
 * 不关心具体操作内容——只调 Command 的 execute() 和 undo()。
 *
 * 关键机制：
 * - execute 时尝试与栈顶 merge（合并连续的同类操作）
 * - 新操作清空 redoStack（分叉后的"未来"不再有效）
 */
class CommandManager {
  private undoStack: Command[] = []
  private redoStack: Command[] = []
  private listeners: Set<() => void> = new Set()

  /** 执行命令并入栈 */
  execute(cmd: Command) {
    cmd.execute()

    // 尝试与栈顶命令合并（如连续修改同一组件属性 → 压缩为一条）
    const top = this.undoStack.at(-1)
    if (top?.merge) {
      const merged = top.merge(cmd)
      if (merged) {
        this.undoStack[this.undoStack.length - 1] = merged // 替换栈顶
        this.notify()
        return
      }
    }

    this.undoStack.push(cmd)
    this.redoStack = [] // 新操作清空"未来"
    this.notify()
  }

  /** 撤销 */
  undo() {
    const cmd = this.undoStack.pop()
    if (!cmd) return
    cmd.undo()
    this.redoStack.push(cmd)
    this.notify()
  }

  /** 重做 */
  redo() {
    const cmd = this.redoStack.pop()
    if (!cmd) return
    cmd.execute()
    this.undoStack.push(cmd)
    this.notify()
  }

  get canUndo() {
    return this.undoStack.length > 0
  }

  get canRedo() {
    return this.redoStack.length > 0
  }

  /** 清空历史（加载新问卷时调用） */
  reset() {
    this.undoStack = []
    this.redoStack = []
    this.notify()
  }

  // ========== 订阅机制（让 React 组件感知 canUndo/canRedo 变化） ==========

  subscribe(listener: () => void) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  private notify() {
    this.listeners.forEach(fn => fn())
  }

  /** 用于 useSyncExternalStore 的 getSnapshot */
  getSnapshot() {
    return { canUndo: this.canUndo, canRedo: this.canRedo }
  }
}

/** 全局单例 */
export const commandManager = new CommandManager()
