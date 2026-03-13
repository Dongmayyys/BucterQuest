import React, { useState } from 'react'
import ComponentWapper from '@/pages/question/Edit/components/ComponentWapper'
import ComponentRender from '@/pages/question/Edit/components/ComponentRender'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/store'
import useScrollToSelected from '@/pages/question/Edit/hooks/useScrollToSelected'
import { Typography, App } from 'antd'
import { reorderComponents } from '@/store/modules/componentsSlice'
import { commandManager, ReorderCommand } from '@/commands'
import store from '@/store'
import DevTools from '@/components/DevTools'
import clsx from 'clsx'

// ========== dnd-kit 导入 ==========
// DndContext: 拖拽上下文（类比 rbd 的 DragDropContext）
// closestCenter: 碰撞检测算法——计算拖拽元素中心点离哪个目标最近
// DragOverlay: 拖拽时跟随鼠标的"幽灵预览"（rbd 自动生成，dnd-kit 需要声明式定义）
import {
  DndContext,
  closestCenter,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent
} from '@dnd-kit/core'

// SortableContext: 告诉 dnd-kit 哪些 id 参与排序（rbd 不需要，因为 Droppable 自动追踪子元素）
// verticalListSortingStrategy: 垂直列表的排序策略（计算位移方向）
import {
  SortableContext,
  verticalListSortingStrategy
} from '@dnd-kit/sortable'

import { ComponentInfoType } from '@/store/modules/componentsSlice'

const { Title, Paragraph } = Typography

const EditCanvas: React.FC = () => {
  const { message } = App.useApp()
  const componentList = useSelector((state: RootState) => state.components.componentList)
  const pageConfig = useSelector((state: RootState) => state.pageConfig)
  const { getRef } = useScrollToSelected()
  const dispatch = useDispatch()

  // ========== dnd-kit 状态 ==========
  // activeId: 当前正在被拖拽的组件 id（用于 DragOverlay 渲染预览）
  const [activeId, setActiveId] = useState<string | null>(null)

  // ========== 传感器配置 ==========
  // 传感器(Sensor)是 dnd-kit 的概念，rbd 没有——它定义"什么手势触发拖拽"
  // PointerSensor: 鼠标/触摸传感器
  // activationConstraint: 鼠标移动 5px 后才开始拖拽，防止点击时误触发
  //   （rbd 内置了类似逻辑，dnd-kit 需要显式配置——更灵活但更啰嗦）
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5
      }
    })
  )

  // ========== 事件处理 ==========

  // 拖拽开始：记录被拖的组件 id（给 DragOverlay 用）
  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
  }

  // 拖拽结束：计算新位置，dispatch Redux action
  // 对比 rbd: rbd 给你 source.index 和 destination.index（数字）
  //          dnd-kit 给你 active.id 和 over.id（字符串 id），需要自己查 index
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    setActiveId(null)

    // over 为 null = 拖到了列表外面，不处理
    if (!over || active.id === over.id) return

    // 从 id 查 index（rbd 直接给 index，dnd-kit 需要这一步）
    const sourceIndex = componentList.findIndex(c => c.fe_id === active.id)
    const destinationIndex = componentList.findIndex(c => c.fe_id === over.id)

    if (sourceIndex === -1 || destinationIndex === -1) return

    commandManager.execute(new ReorderCommand(store.dispatch, sourceIndex, destinationIndex))
    message.success('组件顺序已更新', 0.5)
  }

  // 当前被拖拽的组件数据（给 DragOverlay 渲染预览用）
  const activeComponent = activeId
    ? componentList.find(c => c.fe_id === activeId)
    : null

  return (
    <div
      className={clsx(
        'h-full overflow-y-scroll custom-no-scrollbar',
        activeId && 'bg-custom-bg-100'
      )}
      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
    >
      {/* 调试工具 */}
      <DevTools />

      {/* 问卷头部 */}
      <div className="pt-4 px-4 pb-2">
        <Title
          level={3}
          style={{
            color: 'rgb(38, 166, 154)',
            textAlign: 'center',
            marginBottom: '8px'
          }}
        >
          {pageConfig.title}
        </Title>

        <Paragraph
          style={{
            textAlign: 'center',
            fontSize: '14px',
            marginBottom: '16px',
            color: 'rgb(114, 143, 158)'
          }}
        >
          {pageConfig.description}
        </Paragraph>
      </div>

      {/* ========== 问卷组件列表 ========== */}
      <div className="flex-1 px-4">
        {componentList.length > 0 ? (
          // DndContext: 拖拽的"大脑"，管所有事件和碰撞检测
          // sensors: 定义触发拖拽的手势（鼠标移动 5px）
          // collisionDetection: 碰撞检测算法
          //   closestCenter = 计算拖拽元素中心点离哪个目标中心点最近
          //   对于垂直列表排序，这个算法最直观
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            {/* SortableContext: 告诉 dnd-kit "这些 id 参与排序"
                items: 参与排序的 id 数组（必须和 useSortable 的 id 对应）
                strategy: 排序策略
                  verticalListSortingStrategy = 垂直列表（上下移动）
                  horizontalListSortingStrategy = 水平列表（左右移动）
                  rectSortingStrategy = 网格布局（二维） */}
            <SortableContext
              items={componentList.map(c => c.fe_id)}
              strategy={verticalListSortingStrategy}
            >
              <div
                className={clsx(
                  'rounded-lg transition-all duration-300',
                  activeId
                    ? 'bg-custom-primary-300 border border-custom-primary-100 shadow-inner'
                    : 'bg-custom-bg-100 border border-custom-bg-200'
                )}
                style={{ minHeight: '100px', padding: '8px' }}
              >
                {/* 拖拽提示 */}
                {componentList.length > 1 && (
                  <div className="text-xs text-center py-2 text-custom-text-200 mb-2 bg-custom-bg-200 rounded font-medium">
                    {activeId ? '↕️ 请拖放到目标位置...' : '↕️ 可通过拖拽组件调整顺序'}
                  </div>
                )}

                {componentList.map(component => (
                  // ComponentWapper 内部会调用 useSortable()
                  // 不再需要 <Draggable> 包裹 + render props
                  <div key={component.fe_id} className="mb-3" ref={getRef(component.fe_id)}>
                    <ComponentWapper
                      fe_id={component.fe_id}
                      isDragging={activeId === component.fe_id}
                    >
                      <ComponentRender component={component} />
                    </ComponentWapper>
                  </div>
                ))}
              </div>
            </SortableContext>

            {/* ========== DragOverlay ==========
                这是 dnd-kit 和 rbd 最大的区别之一：
                - rbd: 自动复制被拖元素作为跟随鼠标的预览（你无法控制预览长什么样）
                - dnd-kit: 你用 <DragOverlay> 声明式定义预览内容（完全可定制）
                
                好处：可以渲染简化版预览（比如只显示标题，不显示完整表单）
                当前实现：渲染和原组件一样的内容（保持视觉一致） */}
            <DragOverlay>
              {activeComponent ? (
                <div className="shadow-xl rounded-lg opacity-90 rotate-1 border-2 border-dashed border-custom-primary-100">
                  <ComponentWapper fe_id={activeComponent.fe_id} isDragging isOverlay>
                    <ComponentRender component={activeComponent} />
                  </ComponentWapper>
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        ) : (
          <div className="flex flex-col items-center justify-center h-[200px] text-custom-text-200 text-center border-2 border-dashed border-custom-bg-200 rounded-lg bg-custom-bg-100 p-6">
            <div className="text-lg mb-2">问卷内容为空</div>
            <div className="text-sm mb-4">请从左侧列表添加组件，或从其他问卷复制</div>
          </div>
        )}
      </div>

      {/* 问卷页脚 */}
      {pageConfig.footerText && (
        <div className="py-3 text-center text-sm text-custom-text-200">{pageConfig.footerText}</div>
      )}
    </div>
  )
}

export default EditCanvas
