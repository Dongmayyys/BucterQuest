import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { ComponentPropsType, ComponentType } from '@/components/QuestionComponents'

export type ComponentInfoType = {
  fe_id: string
  type: string
  title: string
  props: ComponentPropsType
}

export type ComponentsStateType = {
  selectedId: string
  componentList: Array<ComponentInfoType>
  version: number
}

const initialState: ComponentsStateType = {
  selectedId: '',
  componentList: [],
  version: 1
}

// 生成唯一ID
const generateID = () => {
  return Math.floor(Math.random() * 1000000).toString()
}

export const componentsSlice = createSlice({
  name: 'components',
  initialState,
  reducers: {
    resetComponents: (
      state: ComponentsStateType,
      action: PayloadAction<{
        selectedId: string
        componentList: Array<ComponentInfoType>
        version: number
      }>
    ) => {
      return {
        ...action.payload
      }
    },
    setSelectedId: (state: ComponentsStateType, action: PayloadAction<string>) => {
      // 选中是"浏览"不是"编辑"，不进 Command 历史栈
      state.selectedId = action.payload
    },
    addComponent: (
      state: ComponentsStateType,
      action: PayloadAction<{
        type: string
        title: string
        props: ComponentPropsType
      }>
    ) => {
      const { type, title, props } = action.payload
      const newComponent: ComponentInfoType = {
        fe_id: generateID(),
        type,
        title,
        props
      }

      // 若当前有选中组件，则插入到选中组件下方；否则保持追加到末尾
      const selectedIndex = state.componentList.findIndex(
        component => component.fe_id === state.selectedId
      )
      if (selectedIndex >= 0) {
        state.componentList.splice(selectedIndex + 1, 0, newComponent)
      } else {
        state.componentList.push(newComponent)
      }

      state.selectedId = newComponent.fe_id
    },
    deleteComponent: (state: ComponentsStateType, action: PayloadAction<string>) => {
      const deleteId = action.payload
      const deleteIndex = state.componentList.findIndex(component => component.fe_id === deleteId)
      if (deleteIndex < 0) return

      state.componentList.splice(deleteIndex, 1)

      if (state.selectedId === deleteId) {
        if (state.componentList.length === 0) {
          state.selectedId = ''
        } else if (deleteIndex < state.componentList.length) {
          state.selectedId = state.componentList[deleteIndex].fe_id
        } else {
          state.selectedId = state.componentList[state.componentList.length - 1].fe_id
        }
      }
    },
    /**
     * 在指定位置插入组件（DeleteComponentCommand.undo 专用）
     * 普通添加走 addComponent，此 reducer 用于精确恢复被删除组件的原位置
     */
    insertComponentAt: (
      state: ComponentsStateType,
      action: PayloadAction<{
        component: ComponentInfoType
        index: number
      }>
    ) => {
      const { component, index } = action.payload
      const safeIndex = Math.min(index, state.componentList.length)
      state.componentList.splice(safeIndex, 0, component)
    },
    updateComponentProps: (
      state: ComponentsStateType,
      action: PayloadAction<{
        fe_id: string
        newProps: ComponentPropsType
      }>
    ) => {
      const { fe_id, newProps } = action.payload

      const targetComponent = state.componentList.find(c => c.fe_id === fe_id)
      if (targetComponent) {
        targetComponent.props = newProps

        // Sync the top level title with the new props
        const propsRecord = newProps as Record<string, unknown>
        const possibleTitles = [
          propsRecord.title,
          propsRecord.text,
          propsRecord.label,
          propsRecord.content,
          propsRecord.name,
          propsRecord.value
        ]
        const newTitle = possibleTitles.find(t => typeof t === 'string' && t.trim().length > 0)

        if (newTitle !== undefined) {
          targetComponent.title = (newTitle as string).trim()
        }
      }
    },
    changeComponentTitle: (
      state: ComponentsStateType,
      action: PayloadAction<{
        fe_id: string
        title: string
      }>
    ) => {
      const { fe_id, title } = action.payload

      const targetComponent = state.componentList.find(c => c.fe_id === fe_id)
      if (targetComponent) {
        targetComponent.title = title
      }
    },
    reorderComponents: (
      state: ComponentsStateType,
      action: PayloadAction<{
        sourceIndex: number
        destinationIndex: number
      }>
    ) => {
      const { sourceIndex, destinationIndex } = action.payload

      if (
        sourceIndex < 0 ||
        sourceIndex >= state.componentList.length ||
        destinationIndex < 0 ||
        destinationIndex >= state.componentList.length
      ) {
        return
      }

      const newComponentList = [...state.componentList]
      const [movedComponent] = newComponentList.splice(sourceIndex, 1)
      newComponentList.splice(destinationIndex, 0, movedComponent)

      state.componentList = newComponentList
    },
    setVersion: (state: ComponentsStateType, action: PayloadAction<number>) => {
      state.version = action.payload
    }
  }
})

export const {
  resetComponents,
  setSelectedId,
  addComponent,
  deleteComponent,
  insertComponentAt,
  updateComponentProps,
  changeComponentTitle,
  reorderComponents,
  setVersion
} = componentsSlice.actions

export default componentsSlice.reducer
