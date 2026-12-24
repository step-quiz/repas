/* tests/guia_navegador.test.js — un full obert per la Maryam, en un navegador de debò (Chromium amb Playwright):
   · va directament al primer exercici pendent dels que ha demanat;
   · el segon dia, els mateixos exercicis es tornen a fer i li compten; el registre de repas no canvia;
   · una obertura caducada que la Maryam torna a obrir continua amb el que ja s'hi havia fet;
   · si la xarxa falla just en tornar, no es perd res: ni els exercicis d'un full ni les respostes de preguntes.html;
   · els botons del codi de repas no hi són, i sense la Maryam sí;
   · cap petició fora del mateix web (les lletres són a vendor/lletres/).
   Sense Playwright, se salta amb un avís. */
"use strict";
const http = require("http");
const fs = require("fs");
const path = require("path");
let chromium;
try { chromium = require("playwright").chromium; } catch (e) {
  console.log("\n\x1b[33m⊘ Proves del full obert per la Maryam saltades: falta playwright.\x1b[0m");
  process.exit(0);
}
const { assert, seccio, prova, resum } = require("./arnes.js");
const ARREL = path.join(__dirname, "..");
const TIPUS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml" };
const IDS = "91,92,93,94,97,98,99,100";
const HORA = 3600 * 1000;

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
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 800 } });
  const fora = [], errors = [];
  await ctx.route("**/*", ruta => {
    const u = new URL(ruta.request().url());
    if (u.hostname === "localhost") return ruta.continue();
    fora.push(u.hostname);
    return ruta.abort();
  });
  const obre = async adreca => {
    const pg = await ctx.newPage();
    pg.on("pageerror", e => errors.push(String(e)));
    await pg.goto(BASE + adreca);
    await pg.waitForTimeout(500);
    return pg;
  };
  const full = tk => "full.html?full=5&bloc=problemes&ids=" + IDS + "&guia=" + tk;
  const q = pg => new URL(pg.url()).searchParams.get("q");
  /* Respon l'exercici de la pantalla: `be` a la primera, o malament i després bé. */
  const respon = async (pg, be) => {
    const ok = await pg.evaluate(() => {
      const id = new URLSearchParams(location.search).get("q");
      return RE.clau(FULL.items.find(i => i.id === id)).ok;
    });
    if (await pg.isVisible("#mostra")) await pg.click("#mostra");
    if (!be) {
      await pg.click('.opcio[data-orig="' + (ok === 0 ? 1 : 0) + '"]');
      await pg.click("#comprova");
    }
    await pg.click('.opcio[data-orig="' + ok + '"]');
    await pg.click("#comprova");
    await pg.waitForTimeout(500);
  };
  const boto = pg => pg.innerText("#re-maryam");
  const envelleix = (pg, ms) => pg.evaluate(ms => {
    const o = JSON.parse(localStorage["repas-eso:guia"]); o.t0 -= ms;
    if (o.renovada) o.renovada -= ms;
    localStorage["repas-eso:guia"] = JSON.stringify(o);
    const f = JSON.parse(localStorage["repas-eso:full5"] || "{}");
    Object.values(f.items || {}).forEach(it => { if (it.tf) it.tf -= ms; });
    localStorage["repas-eso:full5"] = JSON.stringify(f);
  }, ms);
  const registre = pg => pg.evaluate(() => {
    const f = RE.llegeix(5).items, r = {};
    Object.keys(f).forEach(k => { r[k] = [f[k].estat, f[k].tf]; });
    return JSON.stringify(r);
  });

  seccio("El primer dia");
  let pg = await obre(full("DIAUNO01"));
  prova("va directament al primer problema", () => assert.strictEqual(q(pg), "91"));
  const codi = await pg.isVisible("#desa-fila") || await pg.isVisible("#re-codi-btn");
  prova("sense els botons del codi de repas", () => assert.ok(!codi));
  await respon(pg, true);
  let b = await boto(pg);
  prova("compta 1 fet", () => assert.ok(/1 fet$/.test(b), b));
  await pg.click("#seguent");
  await pg.waitForTimeout(500);
  prova("«Següent» va al segon dels demanats", () => assert.strictEqual(q(pg), "92"));
  await respon(pg, true);
  await pg.goto(BASE + "full.html?full=5");
  await pg.waitForTimeout(500);
  const text = await pg.innerText(".bloc.destacat");
  prova("al bloc demanat, ni «nivell avançat» ni «deixar-lo per al final»", () => assert.ok(!/avançat|final/i.test(text), text));
  await pg.click("#continua");
  await pg.waitForTimeout(500);
  prova("«Continua» va al primer pendent dels demanats", () => assert.strictEqual(q(pg), "93"));

  seccio("L'endemà, la Maryam torna a obrir la mateixa activitat");
  await envelleix(pg, 20 * HORA);
  await pg.close();
  pg = await obre("practica.html?full=5&q=93");
  const sense = await pg.$("#re-maryam");
  prova("caducada, i sense la Maryam: cap botó", () => assert.ok(!sense));
  await pg.close();
  pg = await obre(full("DIAUNO01"));
  b = await boto(pg);
  prova("torna a tenir el botó, amb els 2 fets", () => assert.ok(/2 fets$/.test(b), b));
  prova("i segueix al tercer", () => assert.strictEqual(q(pg), "93"));
  for (let k = 0; k < 6; k++) {
    await respon(pg, true);
    if (k < 5) { await pg.click("#seguent"); await pg.waitForTimeout(400); }
  }
  b = await boto(pg);
  prova("els vuit, fets", () => assert.ok(/8 fets$/.test(b), b));

  seccio("Una altra sessió amb els mateixos vuit");
  await envelleix(pg, 48 * HORA);
  await pg.close();
  pg = await obre(full("DIADOS02"));
  const abans = await registre(pg);
  prova("torna a començar pel primer", () => assert.strictEqual(q(pg), "91"));
  const veure = await pg.isVisible("#veure");
  prova("sense la resolució a la vista abans de respondre", () => assert.ok(!veure));
  const avisos = await pg.innerText("main");
  prova("i sense dir que ja no canvia res", () => assert.ok(!/registre ja no canvia/.test(avisos)));
  await respon(pg, true);
  const veredicte = await pg.innerText("#veredicte");
  prova("el veredicte de sempre", () => assert.ok(/A la primera i sense pistes/.test(veredicte), veredicte));
  await pg.click("#seguent"); await pg.waitForTimeout(400);
  await respon(pg, false);
  await pg.click("#seguent"); await pg.waitForTimeout(400);
  await pg.click("#pista");
  await pg.reload(); await pg.waitForTimeout(500);
  await respon(pg, true);
  b = await boto(pg);
  prova("3 fets", () => assert.ok(/3 fets$/.test(b), b));
  const [peticio] = await Promise.all([
    pg.waitForRequest(r => r.url().startsWith("https://guia.step-quiz.net"), { timeout: 8000 }).catch(() => null),
    pg.click("#re-maryam"),
  ]);
  await pg.waitForTimeout(300);
  prova("la tornada surt cap a la Maryam", () => assert.ok(peticio));
  const despres = await (async () => { const p2 = await obre("index.html"); const r = await registre(p2); await p2.close(); return r; })();
  prova("el registre de repas diu el mateix que abans", () => assert.strictEqual(despres, abans));
  await pg.close();

  seccio("Si la xarxa falla just en tornar");
  {
    /* Aquí la Maryam no respon mai (cap petició no surt de localhost): és el que passa sense xarxa. */
    const amb = await obre(full("XARX2345"));
    await respon(amb, true); await amb.click("#seguent"); await amb.waitForTimeout(500); await respon(amb, true);
    const url = amb.url(), n = fora.length;
    await amb.click("#re-maryam"); await amb.waitForTimeout(600);
    prova("el resultat no arriba", () => assert.ok(fora.length > n && !/localhost/.test(amb.url()), amb.url()));
    await amb.goBack(); await amb.waitForTimeout(700);
    const b1 = await amb.locator("#re-maryam").count() ? await boto(amb) : "";
    prova("«Enrere»: el botó hi torna a ser, amb els 2 fets", () => assert.ok(amb.url() === url && /2 fets$/.test(b1), b1));
    await amb.click("#re-maryam"); await amb.waitForTimeout(600); await amb.close();
    const sol = await obre("practica.html?full=5&q=75a");
    const cap = await sol.locator("#re-maryam").count(); await sol.close();
    prova("qui entra a repas pel seu compte no veu el botó", () => assert.strictEqual(cap, 0));
    const altre = await obre(full("XARX2345"));
    const b2 = await boto(altre), seg = q(altre); await altre.close();
    prova("i si la Maryam la torna a obrir, continua amb els 2 fets", () => assert.ok(/2 fets$/.test(b2) && seg === "93", b2 + " · " + seg));

    const P = "preguntes.html?f=5&ids=76a,77b,75c&guia=PREG2345";
    const pr = await obre(P);
    const tria = async () => { await pr.locator("#opcions .opcio").first().click(); await pr.waitForSelector("#seguent:not([hidden])"); };
    await tria(); await pr.click("#seguent"); await tria();
    await pr.reload(); await pr.waitForSelector("#opcions .opcio");
    const compte = await pr.innerText("#compte");
    prova("preguntes.html: en recarregar, continua per la tercera", () => assert.strictEqual(compte, "3 de 3"));
    await tria(); await pr.click("#seguent"); await pr.waitForTimeout(600);
    await pr.goto(BASE + P); await pr.waitForSelector("#seguent:not([hidden])");
    const final = [await pr.innerText("#enunciat"), await pr.innerText("#seguent"), await pr.locator("#opcions .opcio").count()];
    prova("i si no havia arribat, en reobrir-la només queda tornar", () =>
      assert.deepStrictEqual(final, ["Ja està, gràcies!", "Torna a la Maryam", 0]));
    const desades = await pr.evaluate(() => JSON.parse(localStorage["repas-eso:preguntes"]).fets.map(x => x.id));
    prova("amb les tres respostes", () => assert.deepStrictEqual(desades, ["76a", "77b", "75c"]));
    await pr.evaluate(() => { localStorage.removeItem("repas-eso:guia"); localStorage.removeItem("repas-eso:preguntes"); });
    await pr.close();
  }

  seccio("Sense la Maryam, com sempre");
  pg = await obre("practica.html?full=5&q=91");
  const codi2 = await pg.isVisible("#desa-fila") && await pg.isVisible("#re-codi-btn");
  prova("els botons del codi hi són", () => assert.ok(codi2));
  const avisos2 = await pg.innerText("main");
  prova("un exercici ja fet és repàs", () => assert.ok(/registre ja no canvia/.test(avisos2)));
  await pg.goto(BASE + "full.html?full=5&bloc=problemes&ids=" + IDS); await pg.waitForTimeout(500);
  prova("el full no salta enlloc", () => assert.ok(/full\.html/.test(pg.url())));
  const lletra = await pg.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].filter(f => f.status === "loaded").map(f => f.family.replace(/"/g, ""));
  });
  prova("les lletres es carreguen del mateix web", () => {
    assert.ok(lletra.includes("Figtree") && lletra.includes("Bricolage Grotesque"), JSON.stringify(lletra));
    assert.deepStrictEqual(fora.filter(h => h !== "guia.step-quiz.net"), []);
  });
  prova("cap error de JavaScript", () => assert.deepStrictEqual(errors, []));
  await browser.close();
  servidor.close();
  process.exit(resum() ? 0 : 1);
})();
