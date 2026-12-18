// tests/preguntes.test.js — preguntes.html, the questions one by one for the Maryam (js/preguntes.js, pure part).
// David, 2026-12-18 (review «Encaix de repas» at guia): only with ?guia=, n of the listed ids chosen by the token,
// ONE attempt, the chosen option's error tag. Node only: node tests/preguntes.test.js
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), assert = require("assert");
const window = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "js", "preguntes.js"), "utf8"), { window, URLSearchParams, Math });
const P = window.RE_PREGUNTES;
let n = 0;
const ok = (c, m) => { assert.ok(c, m); n++; };

// without a valid token, full or ids: nothing (the page says it only opens from the Maryam)
ok(P.llegeixParams("?f=5&ids=76a") === null, "sense guia=, res");
ok(P.llegeixParams("?f=13&ids=76a&guia=ABCD2345") === null, "f fora de 1–12");
ok(P.llegeixParams("?f=5&guia=ABCD2345") === null, "sense ids");
// all of them without n; n of them, always the same for the same token, in the listed order
const tots = P.llegeixParams("?f=5&ids=76a,77b&guia=ABCD2345");
ok(JSON.stringify(tots) === JSON.stringify({ tk: "ABCD2345", full: "5", ids: ["76a", "77b"] }), "tots");
const llista = "350a,350b,76a,76b,76e";
const a = P.llegeixParams(`?f=5&ids=${llista}&n=3&guia=ABCD2345`).ids;
ok(a.length === 3 && new Set(a).size === 3 && a.every((x) => llista.split(",").includes(x)), "3 de 5");
ok(JSON.stringify(a) === JSON.stringify(llista.split(",").filter((x) => a.includes(x))), "en l'ordre de la llista");
ok(JSON.stringify(P.llegeixParams(`?f=5&ids=${llista}&n=3&guia=ABCD2345`).ids) === JSON.stringify(a), "el mateix testimoni, les mateixes");
const vistes = new Set();
for (const tk of ["AAAA0000", "BBBB1111", "CCCC2222", "DDDD3333", "EEEE4444", "FFFF5555"]) vistes.add(P.llegeixParams(`?f=5&ids=${llista}&n=3&guia=${tk}`).ids.join());
ok(vistes.size > 1, "un altre testimoni, unes altres");
ok(P.llegeixParams(`?f=5&ids=${llista}&n=9&guia=ABCD2345`).ids.length === 5, "n com a molt 5");
// the shuffle is a permutation
for (const k of [1, 2, 4, 7]) ok(JSON.stringify(P.barreja(k, "x").slice().sort()) === JSON.stringify([...Array(k).keys()]), `permutació de ${k}`);
// one attempt, never help; the wrong option's tag (only a valid one)
const clau = { ok: 1, diag: ["", "", "", ""], err: ["SIGNE_FINAL", "", "minúscula", "DENOMINADOR_NO_ELIMINAT"] };
ok(JSON.stringify(P.resposta("76a", clau, 1, 12.4)) === JSON.stringify({ encert: true, intents: 1, ajuda: false, segons: 12, id: "76a" }), "bé");
ok(JSON.stringify(P.resposta("76a", clau, 0, 5).errors) === JSON.stringify(["SIGNE_FINAL"]), "l'etiqueta de l'opció");
ok(!("errors" in P.resposta("76a", clau, 2, 5)), "una etiqueta mal feta no surt");
// every id the Maryam lists exists in its full (guia's content/resources.json, if it is next to this checkout)
const guia = path.join(__dirname, "..", "..", "guia", "content", "resources.json");
if (fs.existsSync(guia)) {
  for (const r of JSON.parse(fs.readFileSync(guia, "utf8")).resources.filter((r) => r.opcions)) {
    const u = new URL(r.url);
    const ctx = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "data", `full${u.searchParams.get("f")}-index.js`), "utf8"), ctx);
    const tots_ = new Set(ctx.window.FULL_INDEX.blocs.flatMap((b) => b.items));
    for (const id of u.searchParams.get("ids").split(",")) ok(tots_.has(id), `${r.id}: ${id} no és al full`);
  }
}
console.log(`preguntes.html: ${n} comprovacions correctes.`);
