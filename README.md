# AI销货单助手（中国大陆中转版）

这是基于原项目复制出来的独立仓库，用于做中国大陆可访问方案。

当前采用的路线是：

1. 前端继续保留现有 React + Vite 页面和 UI
2. 前端后续统一改成走自己的 `/api`
3. 第一阶段先保留 Supabase，避免一次性迁库
4. 中转层优先按 CloudBase Hosting + Cloud Functions 规划

## 当前阶段

当前完成的是 Phase 1：独立项目骨架 + 中转架构准备。

已完成：

- 从原项目复制前端、页面逻辑、登录接口骨架
- 排除 `.git`、`node_modules`、`dist`、`.env`、`.env.local`
- 当前目录已重新 `git init`，和原仓库历史完全分开
- 新增统一环境变量入口
- 新增统一 API 访问入口
- 新增 CloudBase 接入目录骨架
- 新增迁移审计文档，标出仍然直连 Supabase 的文件和优先改造接口

## 目录说明

```text
src/                   前端页面与逻辑
api/                   平台无关的 HTTP 入口包装
server/                本地开发与中转接口处理器
cloudbase/             CloudBase 部署骨架与说明
docs/                  迁移说明、接口清单、审计文档
supabase/              原有 Supabase SQL 参考
```

## 本地运行

1. 复制环境变量模板：

```bash
cp .env.example .env.local
```

2. 在 `.env.local` 填入当前可用的 Supabase 测试环境变量

3. 安装依赖并启动：

```bash
npm install
npm run dev
```

4. 打开：

```text
http://localhost:5173
```

## CloudBase 方向

当前还没有把全部业务数据正式迁进 CloudBase。

这一版的目标不是一次迁完，而是先把结构改成下面这种：

```text
浏览器 -> /api/* -> CloudBase 云函数 -> Supabase / 未来自有数据库
```

CloudBase 手动资源准备见：

- `docs/phase1-mainland-migration.md`
- `cloudbase/README.md`

## 说明

- 原项目不会被修改
- 当前仓库是一个全新的独立项目
- 这一阶段优先保证“能继续开发迁移”，不是一次性完成全部替换
