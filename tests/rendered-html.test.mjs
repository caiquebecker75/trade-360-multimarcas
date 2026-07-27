import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("https://trade-360.example/", {
      headers: { accept: "text/html", host: "trade-360.example" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the Lab2Win landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Lab2Win — Plataforma Multimarcas de Trade Marketing/);
  assert.match(html, /Agenda estratégica/);
  assert.match(html, /09:00/);
  assert.match(html, /Abertura da empresa Lab2Win/);
  assert.match(html, /Financeiro e modelo de negócio/);
  assert.match(html, /22 módulos/);
  assert.match(html, /Quatro semanas para reduzir incerteza/);
  assert.match(html, /Escalar não é só suportar mais usuários/);
  assert.match(html, /og-lab2win\.png/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/);
});
