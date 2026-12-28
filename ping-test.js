$done({
  response: {
    status: 200,
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ ok: true, msg: "shadowrocket webview works", url: typeof $request !== "undefined" ? $request.url : "" })
  },
  status: 200,
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ ok: true, msg: "shadowrocket webview works", url: typeof $request !== "undefined" ? $request.url : "" })
});
