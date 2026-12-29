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
<p>Выбери один ZIP-архив с девятью фотографиями. Архив уже должен содержать файлы 01.webp–09.webp в нужном порядке.</p>
<input id="token" type="password" autocomplete="off" placeholder="B2_TEST_TOKEN">
<input id="archive" type="file" accept=".zip,application/zip">
<small>Один архив ZIP, до 8 МБ суммарно. Фото внутри — JPG, PNG или WebP.</small>
<button id="upload">Загрузить 9 фото в приватный B2</button>
<pre id="out">Ожидаю загрузку…</pre>
<hr><h2>Точечная замена фото №6</h2>
<p>Здесь можно заменить только фотографию №6. Остальные восемь файлов не затрагиваются.</p>
<input id="single-photo" type="file" accept="image/*">
<button id="upload-six">Заменить только фото №6</button>
<pre id="single-out">Ожидаю фото №6…</pre>
<hr><h2>Точечная замена фото №3</h2>
<p>Здесь можно заменить только фотографию №3. Остальные восемь файлов не затрагиваются.</p>
<input id="single-photo-three" type="file" accept="image/*">
<button id="upload-three">Заменить только фото №3</button>
<pre id="single-out-three">Ожидаю фото №3…</pre>
<script>
document.getElementById("upload-six").addEventListener("click",async()=>{
 const token=document.getElementById("token").value;
 const file=document.getElementById("single-photo").files[0];
 const out=document.getElementById("single-out");
 if(!token){out.textContent="Сначала введи B2_TEST_TOKEN выше.";return}
 if(!file||!file.type.startsWith("image/")){out.textContent="Выбери файл изображения.";return}
 try{
  out.textContent="Подготавливаю WebP…";
  const bitmap=await createImageBitmap(file);
  const scale=Math.min(1,2400/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement("canvas");
  canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);
  canvas.getContext("2d").drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/webp",0.88));
  if(!blob){out.textContent="Не удалось преобразовать фото в WebP.";return}
  if(blob.size>8*1024*1024){out.textContent="Фото после обработки превышает 8 МБ.";return}
  const form=new FormData();form.append("photo",blob,"06.webp");
  out.textContent="Загружаю только фото №6…";
  const r=await fetch("/upload-photo-6",{method:"POST",headers:{Authorization:"Bearer "+token},body:form});
  const body=await r.text();out.textContent="HTTP "+r.status+"\\n"+body;
  if(r.ok){document.getElementById("single-photo").value="";}
 }catch(e){out.textContent="Ошибка: "+e.message}
});

document.getElementById("upload-three").addEventListener("click",async()=>{
 const token=document.getElementById("token").value;
 const file=document.getElementById("single-photo-three").files[0];
 const out=document.getElementById("single-out-three");
 if(!token){out.textContent="Сначала введи B2_TEST_TOKEN выше.";return}
 if(!file||!file.type.startsWith("image/")){out.textContent="Выбери файл изображения.";return}
 try{
  out.textContent="Подготавливаю WebP…";
  const bitmap=await createImageBitmap(file);
  const scale=Math.min(1,2400/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement("canvas");
  canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);
  canvas.getContext("2d").drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/webp",0.88));
  if(!blob){out.textContent="Не удалось преобразовать фото в WebP.";return}
  if(blob.size>8*1024*1024){out.textContent="Фото после обработки превышает 8 МБ.";return}
  const form=new FormData();form.append("photo",blob,"03.webp");
  out.textContent="Загружаю только фото №3…";
  const r=await fetch("/upload-photo-3",{method:"POST",headers:{Authorization:"Bearer "+token},body:form});
  const body=await r.text();out.textContent="HTTP "+r.status+"\\n"+body;
  if(r.ok){document.getElementById("single-photo-three").value="";}
 }catch(e){out.textContent="Ошибка: "+e.message}
});

document.getElementById("upload").addEventListener("click",async()=>{
 const token=document.getElementById("token").value;
 const archive=document.getElementById("archive").files[0];
 const out=document.getElementById("out");
 if(!token){out.textContent="Введи B2_TEST_TOKEN.";return}
 if(!archive||!archive.name.toLowerCase().endsWith(".zip")){out.textContent="Выбери ZIP-архив с девятью фото.";return}
 if(archive.size>8*1024*1024){out.textContent="Архив должен быть не больше 8 МБ.";return}
 const form=new FormData();form.append("archive",archive,archive.name);
 out.textContent="Загружаю архив и проверяю 9 фотографий…";
 try{
  const r=await fetch("/upload",{method:"POST",headers:{Authorization:"Bearer "+token},body:form});
  const body=await r.text();out.textContent="HTTP "+r.status+"\\n"+body;
  if(r.ok){document.getElementById("token").value="";document.getElementById("archive").value=""}
 }catch(e){out.textContent="Ошибка: "+e.message}
});
</script></body></html>`;
function unzipStoredImages(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const files = new Map();
  let offset = 0;
  let entriesSeen = 0;
  while (offset + 30 <= bytes.length && view.getUint32(offset, true) === 0x04034b50) {
    const flags = view.getUint16(offset + 6, true);
    const method = view.getUint16(offset + 8, true);
    const compressedSize = view.getUint32(offset + 18, true);
    const nameLength = view.getUint16(offset + 26, true);
    const extraLength = view.getUint16(offset + 28, true);
    if ((flags & 0x08) !== 0) throw new Error("ZIP data descriptors are not supported");
    if (method !== 0) throw new Error("ZIP must use Store/no compression");
    const nameStart = offset + 30;
    const dataStart = nameStart + nameLength + extraLength;
    const dataEnd = dataStart + compressedSize;
    if (dataEnd > bytes.length) throw new Error("Truncated ZIP entry");
    const rawName = new TextDecoder().decode(bytes.subarray(nameStart, nameStart + nameLength));
    const name = rawName.split("/").pop();
    entriesSeen++;
    const match = /^(0[1-9])\.(webp|png|jpe?g)$/i.exec(name);
    if (match) {
      const normalized = match[1] + "." + match[2].toLowerCase();
      if (files.has(normalized)) throw new Error("Duplicate ZIP entry: " + normalized);
      files.set(normalized, bytes.slice(dataStart, dataEnd));
    }
    offset = dataEnd;
  }
  if (files.size !== 9) throw new Error("ZIP parsed " + entriesSeen + " entries; found " + files.size + " matching 01–09 images. Check archive contents.");
  const ordered = [];
  for (let i = 1; i <= 9; i++) {
    const prefix = String(i).padStart(2, "0") + ".";
    const name = [...files.keys()].find(key => key.startsWith(prefix));
    if (!name) throw new Error("Missing image " + prefix);
    const ext = name.split(".").pop();
    const type = ext === "webp" ? "image/webp" : ext === "png" ? "image/png" : "image/jpeg";
    const data = files.get(name);
    if (data.length < 1 || data.length > 8 * 1024 * 1024) throw new Error("Invalid image size: " + name);
    ordered.push({ name, data, type });
  }
  return ordered;
}

function unauthorized() { return new Response("Unauthorized", { status: 401 }); }
function safeKey(path) {
  const name = path.slice("/media/".length);
  if (!/^wheel\/(0[1-9])\.(webp|png|jpe?g)$/i.test(name)) return null;
  return "iaaras2/" + name;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return Response.json({ ok: true, service: "iaaras2-games-test" });
    }
    if (request.method === "GET" && ["/check", "/upload", "/upload-photo-6", "/upload-photo-3"].includes(url.pathname)) {
      return new Response(page, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    }
    if (url.pathname === "/upload-photo-3" && request.method === "POST") {
      const token = request.headers.get("authorization") || "";
      if (!env.B2_TEST_TOKEN || token !== "Bearer " + env.B2_TEST_TOKEN) return unauthorized();
      try {
        const form = await request.formData();
        const photo = form.get("photo");
        if (!(photo instanceof File) || photo.type !== "image/webp" || photo.size < 1 || photo.size > 8 * 1024 * 1024) {
          return Response.json({ ok: false, error: "Upload one WebP image (max 8 MB)" }, { status: 400 });
        }
        const result = await b2PutObject(env, "iaaras2/wheel/03.webp", new Uint8Array(await photo.arrayBuffer()), "image/webp");
        return Response.json({ ok: true, replaced: "wheel/03.webp", size: result.size, message: "Only photo 3 was replaced." });
      } catch (error) {
        console.error("B2 photo 3 upload failed:", error?.message || "unknown error");
        return Response.json({ ok: false, error: "Photo 3 upload failed", diagnostic: error?.message || "Unknown error" }, { status: 502 });
      }
    }
    if (url.pathname === "/upload-photo-6" && request.method === "POST") {
      const token = request.headers.get("authorization") || "";
      if (!env.B2_TEST_TOKEN || token !== "Bearer " + env.B2_TEST_TOKEN) return unauthorized();
      try {
        const form = await request.formData();
        const photo = form.get("photo");
        if (!(photo instanceof File) || photo.type !== "image/webp" || photo.size < 1 || photo.size > 8 * 1024 * 1024) {
          return Response.json({ ok: false, error: "Upload one WebP image (max 8 MB)" }, { status: 400 });
        }
        const result = await b2PutObject(env, "iaaras2/wheel/06.webp", new Uint8Array(await photo.arrayBuffer()), "image/webp");
        return Response.json({ ok: true, replaced: "wheel/06.webp", size: result.size, message: "Only photo 6 was replaced." });
      } catch (error) {
        console.error("B2 photo 6 upload failed:", error?.message || "unknown error");
        return Response.json({ ok: false, error: "Photo 6 upload failed", diagnostic: error?.message || "Unknown error" }, { status: 502 });
      }
    }
    if (url.pathname === "/upload" && request.method === "POST") {
      const token = request.headers.get("authorization") || "";
      if (!env.B2_TEST_TOKEN || token !== "Bearer " + env.B2_TEST_TOKEN) return unauthorized();
      try {
        const form = await request.formData();
        const archive = form.get("archive");
        if (!(archive instanceof File) || archive.size < 1 || archive.size > 8 * 1024 * 1024 || !archive.name.toLowerCase().endsWith(".zip")) {
          return Response.json({ ok: false, error: "Upload one ZIP archive (max 8 MB)" }, { status: 400 });
        }
        const images = unzipStoredImages(new Uint8Array(await archive.arrayBuffer()));
        const uploaded = [];
        for (let i = 0; i < images.length; i++) {
          const file = images[i];
          const ext = file.type === "image/webp" ? "webp" : file.type === "image/png" ? "png" : "jpg";
          const key = "iaaras2/wheel/" + String(i + 1).padStart(2, "0") + "." + ext;
          uploaded.push(await b2PutObject(env, key, file.data, file.type));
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
      const match = /^\/media\/wheel\/(0[1-9])\.webp$/.exec(url.pathname);
      const token = url.searchParams.get("token") || "";
      const parts = token.split(".");
      if (!match || parts.length !== 3 || !env.BOT_TOKEN) return new Response("Forbidden", { status: 403 });
      const userId = parts[0], expires = Number(parts[1]), signature = parts[2];
      const now = Math.floor(Date.now()/1000);
      if (!/^\d+$/.test(userId) || !Number.isInteger(expires) || expires < now || expires > now + 120) return new Response("Forbidden", { status: 403 });
      const payload = userId + ":" + Number(match[1]) + ":" + expires;
      const cryptoKey = await crypto.subtle.importKey("raw", new TextEncoder().encode(env.BOT_TOKEN), {name:"HMAC",hash:"SHA-256"}, false, ["sign"]);
      const expected = Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", cryptoKey, new TextEncoder().encode(payload))),x=>x.toString(16).padStart(2,"0")).join("");
      if (expected !== signature) return new Response("Forbidden", { status: 403 });
      try {
        const object = await b2GetObject(env, key);
        const headers = new Headers({
          "Cache-Control": "private, no-store",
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
