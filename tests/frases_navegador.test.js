/* tests/frases_navegador.test.js — la revisió de les frases (?frases=1, js/frases.js; el David, 25/12/2026), en un
   Chromium de debò: un alumne no en carrega res; sota cada frase hi ha la seva casella, amb les fórmules en LaTeX;
   el canvi es desa sol i «Copiar les frases» el posa al porta-retalls; el mode continua en passar del full a l'exercici;
   i, dins de la capa de la Maryam, la llista i el botó són els d'ella.

   Si falta playwright, se salta amb un avís. */
"use strict";
const fs = require("fs");
const http = require("http");
const path = require("path");

let chromium;
try {
  chromium = require("playwright").chromium;
} catch (e) {
  console.log("\n\x1b[33m⊘ Proves de la revisió de les frases saltades: falta playwright.\x1b[0m\n");
  process.exit(0);
}
const { assert, seccio, prova, resum } = require("./arnes.js");
const ARREL = path.join(__dirname, "..");
const TIPUS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2" };

const servidor = http.createServer((req, res) => {
  const f = path.join(ARREL, decodeURIComponent(req.url.split("?")[0]));
  if (!f.startsWith(ARREL) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": TIPUS[path.extname(f)] || "application/octet-stream" }).end(fs.readFileSync(f));
});
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const MARYAM = (src) => `<!doctype html><meta charset="utf-8"><iframe src="${src}" style="width:380px;height:700px"></iframe>
<script>window.rebut=[];onmessage=(e)=>{if(!e.data||e.data.tipus!=="frases")return;rebut.push(e.data);
if(e.data.nou)e.source.postMessage({tipus:"frases-ok",canvis:{}},e.origin)}</script>`;

(async () => {
  await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
  const BASE = `http://127.0.0.1:${servidor.address().port}/`;
  const browser = await chromium.launch({ args: ["--disable-features=LocalNetworkAccessChecks"] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 760 } });
  await ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: BASE.slice(0, -1) });
  await ctx.route("**://fonts.googleapis.com/**", (r) => r.abort());
  const errors = [];
  const demanats = [];
  ctx.on("request", (r) => demanats.push(r.url()));
  const obre = async (url) => {
    const pg = await ctx.newPage();
    pg.on("pageerror", (e) => errors.push(String(e)));
    await pg.goto(url, { waitUntil: "load" });
    await espera(900);
    return pg;
  };
  const casella = (pg, frase) => pg.locator(`.frases-casella[data-frases="${frase}"] textarea`).first();
  const FULL = "full.html?full=5&bloc=primer_grau&guia=ABCD2345";

  seccio("La revisió de les frases (?frases=1)");
  let pg = await obre(BASE + FULL);
  const alumne = [demanats.filter((u) => /frases/.test(u)).length, await pg.locator("[data-frases]").count()];
  prova("un alumne no en carrega res", () => assert.deepStrictEqual(alumne, [0, 0]));
  await pg.close();

  pg = await obre(BASE + FULL + "&frases=1");
  const frases = await pg.$$eval(".frases-casella", (cs) => cs.map((c) => [c.dataset.frases, c.firstChild.value]));
  prova("del full a l'exercici, el mode continua: cada frase amb la seva casella, i les fórmules en LaTeX", () => {
    assert.match(pg.url(), /practica\.html\?full=5/);
    assert.ok(frases.length >= 4 && frases.every(([o, v]) => o === v) && frases.some(([o]) => /\$[^$]+\$/.test(o)), JSON.stringify(frases));
  });
  await casella(pg, "Demana una pista").fill("Vull una pista");
  await pg.click(".frases-barra button");
  await espera(150);
  const json = JSON.parse(await pg.evaluate(() => navigator.clipboard.readText()));
  prova("el JSON, només amb la canviada", () => {
    assert.deepStrictEqual(json.canviades.map(({ web, original, nova }) => [web, original, nova]), [["repas", "Demana una pista", "Vull una pista"]]);
  });
  await pg.reload();
  await espera(900);
  const desada = await casella(pg, "Demana una pista").inputValue();
  prova("es desa sol", () => assert.strictEqual(desada, "Vull una pista"));
  await pg.close();

  await ctx.route("https://guia.step-quiz.net/**", (r) =>
    r.fulfill({ contentType: "text/html", body: MARYAM(BASE + "preguntes.html?f=5&ids=76a,77b&guia=ABCD2345&frases=1") }));
  pg = await obre("https://guia.step-quiz.net/?frases=1");
  await espera(900);
  const f = pg.frames()[1];
  const [boto, n] = [await f.isVisible(".frases-barra"), await f.locator(".frases-casella").count()];
  await casella(f, "Resol aquestes equacions.").fill("Resol-les.");
  await espera(150);
  const rebut = await pg.evaluate(() => Object.values(window.rebut.at(-1).canvis).map((x) => x.nova));
  prova("a la capa de la Maryam, la llista i el botó són els d'ella", () => {
    assert.ok(n > 0 && !boto);
    assert.deepStrictEqual(rebut, ["Resol-les."]);
  });
  prova("cap error a les pàgines", () => assert.deepStrictEqual(errors, []));

  await browser.close();
  servidor.close();
  process.exit(resum() ? 0 : 1);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
