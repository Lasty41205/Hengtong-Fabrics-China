# 中国大陆中转版 Phase 1 迁移说明

## 结论

这一阶段的目标已经明确：

1. 保留现有前端页面、交互和 UI
2. 保留 Supabase 作为暂时的数据底座
3. 前端开始统一收口到自己的 `/api`
4. 中转层优先按 CloudBase Hosting + Cloud Functions 设计

当前还不是“彻底去 Supabase”的版本，而是“先把迁移入口搭起来”的版本。

## 当前架构

```text
浏览器
  -> Vite 前端
  -> /api/*
  -> 本地 dev 中间层 / 未来 CloudBase 云函数
  -> Supabase Auth / Supabase Database
```

## 已准备好的接入点

- `src/config/env.ts`
  统一管理应用名、API 基础地址、运行模式

- `src/lib/api.ts`
  统一管理前端调用自己的 API

- `server/healthApi.js`
  健康检查入口，后续部署到 CloudBase 后可直接用于联调

- `server/apiManifest.js`
  当前中转接口清单，方便后续逐个替换

- `cloudbase/functions/http-api/`
  CloudBase 云函数骨架目录

## 当前仍然直接依赖 Supabase 的文件

这些文件后续需要逐步改成走自己的 `/api`：

- `src/lib/supabase.ts`
- `src/auth/AuthContext.tsx`
- `src/services/customers.ts`
- `src/services/invoices.ts`
- `src/services/priceTables.ts`
- `src/services/billingEntries.ts`
- `src/services/businessDatabase.ts`
- `server/loginApi.js`

说明：

- `src/services/loginAccounts.ts` 已先改成走统一 API 包装
- 登录本身仍然会在中转层里继续调用 Supabase Auth，这是阶段性保留

## 第一阶段优先改造接口

最推荐的顺序如下：

1. `GET /api/customers`
   先解决客户列表、搜索、分页，因为订单页和数据库页都会用到

2. `POST /api/customers`
   先把新增客户收口，避免前端继续直接写 Supabase

3. `PATCH /api/customers/:id`
   客户编辑和订单页同步客户资料都会依赖它

4. `DELETE /api/customers/:id`
   数据库页删除客户会用到

5. `GET /api/default-prices`
   价格库是订单页自动带价的核心依赖

6. `GET /api/customer-prices`
   客户专属价格是下单体验的关键差异点

7. `GET /api/invoices`
   历史记录页需要分页列表

8. `GET /api/invoices/:id`
   历史记录详情页需要单条查询

9. `POST /api/invoices`
   保存订单历史

10. `GET /api/billing-entries`
    账单页列表和汇总

11. `POST /api/billing-entries`
    手动记账、回款记录

## CloudBase 需要你手动创建的资源

最小可用资源如下：

1. 一个 CloudBase 环境
   用来承载静态托管和云函数

2. 一个静态网站托管站点
   用来部署 Vite 打包后的前端页面

3. 一个 HTTP 访问服务或云函数访问入口
   用来承接 `/api/*` 路由

4. 一个自定义域名
   最理想是前端主域名和 API 域名都走国内可访问域名

5. 云函数环境变量
   至少包括 `SUPABASE_URL`、`SUPABASE_PUBLISHABLE_KEY`、`SUPABASE_SERVICE_ROLE_KEY`

## 下一阶段建议

下一阶段不要同时改所有模块，建议先只做“客户”和“价格表”。

原因很简单：

- 这两块最常用
- 影响页面多
- 改完后，前端脱离直连 Supabase 的感知会最明显
- 技术风险比一次动订单、账单、登录更低
