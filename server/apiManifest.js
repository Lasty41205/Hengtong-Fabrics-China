import { sendJson } from "./httpUtils.js";

const routes = [
  {
    method: "GET",
    path: "/api/health",
    status: "ready",
    purpose: "健康检查"
  },
  {
    method: "GET",
    path: "/api/_manifest",
    status: "ready",
    purpose: "查看当前中转接口骨架"
  },
  {
    method: "GET",
    path: "/api/login-accounts",
    status: "ready",
    purpose: "读取可登录店员列表"
  },
  {
    method: "POST",
    path: "/api/staff-login",
    status: "ready",
    purpose: "店员密码登录"
  },
  {
    method: "GET",
    path: "/api/customers",
    status: "planned",
    purpose: "客户列表与分页"
  },
  {
    method: "GET",
    path: "/api/invoices",
    status: "planned",
    purpose: "历史订单列表"
  },
  {
    method: "GET",
    path: "/api/billing-entries",
    status: "planned",
    purpose: "账单记录"
  }
];

export async function handleApiManifestRequest(_request, response) {
  sendJson(response, 200, {
    project: "htby-mainland-gateway",
    stage: "phase-1",
    architecture: "frontend -> /api -> cloudbase function -> supabase",
    routes
  });
}
