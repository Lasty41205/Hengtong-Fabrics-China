"use strict";

exports.main = async (event = {}) => {
  return {
    code: 200,
    headers: {
      "content-type": "application/json; charset=utf-8"
    },
    body: JSON.stringify({
      ok: true,
      stage: "phase-1",
      service: "htby-mainland-http-api",
      message: "CloudBase HTTP API 骨架已创建，后续把 /api/* 逐步迁到这里。",
      path: event.path || "",
      method: event.httpMethod || ""
    })
  };
};
