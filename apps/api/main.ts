import { Application, Router } from "oak";
import { oakCors } from "cors";
import { greet } from "shared/mod.ts";

const PORT = Number(Deno.env.get("PORT")) || 8000;

const router = new Router();
router
  .get("/api/health", (ctx) => {
    ctx.response.type = "json";
    ctx.response.body = { ok: true, time: new Date().toISOString() };
  })
  .get("/api/hello", (ctx) => {
    ctx.response.type = "json";
    ctx.response.body = { message: greet("Deno + Oak") };
  })
  .post("/api/echo", async (ctx) => {
    const body = ctx.request.hasBody ? await ctx.request.body.json() : {};
    ctx.response.type = "json";
    ctx.response.body = { youSent: body };
  });

const app = new Application();
app.use(oakCors({ origin: /^http:\/\/localhost:5173$/ }));
app.use(router.routes());
app.use(router.allowedMethods());

console.log(`🟢 API listening on http://localhost:${PORT}`);
await app.listen({ port: PORT });