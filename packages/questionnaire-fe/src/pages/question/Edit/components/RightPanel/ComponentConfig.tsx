import React, { Suspense } from 'react'
import { useSelector } from 'react-redux'
import { Empty, Spin } from 'antd'
import { RootState } from '@/store'
import { componentMap } from '@/components/QuestionComponents'

/**
 * 属性配置面板：根据选中组件的 type 从集中映射表查找对应的配置组件
 * 新增题型无需修改此文件，只需在 componentMap 中注册即可
 * 配置组件通过 React.lazy 懒加载，首次打开时显示 loading
 */
const ComponentConfig: React.FC = () => {
  const selectedId = useSelector((state: RootState) => state.components.selectedId)
  const componentList = useSelector((state: RootState) => state.components.componentList)

  const selectedComponent = componentList.find(c => c.fe_id === selectedId)

  if (!selectedComponent) {
    return (
      <div className="h-96 flex justify-center items-center">
        <Empty description="请先选择一个组件" />
      </div>
    )
  }

  const entry = componentMap[selectedComponent.type]
  if (!entry) {
    return (
      <div className="p-4">
        <p>当前组件类型：{selectedComponent.type}</p>
        <p>暂未实现此类型的配置界面</p>
      </div>
    )
  }

  const { ConfigComponent } = entry

  return (
    <div className="p-2 h-full overflow-y-auto">
      <Suspense fallback={<Spin className="w-full flex justify-center pt-8" />}>
        <ConfigComponent componentId={selectedComponent.fe_id} />
      </Suspense>
    </div>
  )
}

export default ComponentConfig
