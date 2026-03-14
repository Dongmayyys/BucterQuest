# 📋 BucterForm — 低代码问卷编辑平台

针对学校师生的问卷调查平台，支持多种题型的可视化编辑、拖拽编排、发布与数据收集。

## ✨ 功能特性

- 🎨 **可视化编辑器** — 组件市场 / 画布 / 属性面板三栏布局，所见即所得
- 🧩 **Schema 驱动** — JSON 配置动态分发渲染 12 种题型，编辑端与答题端共用同一套协议
- ↩️ **撤回/重做** — 基于 Command Pattern，支持连续同类操作自动合并
- 🔀 **拖拽排序** — 基于 dnd-kit，拖拽操作接入 Command 撤回系统
- ⭐ **问卷管理** — 星标收藏、回收站、批量删除、列表/卡片视图切换
- 📊 **数据统计** — 答卷数据可视化展示
- 🔐 **用户认证** — JWT 鉴权 + 邮箱验证注册
- 📱 **响应式** — 适配移动端填写场景

## 🛠 技术栈

| 层级 | 技术 |
|------|------|
| **前端** | React 18 + TypeScript |
| **状态管理** | Redux Toolkit |
| **拖拽** | dnd-kit |
| **动画** | framer-motion |
| **路由** | React Router v6 |
| **后端** | NestJS |
| **数据库** | MySQL + MongoDB |
| **部署** | Docker + GitHub Actions |
| **包管理** | pnpm workspace (Monorepo) |

## 📁 项目结构

```
BucterQuest/
├── packages/
│   ├── questionnaire-fe/     # 管理端（React + Vite）
│   ├── questionnaire-client/ # 答题端（Next.js）
│   ├── questionnaire-be/     # 后端（NestJS）
│   └── shared/               # 共享类型
├── docker/
├── docker-compose.yml
└── pnpm-workspace.yaml
```

## 🚀 快速开始

```bash
pnpm install

# 管理端
pnpm --filter questionnaire-fe dev

# 答题端
pnpm --filter questionnaire-client dev

# 后端
pnpm --filter questionnaire-be start:dev
```

## 🐳 Docker 部署

```bash
docker-compose up -d
```

## 📌 Roadmap

- [ ] AI 辅助生成问卷
- [ ] 问卷模板市场
- [ ] 答卷数据导出 Excel
- [ ] 填写逻辑跳转（条件分支）
- [ ] 多人协作编辑

## 📄 License

MIT
