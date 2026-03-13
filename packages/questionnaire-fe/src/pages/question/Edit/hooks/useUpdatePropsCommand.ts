import { useCallback } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '@/store'
import store from '@/store'
import { commandManager, UpdatePropsCommand } from '@/commands'
import { ComponentPropsType } from '@/components/QuestionComponents'

/**
 * 属性更新 Hook —— 将 dispatch(updateComponentProps) 包装为 UpdatePropsCommand
 *
 * 使用方式：
 *   const updateProps = useUpdatePropsCommand(componentId)
 *   updateProps(newProps) // 自动创建 Command、捕获 oldProps、交给 CommandManager
 *
 * UpdatePropsCommand 的 merge 机制会自动合并连续的同组件属性修改。
 */
export function useUpdatePropsCommand(componentId: string) {
  const componentList = useSelector((state: RootState) => state.components.componentList)
  const currentComponent = componentList.find(c => c.fe_id === componentId)

  const updateProps = useCallback(
    (newProps: ComponentPropsType) => {
      if (!currentComponent) return

      // 捕获修改前的 props 和 title（用于 undo）
      const oldProps = { ...currentComponent.props } as ComponentPropsType
      const oldTitle = currentComponent.title

      commandManager.execute(
        new UpdatePropsCommand(
          store.dispatch,
          componentId,
          oldProps,
          newProps,
          oldTitle
        )
      )
    },
    [currentComponent, componentId]
  )

  return updateProps
}
