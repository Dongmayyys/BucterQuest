import React from 'react'
import clsx from 'clsx'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/store'
import { setSelectedId } from '@/store/modules/componentsSlice'
import { MenuOutlined } from '@ant-design/icons'
import { Tooltip } from 'antd'

// ========== dnd-kit 排序 hook ==========
// useSortable 是 @dnd-kit/sortable 的核心 hook
// 它融合了 useDraggable + useDroppable，让一个元素既能被拖也能被放
// 返回值：
//   attributes: 无障碍属性（aria-*），挂到可拖拽元素上
//   listeners:  拖拽事件监听器（onPointerDown 等），可以挂到整个元素或只挂到手柄
//   setNodeRef: ref 回调，告诉 dnd-kit "这个 DOM 就是可排序项"
//   transform:  当前元素的位移（x, y, scaleX, scaleY），拖拽/让位时 dnd-kit 自动计算
//   transition: CSS transition 字符串，配合 transform 做平滑动画
//   isDragging: 这个元素是否正在被拖拽
import { useSortable } from '@dnd-kit/sortable'
// CSS.Transform.toString(): 把 { x, y, scaleX, scaleY } 转成 CSS transform 字符串
// 例如 { x: 0, y: 50, scaleX: 1, scaleY: 1 } → "translate3d(0px, 50px, 0) scaleX(1) scaleY(1)"
import { CSS } from '@dnd-kit/utilities'

type ComponentWapperProps = {
  children: React.ReactNode
  fe_id: string
  isDragging?: boolean
  isOverlay?: boolean // DragOverlay 中渲染时为 true，不需要绑定拖拽逻辑
}

const ComponentWapper: React.FC<ComponentWapperProps> = ({
  children,
  fe_id,
  isDragging = false,
  isOverlay = false
}) => {
  const selectedId = useSelector((state: RootState) => state.components.selectedId)
  const dispatch = useDispatch()

  // ========== useSortable hook ==========
  // 只在非 overlay 时调用（overlay 是预览副本，不参与排序）
  const {
    attributes,
    listeners,   // ← 这就是 rbd 的 dragHandleProps 的替代品
    setNodeRef,  // ← 这就是 rbd 的 provided.innerRef 的替代品
    transform,   // ← 当前位移，dnd-kit 自动更新（拖拽时跟鼠标走，让位时自动偏移）
    transition   // ← CSS transition，让位移动画平滑
  } = useSortable({ id: fe_id, disabled: isOverlay })

  // 把 transform 对象转成 CSS 字符串
  // 当元素被拖拽或需要让位时，dnd-kit 会更新 transform 值
  // 我们只需要把它应用到 style 上，动画效果就自动生效了
  // ——对比 rbd：rbd 内部用 position:fixed 直接移动元素，你看不到也控制不了
  // ——dnd-kit：通过 transform 暴露给你，你完全可以自定义动画效果
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    // 被拖拽的原位元素变半透明（视觉提示"它被拿走了"）
    opacity: isDragging ? 0.4 : 1
  }

  // 点击组件时选中（和之前一样，拖拽手柄和选中功能互不干扰）
  const handleClick = () => {
    if (selectedId === fe_id) {
      dispatch(setSelectedId(''))
    } else {
      dispatch(setSelectedId(fe_id))
    }
  }

  return (
    <div
      ref={setNodeRef}      // ① 告诉 dnd-kit "这个 div 就是可排序项"
      style={style}         // ② 应用 transform + transition（让位动画）
      {...attributes}       // ③ 无障碍属性
      className={clsx(
        'group p-4 bg-white rounded-lg mb-4 border border-transparent hover:border-custom-primary-100 relative shadow-sm hover:shadow',
        selectedId === fe_id && '!border-custom-primary-100 shadow-md',
        isDragging && 'opacity-40 border-dashed border-custom-primary-100'
      )}
      onClick={handleClick}
    >
      {/* 拖拽手柄
          关键点：listeners 只绑到手柄上，不绑到整个卡片
          这样点击卡片 = 选中，拖拽手柄 = 排序，互不干扰
          
          对比 rbd：rbd 有专门的 dragHandleProps 概念
          dnd-kit：listeners 就是事件监听器，你想绑哪就绑哪——更灵活 */}
      <Tooltip title="拖拽排序" placement="top" mouseEnterDelay={0.5}>
        <div
          {...listeners}  // ← 拖拽事件只绑到手柄图标上
          className={clsx(
            'absolute right-0 top-0 h-8 px-2.5 flex items-center justify-center bg-custom-bg-100 text-custom-text-200 cursor-grab active:cursor-grabbing rounded-bl-lg rounded-tr-md opacity-0 group-hover:opacity-100',
            selectedId === fe_id && 'opacity-100 bg-custom-primary-100 text-white',
            isDragging &&
              'opacity-100 cursor-grabbing bg-custom-primary-100 text-white shadow-inner'
          )}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
          <MenuOutlined className="text-[14px]" />
        </div>
      </Tooltip>

      {/* 左侧状态标识横条 */}
      {selectedId === fe_id && !isDragging && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-custom-primary-100 rounded-l-lg shadow-[1px_0_4px_rgba(38,166,154,0.3)]"></div>
      )}

      {/* 组件内容 */}
      <div className={clsx(isDragging && 'transform scale-[0.98] opacity-90')}>{children}</div>
    </div>
  )
}

export default ComponentWapper
