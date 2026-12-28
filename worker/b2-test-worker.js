import { b2ListPrefix, b2PutObject, b2GetObject } from "./src/b2.js";

const page = `<!doctype html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>IAARAS2 Games — B2</title>
<style>
body{font:16px system-ui,sans-serif;max-width:560px;margin:28px auto;padding:0 16px;background:#101318;color:#f3f4f6}
input,button{box-sizing:border-box;width:100%;padding:13px;margin:8px 0;border-radius:9px;border:1px solid #596273;font:inherit}
input{background:#1b222c;color:white}button{background:#d7e3ff;color:#101318;font-weight:700}
pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#1b222c;padding:12px;border-radius:9px}
small{color:#aab3c2}
</style></head><body>
<h2>IAARAS2 — загрузка фото колеса</h2>
<p>Выбери ровно 9 изображений в нужном порядке. Первое станет сектором 1, последнее — сектором 9.</p>
<input id="token" type="password" autocomplete="off" placeholder="B2_TEST_TOKEN">
<input id="files" type="file" accept="image/jpeg,image/png,image/webp" multiple>
<small>Поддерживаются JPG, PNG и WebP. До 8 МБ на изображение.</small>
<button id="upload">Загрузить 9 фото в приватный B2</button>
<pre id="out">Ожидаю загрузку…</pre>
<script>
document.getElementById("upload").addEventListener("click",async()=>{
 const token=document.getElementById("token").value;
 const files=[...document.getElementById("files").files];
 const out=document.getElementById("out");
 if(!token){out.textContent="Введи B2_TEST_TOKEN.";return}
 if(files.length!==9){out.textContent="Нужно выбрать ровно 9 изображений. Сейчас выбрано: "+files.length;return}
 if(files.some(f=>f.size>8*1024*1024)){out.textContent="Каждый файл должен быть не больше 8 МБ.";return}
 const form=new FormData();files.forEach(f=>form.append("files",f,f.name));
 out.textContent="Загружаю…";
 try{
  const r=await fetch("/upload",{method:"POST",headers:{Authorization:"Bearer "+token},body:form});
  const body=await r.text();out.textContent="HTTP "+r.status+"\\n"+body;
  if(r.ok){document.getElementById("token").value="";document.getElementById("files").value=""}
 }catch(e){out.textContent="Ошибка: "+e.message}
});
</script></body></html>`;

function unauthorized() { return new Response("Unauthorized", { status: 401 }); }
function safeKey(path) {
  const name = path.slice("/media/".length);
  if (!/^wheel\\/(0[1-9])\\.(webp|png|jpe?g)$/i.test(name)) return null;
  return "iaaras2/" + name;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return Response.json({ ok: true, service: "iaaras2-games-test" });
    }
    if (request.method === "GET" && ["/check", "/upload"].includes(url.pathname)) {
      return new Response(page, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    if (url.pathname === "/upload" && request.method === "POST") {
      const token = request.headers.get("authorization") || "";
      if (!env.B2_TEST_TOKEN || token !== "Bearer " + env.B2_TEST_TOKEN) return unauthorized();
      try {
        const form = await request.formData();
        const files = form.getAll("files");
        if (files.length !== 9) return Response.json({ ok: false, error: "Select exactly 9 images" }, { status: 400 });
        const uploaded = [];
        for (let i = 0; i < files.length; i++) {
          const file = files[i];
          if (!(file instanceof File) || !["image/webp", "image/png", "image/jpeg"].includes(file.type) || file.size < 1 || file.size > 8 * 1024 * 1024) {
            return Response.json({ ok: false, error: "Invalid image at position " + (i + 1) }, { status: 400 });
          }
          const ext = file.type === "image/webp" ? "webp" : file.type === "image/png" ? "png" : "jpg";
          const key = "iaaras2/wheel/" + String(i + 1).padStart(2, "0") + "." + ext;
          uploaded.push(await b2PutObject(env, key, new Uint8Array(await file.arrayBuffer()), file.type));
        }
        const listing = await b2ListPrefix(env, "iaaras2/wheel/");
        return Response.json({ ok: true, uploaded, objectCount: listing.objectCount });
      } catch (error) {
        console.error("B2 upload failed:", error?.message || "unknown error");
        return Response.json({ ok: false, error: "B2 upload failed", diagnostic: error?.message || "Unknown error" }, { status: 502 });
      }
    }
    if (request.method === "GET" && url.pathname.startsWith("/media/")) {
      const key = safeKey(url.pathname);
      if (!key) return new Response("Not found", { status: 404 });
      try {
        const object = await b2GetObject(env, key);
        const headers = new Headers({
          "Cache-Control": "public, max-age=3600",
          "X-Content-Type-Options": "nosniff"
        });
        const type = object.headers.get("content-type");
        if (type) headers.set("Content-Type", type);
        const length = object.headers.get("content-length");
        if (length) headers.set("Content-Length", length);
        return new Response(object.body, { headers });
      } catch (error) {
        if (String(error?.message || "").includes("NoSuchKey")) return new Response("Not found", { status: 404 });
        console.error("B2 media read failed:", error?.message || "unknown error");
        return new Response("Media unavailable", { status: 502 });
      }
    }
    if (request.method === "GET" && url.pathname === "/b2-check") {
      const token = request.headers.get("authorization") || "";
      if (!env.B2_TEST_TOKEN || token !== "Bearer " + env.B2_TEST_TOKEN) return unauthorized();
      try {
        const result = await b2ListPrefix(env, "iaaras2/");
        return Response.json({ ok: true, service: "iaaras2-games-test", bucket: env.B2_BUCKET, prefix: "iaaras2/", objectCount: result.objectCount });
      } catch (error) {
        console.error("B2 connectivity check failed:", error?.message || "unknown error");
        return Response.json({ ok: false, error: "Backblaze connection failed", diagnostic: error?.message || "Unknown error" }, { status: 502 });
      }
    }
    return new Response("Not found", { status: 404 });
  }
};
