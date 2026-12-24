/* tests/pagines.test.js — el que han de tenir totes les pàgines, i com es comporten en un navegador de debò:
   · un sol nom, «Repàs de Matemàtiques» (n'hi havia tres), descripció i icona de pestanya a totes, i 404.html;
   · el test inicial continua on era si la pàgina es recarrega;
   · un full verge diu «Comença el full», i un exercici ja fet diu com va anar;
   · en una pantalla estreta, els tres botons de la portada hi caben, i el botó «Torna a la Maryam» no tapa el final.
   La primera part només llegeix fitxers. La segona necessita Playwright; sense, se salta amb un avís.

       node tests/pagines.test.js
*/
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const { assert, seccio, prova, resum } = require("./arnes.js");
const ARREL = path.join(__dirname, "..");
const llegeix = f => fs.readFileSync(path.join(ARREL, f), "utf8");
const NOM = "Repàs de Matemàtiques";
const PAGINES = ["index", "full", "practica", "diagnostic", "resultat", "itinerari", "preguntes", "analitzador-repas"].map(x => x + ".html");

seccio("Un sol nom, descripció i icona");
PAGINES.forEach(f => {
  const cap = llegeix(f).split("</head>")[0];
  prova(f, () => {
    const titol = (cap.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
    assert.ok(titol.endsWith(NOM), titol);
    assert.ok(/<meta name="description" content="[^"]{20,}">/.test(cap), "falta la descripció");
    assert.ok(/<link rel="icon" href="(icona\.svg|data:image\/svg\+xml,[^"]+)"/.test(cap), "falta la icona");
  });
});
prova("cap pàgina ni cap script no fa servir els noms d'abans", () => {
  const dolents = PAGINES.map(f => f === "analitzador-repas.html" ? "tools/analitzador-plantilla.html" : f)
    .concat(fs.readdirSync(path.join(ARREL, "js")).map(f => "js/" + f))
    .filter(f => /Repàs d['’]ESO|Repàs per començar 1r/.test(llegeix(f)));
  assert.deepStrictEqual(dolents, []);
});
prova("404.html: no s'indexa, diu què passa i porta a l'inici", () => {
  const t = llegeix("404.html");
  assert.ok(/<meta name="robots" content="noindex">/.test(t));
  assert.ok(/<h1>Aquesta pàgina no existeix<\/h1>/.test(t) && /<a id="inici" href="\/">/.test(t));
  assert.ok(!/<link|src=/.test(t), "surt a qualsevol carpeta: no pot dependre de cap altre fitxer");
});

let chromium;
try { chromium = require("playwright").chromium; } catch (e) {
  console.log("\n\x1b[33m⊘ La part de navegador, saltada: falta playwright.\x1b[0m");
  process.exit(resum() ? 0 : 1);
}
const TIPUS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };

(async () => {
  const servidor = http.createServer((q, r) => {
    const f = path.join(ARREL, decodeURIComponent(q.url.split("?")[0]));
    fs.readFile(f, (e, d) => {
      if (e) { r.writeHead(404); r.end(); return; }
      r.writeHead(200, { "Content-Type": TIPUS[path.extname(f)] || "application/octet-stream" }); r.end(d);
    });
  });
  await new Promise(f => servidor.listen(0, f));
  const BASE = "http://localhost:" + servidor.address().port + "/";
  const browser = await chromium.launch();
  const errors = [];
  const nova = async (width, height) => {
    const ctx = await browser.newContext({ viewport: { width, height } });
    const pg = await ctx.newPage();
    pg.on("pageerror", e => errors.push(String(e)));
    return pg;
  };

  seccio("El test inicial es desa a cada resposta");
  {
    const pg = await nova(1024, 700);
    await pg.goto(BASE + "diagnostic.html");
    const respon = async () => { await pg.click('#estats-test [data-estat="mai"]'); await pg.waitForTimeout(1600); };
    for (let i = 0; i < 3; i++) await respon();
    await pg.reload();
    const on = await pg.innerText("#progres-test");
    prova("recarregant a la quarta, continua per la quarta", () => assert.strictEqual(on, "Pregunta 4 de 15"));
    await pg.evaluate(() => {
      const k = "repas-eso:diagnostic-a-mitges", d = JSON.parse(localStorage[k]); d.ts -= 13 * 3600 * 1000; localStorage[k] = JSON.stringify(d);
    });
    await pg.reload();
    const nou = await pg.innerText("#progres-test");
    prova("l'endemà, de nou des de la primera", () => assert.strictEqual(nou, "Pregunta 1 de 15"));
    for (let i = 0; i < 14; i++) await respon();
    await pg.click('#estats-test [data-estat="mai"]'); await pg.waitForTimeout(200);
    await pg.reload(); await pg.waitForURL("**/resultat.html");
    const desat = await pg.evaluate(() => [JSON.parse(localStorage["repas-eso:diagnostic"]).respostes.length, localStorage["repas-eso:diagnostic-a-mitges"]]);
    prova("recarregant després de l'última, surt el resultat amb les 15", () => assert.deepStrictEqual(desat, [15, undefined]));
    await pg.evaluate(() => RE.apunta(5, "75a", { estat: "net", tancat: 1 }));    // sense cap exercici fet no hi ha codi
    const ambTest = [];
    for (const u of ["index.html", "full.html?full=5", "practica.html?full=5&q=75a", "resultat.html", "itinerari.html"]) {
      await pg.goto(BASE + u); await pg.waitForTimeout(200);
      ambTest.push(await pg.evaluate(() => { const x = RE_CODI.llegeix(RE_CODI_UI.codiActual()); return x.integre && (x.diag || []).length; }));
    }
    prova("el codi porta el test des de totes les pàgines que en donen", () => assert.deepStrictEqual(ambTest, [15, 15, 15, 15, 15]));
    await pg.context().close();
  }

  seccio("El primer cop i els següents");
  {
    const pg = await nova(1024, 700);
    const boto = async () => { await pg.goto(BASE + "full.html?full=5"); await pg.waitForTimeout(300); return pg.innerText("#continua"); };
    const primer = await boto();
    prova("un full verge: «Comença el full»", () => assert.strictEqual(primer, "Comença el full"));
    await pg.evaluate(() => { RE.intent(5, "75a", false); RE.intent(5, "75a", true); });
    const segon = await boto();
    prova("un full amb alguna cosa feta: «Continua on ho vas deixar»", () => assert.strictEqual(segon, "Continua on ho vas deixar"));
    await pg.goto(BASE + "practica.html?full=5&q=75a"); await pg.waitForTimeout(400);
    const text = await pg.innerText("main");
    prova("un exercici ja fet diu com va anar", () => assert.ok(text.includes("Aquest exercici ja el vas fer: encertat al segon intent.")));
    await pg.context().close();
  }

  seccio("Pantalles estretes");
  {
    for (const ample of [360, 390, 412]) {
      const pg = await nova(ample, 740);
      await pg.goto(BASE + "index.html");
      const m = await pg.evaluate(() => ({
        doc: document.documentElement.scrollWidth,
        fora: ["desa-baixa", "desa-obre", "desa-copia"].filter(id => { const r = document.getElementById(id).getBoundingClientRect(); return r.left < 0 || r.right > innerWidth; })
      }));
      prova("portada a " + ample + " px: els tres botons hi caben", () => assert.deepStrictEqual(m, { doc: ample, fora: [] }));
      await pg.context().close();
    }
    const pg = await nova(375, 667);
    await pg.goto(BASE + "full.html?full=5&bloc=primer_grau&guia=ABCD2345"); await pg.waitForURL("**/practica.html**"); await pg.waitForTimeout(500);
    await pg.click("#mostra"); await pg.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await pg.waitForTimeout(700);
    await pg.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
    const m = await pg.evaluate(() => [document.getElementById("seguent").getBoundingClientRect().bottom, document.getElementById("re-maryam").getBoundingClientRect().top]);
    prova("amb la Maryam, al final de la pàgina el seu botó no tapa «Següent exercici»", () => assert.ok(m[0] <= m[1], m.join(" > ")));
    await pg.context().close();
  }
  prova("cap error de JavaScript", () => assert.deepStrictEqual(errors, []));
  await browser.close();
  servidor.close();
  process.exit(resum() ? 0 : 1);
})();
