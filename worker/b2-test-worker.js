import { b2ListPrefix } from "./src/b2.js";

const checkPage = `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>IAARAS2 Games — B2 check</title>
  <style>
    body{font:16px system-ui,sans-serif;max-width:520px;margin:40px auto;padding:0 18px;background:#101318;color:#f3f4f6}
    input,button{box-sizing:border-box;width:100%;padding:13px;margin:8px 0;border-radius:9px;border:1px solid #596273;font:inherit}
    input{background:#1b222c;color:white}button{background:#d7e3ff;color:#101318;font-weight:700}
    pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#1b222c;padding:12px;border-radius:9px}
  </style>
</head>
<body>
  <h2>Проверка Backblaze B2</h2>
  <p>Вставь B2_TEST_TOKEN. Он отправится только этому Worker и не сохраняется в браузере.</p>
  <form id="f"><input id="t" type="password" autocomplete="off" placeholder="B2_TEST_TOKEN" required><button>Проверить соединение</button></form>
  <pre id="out">Ожидаю проверку…</pre>
  <script>
    document.getElementById("f").addEventListener("submit",async e=>{
      e.preventDefault();
      const token=document.getElementById("t").value;
      const out=document.getElementById("out");
      out.textContent="Проверяю…";
      try{
        const r=await fetch("/b2-check",{headers:{Authorization:"Bearer "+token}});
        const body=await r.text();
        out.textContent="HTTP "+r.status+"\\n"+body;
      }catch(err){out.textContent="Ошибка запроса: "+err.message;}
      document.getElementById("t").value="";
    });
  </script>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return Response.json({ ok: true, service: "iaaras2-games-test" });
    }
    if (request.method === "GET" && url.pathname === "/check") {
      return new Response(checkPage, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    if (request.method !== "GET" || url.pathname !== "/b2-check") {
      return new Response("Not found", { status: 404 });
    }
    const token = request.headers.get("authorization") || "";
    if (!env.B2_TEST_TOKEN || token !== "Bearer " + env.B2_TEST_TOKEN) {
      return new Response("Unauthorized", { status: 401 });
    }
    try {
      const result = await b2ListPrefix(env, "iaaras2/");
      return Response.json({
        ok: true,
        service: "iaaras2-games-test",
        bucket: env.B2_BUCKET,
        prefix: "iaaras2/",
        objectCount: result.objectCount
      });
    } catch (error) {
      console.error("B2 connectivity check failed:", error?.message || "unknown error");
      return Response.json({ ok: false, error: "Backblaze connection failed", diagnostic: error?.message || "Unknown error" }, { status: 502 });
    }
  }
};
