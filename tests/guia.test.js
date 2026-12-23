/* tests/guia.test.js — «Torna a la Maryam» (js/guia.js): les parts pures.

   Sense DOM: el fitxer es carrega sense `document`, i llavors només exposa
   les funcions pures (window.RE_GUIA). El contracte és el de
   guia/ARCHITECTURE.md §7.2. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { assert, seccio, prova, resum } = require("./arnes");

const ctx = { window: {}, URLSearchParams, btoa: s => Buffer.from(s, "binary").toString("base64"), unescape, encodeURIComponent };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "js", "guia.js"), "utf8"), ctx);
const G = ctx.window.RE_GUIA;

seccio("L'obertura (l'adreça que fa la Maryam)");
prova("full, bloc i testimoni", () => {
  assert.deepStrictEqual({ ...G.obertura("?full=5&bloc=primer_grau&guia=ABCD2345") }, { tk: "ABCD2345", full: 5, bloc: "primer_grau", tria: null });
});
prova("sense testimoni vàlid o sense full vàlid, res", () => {
  for (const q of ["?full=5&guia=1", "?full=5", "?full=13&guia=ABCD2345", "?guia=ABCD2345&full=x", "?full=5&guia=abcd2345"])
    assert.strictEqual(G.obertura(q), null, q);
});
prova("un bloc estrany es descarta (tot el full)", () => {
  assert.strictEqual(G.obertura("?full=5&bloc=<x>&guia=ABCD2345").bloc, null);
});

seccio("Els exercicis triats (&ids=, E2 i P2 de la revisió de la Maryam, 19/12/2026)");
prova("la tria de l'adreça, en ordre; els codis estranys es descarten", () => {
  assert.deepStrictEqual([...G.obertura("?full=7&bloc=problemes&ids=146,147,<x>,128a&guia=ABCD2345").tria], ["146", "147", "128a"]);
  assert.strictEqual(G.obertura("?full=7&bloc=problemes&ids=&guia=ABCD2345").tria, null);
});
const FULL = { full: 7, blocs: [{ id: "triangles", items: ["124b", "128a", "129"] }, { id: "problemes", items: ["146", "147", "148a"] }] };
prova("només els triats que són al full, en l'ordre de la tria, també d'un altre bloc", () => {
  assert.deepStrictEqual([...G.delBloc(FULL, "problemes", ["147", "146", "128a", "999"])], ["147", "146", "128a"]);
  assert.deepStrictEqual([...G.delBloc(FULL, "problemes", null)], ["146", "147", "148a"]);
});
prova("sense bloc, d'arreu del full", () => {
  assert.deepStrictEqual([...G.delBloc(FULL, null, ["146", "128a", "999"])], ["146", "128a"]);
});
prova("només compten els triats", () => {
  const items = { "146": { estat: "net", tf: 2000 }, "148a": { estat: "net", tf: 2100 } };
  assert.deepStrictEqual(G.preguntes(items, G.delBloc(FULL, "problemes", ["146", "147"]), 1000).length, 1);
});
prova("sense obertura (sense guia), cap tria", () => {
  assert.strictEqual(G.tria(), null);
});

seccio("El rellotge (temps visible i pauses)");
prova("la mateixa regla que la Maryam", () => {
  const s = x => x * 1000, r = G.creaRellotge(0, true);
  r.toca(s(30)); r.toca(s(130)); r.visible(s(200), false);
  assert.strictEqual(JSON.stringify(r.foto(s(500))), JSON.stringify({ visible: 200, pauses: [100, 70] }));
  r.visible(s(800), true);
  assert.strictEqual(JSON.stringify(r.foto(s(900))), JSON.stringify({ visible: 300, pauses: [100, 70, 100] }));
});
prova("les pàgines se sumen", () => {
  assert.strictEqual(JSON.stringify(G.sumaPagines({ a: { visible: 100, pauses: [70] }, b: { visible: 50.4, pauses: [] } })),
    JSON.stringify({ visible: 150, pauses: [70] }));
});

seccio("Els exercicis que es porten");
const T0 = 1000;
const items = {
  a: { estat: "net", tf: 1500, nint: 1, tact: 47 },
  b: { estat: "segon", tf: 1200, nint: 2, errs: ["SIGNE_SUMA"] },
  c: { estat: "pista", tf: 1300, nint: 1, npis: 2 },
  d: { estat: "fallat", tf: 1400, nint: 2, errs: ["JERARQUIA", "minuscula", "JERARQUIA"] },
  e: { estat: "net", tf: 900 },                 // d'abans de l'obertura
  f: { estat: "vist" },                         // obert, sense respondre
  g: { estat: "net", tf: 1600, imp: 1 },        // importat d'un codi
  h: { estat: "net", tf: 1700 }                 // d'un altre bloc
};
const P = G.preguntes(items, ["a", "b", "c", "d", "e", "f", "g"], T0);
prova("només els respostos per primer cop des de l'obertura, del bloc, en ordre", () => {
  assert.deepStrictEqual(P.map(p => p.id), ["b", "c", "d", "a"]);
});
prova("net → 1 intent; segon → 2; pista → 1 amb ajuda; fallat → encert fals", () => {
  const per = Object.fromEntries(P.map(p => [p.id, p]));
  assert.deepStrictEqual([per.a.encert, per.a.intents, per.a.ajuda, per.a.segons], [true, 1, false, 47]);
  assert.deepStrictEqual([per.b.encert, per.b.intents, per.b.errors], [true, 2, ["SIGNE_SUMA"]]);
  assert.deepStrictEqual([per.c.encert, per.c.intents, per.c.ajuda], [true, 1, true]);
  assert.deepStrictEqual([per.d.encert, per.d.intents, per.d.errors], [false, 2, ["JERARQUIA", "JERARQUIA"]]);
});
prova("per a l'analitzador: quantes pistes, les opcions i la resolució, només si n'hi ha", () => {
  const R = G.preguntes({ ...items, a: { ...items.a, opc: 1 } }, ["a", "b", "c", "d"], T0, ["d"]);
  const per = Object.fromEntries(R.map(p => [p.id, p]));
  assert.deepStrictEqual([per.c.pistes, per.a.opcions, per.d.resolucio], [2, true, true]);
  assert.deepStrictEqual([per.a.pistes, per.b.opcions, per.b.resolucio], [undefined, undefined, undefined]);
  assert.ok(!("pistes" in P[0]) && !("resolucio" in P[0]), "sense resolucions vistes, cap camp de més");
});
prova("sense llista d'exercicis (bloc no trobat), tot el full", () => {
  assert.strictEqual(G.preguntes(items, null, T0).length, 5);
});

seccio("Tornats a fer un altre dia (23/12/2026)");
const registre = { a: { estat: "net", tf: 100, nint: 1, tact: 90 }, b: { estat: "segon", tf: 200, nint: 2, tact: 60, errs: ["VELL"] }, c: { estat: "net", tf: 1400, tact: 20 } };
const refets = {
  b: { estat: "segon", tf: 1300, nint: 2, tancat: 1, errs: ["SIGNE_SUMA"], tact0: 15 },
  c: { estat: "fallat", tf: 1500, nint: 2, tact0: 0 },
  a: { tact0: 90, npis: 1 }                     // obert, sense respondre
};
prova("un exercici ja fet abans que es torna a fer compta, amb els intents, errors i temps d'ara", () => {
  const R = G.preguntes(registre, ["a", "b", "c"], T0, null, refets);
  assert.deepStrictEqual(R.map(p => p.id), ["b", "c"]);
  assert.strictEqual(JSON.stringify(R[0]), JSON.stringify({ encert: true, intents: 2, ajuda: false, segons: 45, errors: ["SIGNE_SUMA"], id: "b" }));
  assert.ok(R[1].encert, "el que s'ha respost per primer cop avui mana");
  assert.strictEqual(G.preguntes(registre, ["a", "b", "c"], T0).length, 1, "sense refets, com sempre");
});
prova("el pendent: primer el que no s'ha resolt mai, després el que no s'ha fet avui, si no el primer", () => {
  assert.strictEqual(G.pendent({ a: { estat: "net" }, b: { estat: "fallat" } }, ["a", "b", "c"], []), "b");
  assert.strictEqual(G.pendent({ a: { estat: "net" }, b: { estat: "fallat" } }, ["a", "b", "c"], ["b"]), "c");
  assert.strictEqual(G.pendent({ a: { estat: "net" }, b: { estat: "net" } }, ["a", "b"], ["a"]), "b");
  assert.strictEqual(G.pendent({ a: { estat: "net" }, b: { estat: "net" } }, ["a", "b"], ["a", "b"]), "a");
});

seccio("L'adreça de tornada");
prova("guia.step-quiz.net/#r1.repas.<base64url>, i es llegeix igual", () => {
  const ob = { tk: "ABCD2345", t0: T0, full: 5, bloc: "primer_grau", ids: ["a", "b"], pag: { x: { visible: 400, pauses: [75] } } };
  const d = G.dadesRetorn(ob, items, T0 + 431000);
  assert.strictEqual(d.act, "full5.primer_grau");
  assert.strictEqual(d.durada, 431);
  const adr = G.adrecaRetorn({ ...d, nota: "àé−" });
  assert.ok(/^https:\/\/guia\.step-quiz\.net\/#r1\.repas\.[A-Za-z0-9_-]+$/.test(adr), adr);
  const tornat = JSON.parse(Buffer.from(adr.split(".").pop(), "base64url").toString("utf8"));
  assert.strictEqual(tornat.nota, "àé−");
  assert.deepStrictEqual(tornat.preguntes.map(p => p.id), ["b", "a"]);
  assert.strictEqual(JSON.stringify([tornat.visible, tornat.pauses]), JSON.stringify([400, [75]]));
  assert.strictEqual("https://guia.step-quiz.net/#r1." + G.textRetorn(d), G.adrecaRetorn(d), "el missatge (millora C) porta el mateix text que l'adreça");
  assert.strictEqual(G.ORIGEN_GUIA, "https://guia.step-quiz.net");
  // les còpies de GitHub Pages (13/12/2026): cada full torna a la Maryam del seu propi domini
  assert.strictEqual(G.destiDe("step-quiz.github.io"), "https://step-quiz.github.io/guia/");
  assert.strictEqual(G.origenDe("step-quiz.github.io"), "https://step-quiz.github.io");
  assert.strictEqual(G.destiDe("repas.step-quiz.net"), "https://guia.step-quiz.net/");
  assert.strictEqual(G.origenDe("exemple.github.io"), "https://guia.step-quiz.net");
});

process.exit(resum() ? 0 : 1);
