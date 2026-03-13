import store from '@/store'

/**
 * Command 接口 —— Command Pattern 的核心抽象
 *
 * 每种编辑操作（添加/删除/修改属性/排序）封装为一个 Command 对象。
 * Command 知道如何执行自己（execute）和如何撤回自己（undo），
 * CommandManager 只负责调度，不关心具体操作内容。
 */
export interface Command {
  /** 执行操作（内部 dispatch Redux action） */
  execute(): void
  /** 反向执行（dispatch 反向 action） */
  undo(): void
  /** 语义描述（"添加了单选题" / "修改了标题"） */
  getDescription(): string
  /** 与同类操作合并（可选）。返回合并后的 Command，或 null 表示不可合并 */
  merge?(other: Command): Command | null
}

/** Redux dispatch 类型的便捷别名 */
export type AppDispatch = typeof store.dispatch
