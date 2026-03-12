import React from 'react'
import { ComponentInfoType } from '@/store/modules/componentsSlice'
import { componentMap } from '@/components/QuestionComponents'

/**
 * 组件渲染器：根据 type 从集中映射表查找对应的渲染组件
 * 新增题型无需修改此文件，只需在 componentMap 中注册即可
 */
const ComponentRender: React.FC<{ component: ComponentInfoType }> = ({ component }) => {
  const { type, props } = component

  const entry = componentMap[type]
  if (!entry) return null

  const { Component } = entry
  return <Component {...props} />
}

export default ComponentRender
