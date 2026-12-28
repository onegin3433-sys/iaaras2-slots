import { b2ListPrefix } from "./src/b2.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/health") {
      return Response.json({ ok: true, service: "iaaras2-games-test" });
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
      return Response.json({ ok: false, error: "Backblaze connection failed" }, { status: 502 });
    }
  }
};
