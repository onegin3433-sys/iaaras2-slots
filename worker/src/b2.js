const encoder = new TextEncoder();
const EMPTY_SHA256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
const REGION = "eu-central-003";

function hex(bytes) {
  return Array.from(new Uint8Array(bytes), value => value.toString(16).padStart(2, "0")).join("");
}
async function sha256(value) {
  return hex(await crypto.subtle.digest("SHA-256", value));
}
async function hmac(key, value) {
  const imported = await crypto.subtle.importKey("raw", key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", imported, value));
}
function encode(value) {
  return encodeURIComponent(value).replace(/[!'()*]/g, char => "%" + char.charCodeAt(0).toString(16).toUpperCase());
}
function canonicalQuery(params) {
  return [...params.entries()]
    .map(([key, value]) => [encode(key), encode(value)])
    .sort(([ak, av], [bk, bv]) => ak.localeCompare(bk) || av.localeCompare(bv))
    .map(([key, value]) => key + "=" + value)
    .join("&");
}
function canonicalPath(path) {
  return path.split("/").map((part, index) => index === 0 ? "" : encode(decodeURIComponent(part))).join("/");
}
function amzDate(date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}
function requireConfig(env) {
  if (!env.B2_KEY_ID || !env.B2_APPLICATION_KEY || !env.B2_BUCKET || !env.B2_ENDPOINT) {
    throw new Error("Backblaze B2 is not fully configured");
  }
}
function errorFromBody(status, body) {
  const code = body.match(/<Code>([^<]+)<\/Code>/)?.[1] || "UnknownError";
  const message = body.match(/<Message>([^<]+)<\/Message>/)?.[1] || "No details returned";
  return new Error("B2 HTTP " + status + " — " + code + ": " + message);
}

async function signedRequest(env, method, objectKey = "", bodyBytes = new Uint8Array(), contentType = "") {
  requireConfig(env);
  if (!objectKey || !objectKey.startsWith("iaaras2/") || objectKey.includes("..")) {
    if (method !== "GET" || objectKey !== "") throw new Error("Invalid B2 object key");
  }
  const endpoint = new URL(env.B2_ENDPOINT);
  const path = "/" + env.B2_BUCKET + (objectKey ? "/" + objectKey.split("/").map(encode).join("/") : "");
  const url = new URL(endpoint.origin + path);
  const date = new Date();
  const dateStamp = date.toISOString().slice(0, 10).replace(/-/g, "");
  const timestamp = amzDate(date);
  const payloadHash = method === "GET" || method === "HEAD" ? EMPTY_SHA256 : await sha256(bodyBytes);
  const headers = [
    ...(contentType ? ["content-type:" + contentType] : []),
    "host:" + url.host,
    "x-amz-content-sha256:" + payloadHash,
    "x-amz-date:" + timestamp
  ].sort((a, b) => a.slice(0, a.indexOf(":")).localeCompare(b.slice(0, b.indexOf(":"))));
  const canonicalHeaders = headers.join("\n") + "\n";
  const signedHeaders = headers.map(line => line.slice(0, line.indexOf(":"))).join(";");
  const canonicalRequest = [
    method,
    canonicalPath(url.pathname),
    canonicalQuery(url.searchParams),
    canonicalHeaders,
    signedHeaders,
    payloadHash
  ].join("\n");
  const scope = dateStamp + "/" + REGION + "/s3/aws4_request";
  const stringToSign = [
    "AWS4-HMAC-SHA256",
    timestamp,
    scope,
    await sha256(encoder.encode(canonicalRequest))
  ].join("\n");
  const kDate = await hmac(encoder.encode("AWS4" + env.B2_APPLICATION_KEY), encoder.encode(dateStamp));
  const kRegion = await hmac(kDate, encoder.encode(REGION));
  const kService = await hmac(kRegion, encoder.encode("s3"));
  const kSigning = await hmac(kService, encoder.encode("aws4_request"));
  const signature = hex(await hmac(kSigning, encoder.encode(stringToSign)));
  const authorization = "AWS4-HMAC-SHA256 Credential=" + env.B2_KEY_ID + "/" + scope +
    ", SignedHeaders=" + signedHeaders + ", Signature=" + signature;
  const headersOut = {
    "x-amz-content-sha256": payloadHash,
    "x-amz-date": timestamp,
    "Authorization": authorization
  };
  if (contentType) headersOut["Content-Type"] = contentType;
  const response = await fetch(url.toString(), {
    method,
    headers: headersOut,
    ...(method === "GET" || method === "HEAD" ? {} : { body: bodyBytes })
  });
  if (!response.ok) throw errorFromBody(response.status, await response.text());
  return response;
}

export async function b2ListPrefix(env, prefix = "iaaras2/") {
  requireConfig(env);
  if (!prefix.startsWith("iaaras2/")) throw new Error("Invalid B2 prefix");
  const endpoint = new URL(env.B2_ENDPOINT);
  const query = new URLSearchParams({ "list-type": "2", prefix });
  const path = "/" + env.B2_BUCKET;
  const url = new URL(endpoint.origin + path + "?" + canonicalQuery(query));
  const date = new Date();
  const dateStamp = date.toISOString().slice(0, 10).replace(/-/g, "");
  const timestamp = amzDate(date);
  const payloadHash = EMPTY_SHA256;
  const canonicalHeaders = [
    "host:" + url.host,
    "x-amz-content-sha256:" + payloadHash,
    "x-amz-date:" + timestamp
  ].join("\n") + "\n";
  const signedHeaders = "host;x-amz-content-sha256;x-amz-date";
  const canonicalRequest = ["GET", canonicalPath(url.pathname), canonicalQuery(url.searchParams), canonicalHeaders, signedHeaders, payloadHash].join("\n");
  const scope = dateStamp + "/" + REGION + "/s3/aws4_request";
  const stringToSign = ["AWS4-HMAC-SHA256", timestamp, scope, await sha256(encoder.encode(canonicalRequest))].join("\n");
  const kDate = await hmac(encoder.encode("AWS4" + env.B2_APPLICATION_KEY), encoder.encode(dateStamp));
  const kRegion = await hmac(kDate, encoder.encode(REGION));
  const kService = await hmac(kRegion, encoder.encode("s3"));
  const kSigning = await hmac(kService, encoder.encode("aws4_request"));
  const signature = hex(await hmac(kSigning, encoder.encode(stringToSign)));
  const authorization = "AWS4-HMAC-SHA256 Credential=" + env.B2_KEY_ID + "/" + scope + ", SignedHeaders=" + signedHeaders + ", Signature=" + signature;
  const response = await fetch(url.toString(), { method: "GET", headers: { "x-amz-content-sha256": payloadHash, "x-amz-date": timestamp, "Authorization": authorization } });
  const body = await response.text();
  if (!response.ok) throw errorFromBody(response.status, body);
  return { ok: true, objectCount: (body.match(/<Key>/g) || []).length };
}

export async function b2PutObject(env, objectKey, bytes, contentType) {
  if (!(bytes instanceof Uint8Array)) bytes = new Uint8Array(bytes);
  await signedRequest(env, "PUT", objectKey, bytes, contentType);
  return { ok: true, key: objectKey, size: bytes.byteLength };
}

export async function b2GetObject(env, objectKey) {
  return signedRequest(env, "GET", objectKey);
}
