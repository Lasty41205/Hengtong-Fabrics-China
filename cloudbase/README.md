# CloudBase 接入骨架

当前目录是给中国大陆中转版准备的 CloudBase 落点，不会影响原项目。

## 建议部署结构

```text
CloudBase Hosting      托管 Vite 构建后的前端
Cloud Functions        承接 /api/*
Supabase               作为阶段性保留的数据源
```

## 第一阶段建议

1. 先把前端部署到 CloudBase Hosting
2. 先只把登录接口和健康检查接口挂到 Cloud Functions
3. 客户、价格表、订单、账单接口按模块逐步迁移

## 当前骨架目录

```text
cloudbase/
  README.md
  functions/
    http-api/
      index.js
      package.json
      README.md
```
