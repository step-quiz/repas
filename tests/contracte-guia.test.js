/* tests/contracte-guia.test.js — el contracte amb la Maryam (repositori guia,
   ARCHITECTURE.md §7.5), amb els casos de prova de la guia.

   tests/contracte-guia.json és una còpia exacta del fitxer que genera la guia
   (el seu scripts/contracte.mjs, a partir del seu propi codi). Aquí es passen
   contra js/guia.js: el testimoni, a quina Maryam es torna, el rellotge (cada
   foto ha de ser la de la Maryam) i l'adreça de tornada (exactament el text que
   la Maryam llegeix). El JSON no s'edita aquí: es canvia a la guia, s'hi
   regenera i es copia, igual, a repas i a operacions. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { assert, seccio, prova, resum } = require("./arnes");

const C = JSON.parse(fs.readFileSync(path.join(__dirname, "contracte-guia.json"), "utf8"));
const ctx = { window: {}, URLSearchParams, btoa: s => Buffer.from(s, "binary").toString("base64"), unescape, encodeURIComponent };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", "js", "guia.js"), "utf8"), ctx);
const G = ctx.window.RE_GUIA;
const json = JSON.stringify;

seccio("El testimoni i a quina Maryam es torna");
prova("els testimonis de la Maryam, sí; la resta, no", () => {
  for (const t of C.testimonis.valids) assert.ok(G.testimoniValid(t), t);
  for (const t of C.testimonis.invalids) assert.ok(!G.testimoniValid(t), json(t));
});
prova("cada còpia torna a la Maryam del seu domini", () => {
  for (const m of C.mirall) {
    assert.strictEqual(G.destiDe(m.host), m.desti, m.host);
    assert.strictEqual(G.origenDe(m.host), m.origen, m.host);
  }
});

seccio("El rellotge: cada foto, la de la Maryam");
for (const r of C.rellotges)
  prova(r.nom, () => {
    const k = G.creaRellotge(r.inici, r.visible);
    for (const [op, t, ...a] of r.passos) {
      if (op === "toca") k.toca(t);
      else if (op === "visible") k.visible(t, a[0]);
      else if (op === "toques") for (let i = 0; i < a[1]; i++) k.toca(t + i * a[0]);
      else if (op === "foto") {
        const x = json(k.foto(t)), y = json(a[0]);
        if (x !== y) throw new Error("foto a " + t + ": " + x.slice(0, 80) + " ≠ " + y.slice(0, 80));
      }
      else throw new Error("pas desconegut: " + op);
    }
  });

seccio("L'adreça de tornada: el text que la Maryam llegeix");
for (const r of C.retorns)
  prova(r.nom, () => assert.strictEqual(G.textRetorn(r.dades), "repas." + r.base64url));

process.exit(resum() ? 0 : 1);
