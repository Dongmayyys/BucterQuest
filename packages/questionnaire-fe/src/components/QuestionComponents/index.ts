import { QuestionCheckboxPropsType } from './QuestionCheckbox'
import { QuestionDatePropsType } from './QuestionDate'
import { QuestionDropdownPropsType } from './QuestionDropdown'
import { QuestionMatrixCheckboxPropsType } from './QuestionMatrixCheckbox'
import { QuestionMatrixRadioPropsType } from './QuestionMatrixRadio'
import { QuestionNPSPropsType } from './QuestionNPS'
import { QuestionParagraphPropsType } from './QuestionParagraph'
import { QuestionRadioPropsType } from './QuestionRadio'
import { QuestionRatingPropsType } from './QuestionRating'
import { QuestionShortAnswerPropsType } from './QuestionShortAnswer'
import { QuestionSliderPropsType } from './QuestionSlider'
import { QuestionTitlePropsType } from './QuestionTitle'

// ========== 类型定义 ==========

export type ComponentPropsType =
  | QuestionShortAnswerPropsType
  | QuestionRadioPropsType
  | QuestionCheckboxPropsType
  | QuestionParagraphPropsType
  | QuestionDropdownPropsType
  | QuestionRatingPropsType
  | QuestionNPSPropsType
  | QuestionMatrixRadioPropsType
  | QuestionMatrixCheckboxPropsType
  | QuestionSliderPropsType
  | QuestionDatePropsType
  | QuestionTitlePropsType

export enum ComponentType {
  QuestionShortAnswer = 'questionShortAnswer',
  QuestionRadio = 'questionRadio',
  QuestionCheckbox = 'questionCheckbox',
  QuestionParagraph = 'questionParagraph',
  QuestionDropdown = 'questionDropdown',
  QuestionRating = 'questionRating',
  QuestionNPS = 'questionNPS',
  QuestionMatrixRadio = 'questionMatrixRadio',
  QuestionMatrixCheckbox = 'questionMatrixCheckbox',
  QuestionSlider = 'questionSlider',
  QuestionDate = 'questionDate',
  QuestionTitle = 'questionTitle'
}

// ========== 渲染组件导入 ==========

import QuestionShortAnswerComponent from './QuestionShortAnswer/Component'
import QuestionRadioComponent from './QuestionRadio/Component'
import QuestionCheckboxComponent from './QuestionCheckbox/Component'
import QuestionParagraphComponent from './QuestionParagraph/Component'
import QuestionDropdownComponent from './QuestionDropdown/Component'
import QuestionRatingComponent from './QuestionRating/Component'
import QuestionNPSComponent from './QuestionNPS/Component'
import QuestionMatrixRadioComponent from './QuestionMatrixRadio/Component'
import QuestionMatrixCheckboxComponent from './QuestionMatrixCheckbox/Component'
import QuestionSliderComponent from './QuestionSlider/Component'
import QuestionDateComponent from './QuestionDate/Component'
import QuestionTitleComponent from './QuestionTitle/Component'

// ========== 默认属性导入 ==========

import { QuestionShortAnswerDefaultProps } from './QuestionShortAnswer'
import { QuestionRadioDefaultProps } from './QuestionRadio'
import { QuestionCheckboxDefaultProps } from './QuestionCheckbox'
import { QuestionParagraphDefaultProps } from './QuestionParagraph'
import { QuestionDropdownDefaultProps } from './QuestionDropdown'
import { QuestionRatingDefaultProps } from './QuestionRating'
import { QuestionNPSDefaultProps } from './QuestionNPS'
import { QuestionMatrixRadioDefaultProps } from './QuestionMatrixRadio'
import { QuestionMatrixCheckboxDefaultProps } from './QuestionMatrixCheckbox'
import { QuestionSliderDefaultProps } from './QuestionSlider'
import { QuestionDateDefaultProps } from './QuestionDate'
import { QuestionTitleDefaultProps } from './QuestionTitle'

// ========== 配置组件导入（懒加载） ==========

import { lazy } from 'react'

const ShortAnswerConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/ShortAnswerConfig')
)
const RadioConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/RadioConfig')
)
const CheckboxConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/CheckboxConfig')
)
const ParagraphConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/ParagraphConfig')
)
const DropdownConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/DropdownConfig')
)
const RatingConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/RatingConfig')
)
const NPSConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/NPSConfig')
)
const MatrixRadioConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/MatrixRadioConfig')
)
const MatrixCheckboxConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/MatrixCheckboxConfig')
)
const SliderConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/SliderConfig')
)
const DateConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/DateConfig')
)
const TitleConfig = lazy(
  () => import('@/pages/question/Edit/components/RightPanel/configComponents/TitleConfig')
)

// ========== 集中映射表 ==========
// 新增题型只需在此处添加一条记录 + 新建对应的组件文件

export type ComponentMapEntry = {
  title: string
  Component: React.FC<any>
  ConfigComponent: React.LazyExoticComponent<React.FC<{ componentId: string }>>
  defaultProps: ComponentPropsType
}

export const componentMap: Record<string, ComponentMapEntry> = {
  [ComponentType.QuestionShortAnswer]: {
    title: '简答题',
    Component: QuestionShortAnswerComponent,
    ConfigComponent: ShortAnswerConfig,
    defaultProps: QuestionShortAnswerDefaultProps
  },
  [ComponentType.QuestionRadio]: {
    title: '单选题',
    Component: QuestionRadioComponent,
    ConfigComponent: RadioConfig,
    defaultProps: QuestionRadioDefaultProps
  },
  [ComponentType.QuestionCheckbox]: {
    title: '多选题',
    Component: QuestionCheckboxComponent,
    ConfigComponent: CheckboxConfig,
    defaultProps: QuestionCheckboxDefaultProps
  },
  [ComponentType.QuestionParagraph]: {
    title: '段落题',
    Component: QuestionParagraphComponent,
    ConfigComponent: ParagraphConfig,
    defaultProps: QuestionParagraphDefaultProps
  },
  [ComponentType.QuestionDropdown]: {
    title: '下拉选择题',
    Component: QuestionDropdownComponent,
    ConfigComponent: DropdownConfig,
    defaultProps: QuestionDropdownDefaultProps
  },
  [ComponentType.QuestionRating]: {
    title: '评分题',
    Component: QuestionRatingComponent,
    ConfigComponent: RatingConfig,
    defaultProps: QuestionRatingDefaultProps
  },
  [ComponentType.QuestionNPS]: {
    title: 'NPS评分题',
    Component: QuestionNPSComponent,
    ConfigComponent: NPSConfig,
    defaultProps: QuestionNPSDefaultProps
  },
  [ComponentType.QuestionMatrixRadio]: {
    title: '矩阵单选题',
    Component: QuestionMatrixRadioComponent,
    ConfigComponent: MatrixRadioConfig,
    defaultProps: QuestionMatrixRadioDefaultProps
  },
  [ComponentType.QuestionMatrixCheckbox]: {
    title: '矩阵多选题',
    Component: QuestionMatrixCheckboxComponent,
    ConfigComponent: MatrixCheckboxConfig,
    defaultProps: QuestionMatrixCheckboxDefaultProps
  },
  [ComponentType.QuestionSlider]: {
    title: '滑块题',
    Component: QuestionSliderComponent,
    ConfigComponent: SliderConfig,
    defaultProps: QuestionSliderDefaultProps
  },
  [ComponentType.QuestionDate]: {
    title: '日期选择题',
    Component: QuestionDateComponent,
    ConfigComponent: DateConfig,
    defaultProps: QuestionDateDefaultProps
  },
  [ComponentType.QuestionTitle]: {
    title: '分段标题',
    Component: QuestionTitleComponent,
    ConfigComponent: TitleConfig,
    defaultProps: QuestionTitleDefaultProps
  }
}
