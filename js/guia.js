/* guia.js — «Torna a la Maryam» (guia.step-quiz.net).

   La Maryam obre un bloc d'un full amb la seva adreça més `&guia=<testimoni>`
   (8 caràcters 0-9 A-Z), per exemple
     full.html?full=5&bloc=primer_grau&guia=ABCD2345
   Aquí es desa aquella obertura (testimoni, hora, full, bloc) al localStorage
   d'aquest web ("repas-eso:guia"), perquè l'alumne passa del full a cada
   exercici i l'adreça dels exercicis ja no porta `guia`. Mentre dura (com a
   molt MAX_HORES), cada pàgina d'aquell full mostra un botó fix
   «Torna a la Maryam · N fets».

   El botó porta la mateixa pestanya a
     https://guia.step-quiz.net/#r1.repas.<base64url del JSON>
   amb el que la Maryam espera (guia/ARCHITECTURE.md §7.2):
     tk, act ("full5.primer_grau"), durada, visible, pauses,
     preguntes: un element per cada exercici del bloc RESPOST PER PRIMER COP
       des de l'obertura, tal com el desa el registre (nucli.js): net → 1
       intent; pista → 1 intent amb ajuda; segon → 2 intents; fallat → encert
       fals. Un exercici que ja estava fet abans és repàs i no hi compta.
   Després, l'obertura s'esborra.

   El rellotge (temps visible i pauses de 60 s o més sense tocar res) és la
   mateixa regla que guia/js/io/rellotge.js. Cada càrrega de pàgina hi desa el
   seu tros (`pag[<id de la càrrega>]`), i el total és la suma: passar d'una
   pàgina a una altra no compta dues vegades.

   Sense `guia` a l'adreça i sense obertura desada, aquest fitxer no fa res: ni
   el registre ni el codi de verificació no en saben res. */
window.RE_GUIA = (function () {
  "use strict";

  var CLAU = "repas-eso:guia";
  var DESTI = "https://guia.step-quiz.net/";
  var PAUSA_MIN = 60;          // s: una pausa és un tram visible sense tocar res d'1 minut o més
  var MAX_HORES = 3;           // una obertura caduca: l'endemà el botó ja no hi és
  var MAX_PAGINES = 200;
  var ETIQUETA = /^[A-Z][A-Z0-9_]{0,39}$/;

  function testimoniValid(t) { return typeof t === "string" && /^[0-9A-Z]{8}$/.test(t); }
  function enter(x) { return Math.max(0, Math.min(86400, Math.round(+x || 0))); }

  /* ── el rellotge d'una pàgina (pur: `ara` en ms) ──────────────────────── */
  function creaRellotge(ara, visible) {
    var vis = 0, pauses = [], des = visible ? ara : null, toc = ara;
    function tancaTram(t) {
      if (des === null) return;
      vis += (t - des) / 1000;
      var p = (t - toc) / 1000;
      if (p >= PAUSA_MIN && pauses.length < 1000) pauses.push(Math.round(p));
      des = null;
    }
    return {
      toca: function (t) {
        if (des === null) return;
        var p = (t - toc) / 1000;
        if (p >= PAUSA_MIN && pauses.length < 1000) pauses.push(Math.round(p));
        toc = t;
      },
      visible: function (t, si) {
        if (si && des === null) { des = t; toc = t; } else if (!si) tancaTram(t);
      },
      foto: function (t) {
        var v = vis, ps = pauses.slice();
        if (des !== null) {
          v += (t - des) / 1000;
          var p = (t - toc) / 1000;
          if (p >= PAUSA_MIN) ps.push(Math.round(p));
        }
        return { visible: Math.round(v), pauses: ps };
      }
    };
  }

  /* ── què es porta a la Maryam (pur) ───────────────────────────────────── */
  function pregunta(id, it) {
    var e = it.estat;
    if (e !== "net" && e !== "pista" && e !== "segon" && e !== "fallat") return null;
    var p = {
      encert: e !== "fallat",
      intents: e === "segon" ? 2 : e === "fallat" ? Math.max(1, Math.min(20, it.nint || 1)) : 1,
      ajuda: (it.npis || 0) > 0
    };
    if (it.tact) p.segons = enter(it.tact);
    var errs = (it.errs && it.errs.length ? it.errs : (it.err ? [it.err] : []))
      .filter(function (x) { return ETIQUETA.test(x); }).slice(0, 20);
    if (errs.length) p.errors = errs;
    if (/^[\w.-]{1,40}$/.test(id)) p.id = id;
    return p;
  }

  /* Els exercicis de `ids` (o tots, si és null) respostos per primer cop a
     partir de `t0`, en l'ordre en què es van respondre. */
  function preguntes(items, ids, t0) {
    var llista = (ids || Object.keys(items || {})).filter(function (id) {
      var it = items[id];
      return it && it.tf && it.tf >= t0 && !it.imp;
    });
    llista.sort(function (a, b) { return items[a].tf - items[b].tf; });
    return llista.map(function (id) { return pregunta(id, items[id]); })
      .filter(Boolean).slice(0, 100);
  }

  function sumaPagines(pag) {
    var v = 0, ps = [];
    Object.keys(pag || {}).forEach(function (k) {
      v += pag[k].visible || 0;
      ps = ps.concat(pag[k].pauses || []);
    });
    return { visible: enter(v), pauses: ps.slice(0, 1000).map(enter) };
  }

  function base64url(text) {
    var bytes = unescape(encodeURIComponent(text));      // UTF-8, un caràcter per byte
    return btoa(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function adrecaRetorn(dades) { return DESTI + "#r1.repas." + base64url(JSON.stringify(dades)); }

  function dadesRetorn(ob, items, ara) {
    var t = sumaPagines(ob.pag);
    return {
      tk: ob.tk,
      act: "full" + ob.full + (ob.bloc ? "." + ob.bloc : ""),
      durada: enter((ara - ob.t0) / 1000),
      visible: t.visible,
      pauses: t.pauses,
      preguntes: preguntes(items, ob.ids, ob.t0)
    };
  }

  /* L'obertura que diu l'adreça: { tk, full, bloc } o null. */
  function obertura(search) {
    var q = new URLSearchParams(search || "");
    var tk = q.get("guia"), full = q.get("full"), bloc = q.get("bloc");
    if (!testimoniValid(tk) || !/^([1-9]|1[0-2])$/.test(full || "")) return null;
    return { tk: tk, full: +full, bloc: /^[\w-]{1,40}$/.test(bloc || "") ? bloc : null };
  }

  var pur = {
    testimoniValid: testimoniValid, creaRellotge: creaRellotge, pregunta: pregunta,
    preguntes: preguntes, sumaPagines: sumaPagines, base64url: base64url,
    adrecaRetorn: adrecaRetorn, dadesRetorn: dadesRetorn, obertura: obertura,
    CLAU: CLAU, MAX_HORES: MAX_HORES
  };

  /* ── a la pàgina ──────────────────────────────────────────────────────── */
  if (typeof document === "undefined" || typeof localStorage === "undefined") return pur;

  function llegeix() {
    try { return JSON.parse(localStorage.getItem(CLAU)); } catch (e) { return null; }
  }
  function desa(ob) {
    try { localStorage.setItem(CLAU, JSON.stringify(ob)); } catch (e) { /* ple o bloquejat */ }
  }
  function esborra() {
    try { localStorage.removeItem(CLAU); } catch (e) { /* no fem res */ }
  }

  var ara = Date.now();
  var nova = obertura(location.search);
  var ob = llegeix();
  if (nova && !(ob && ob.tk === nova.tk)) {
    ob = { tk: nova.tk, t0: ara, full: nova.full, bloc: nova.bloc, ids: null, pag: {} };
    desa(ob);
  }
  if (!ob || !testimoniValid(ob.tk) || ara - ob.t0 > MAX_HORES * 3600 * 1000) {
    if (ob) esborra();
    return pur;
  }
  var fullAqui = new URLSearchParams(location.search).get("full") || "1";
  if (+fullAqui !== +ob.full) return pur;      // un altre full: aquí no hi ha botó

  var pagina = ara.toString(36) + Math.random().toString(36).slice(2, 6);
  var rellotge = creaRellotge(ara, !document.hidden);
  var boto = null;

  /* Els exercicis del bloc, de les dades del full (full.html) o del seu índex (practica.html). */
  function idsDelBloc() {
    var D = window.FULL || window.FULL_INDEX;
    if (!D || +D.full !== +ob.full || !D.blocs) return null;
    if (!ob.bloc) return D.blocs.reduce(function (a, b) { return a.concat(b.items || []); }, []);
    var b = D.blocs.filter(function (x) { return x.id === ob.bloc; })[0];
    return b ? (b.items || []).map(function (x) { return typeof x === "string" ? x : x.id; }) : null;
  }

  function apunta() {
    var actual = llegeix();
    if (!actual || actual.tk !== ob.tk) return false;     // ja s'ha tornat, o una altra obertura
    ob = actual;
    if (!ob.ids) ob.ids = idsDelBloc();
    ob.pag = ob.pag || {};
    ob.pag[pagina] = rellotge.foto(Date.now());
    var claus = Object.keys(ob.pag);
    if (claus.length > MAX_PAGINES) delete ob.pag[claus[0]];
    desa(ob);
    return true;
  }

  function items() { return (window.RE && window.RE.llegeix(ob.full).items) || {}; }

  function pinta() {
    if (!boto) return;
    var n = preguntes(items(), ob.ids, ob.t0).length;
    boto.textContent = "Torna a la Maryam · " + n + (n === 1 ? " fet" : " fets");
  }

  function torna() {
    if (!apunta()) { if (boto) boto.remove(); return; }
    var adreca = adrecaRetorn(dadesRetorn(ob, items(), Date.now()));
    esborra();
    location.href = adreca;
  }

  ["pointerdown", "keydown", "touchstart", "wheel"].forEach(function (ev) {
    document.addEventListener(ev, function () {
      rellotge.toca(Date.now());
      setTimeout(pinta, 400);              // una resposta acabada de donar ja compta
    }, { passive: true, capture: true });
  });
  document.addEventListener("visibilitychange", function () {
    rellotge.visible(Date.now(), !document.hidden);
    apunta();
  });
  window.addEventListener("pagehide", apunta);
  document.addEventListener("re:dades", function () { apunta(); pinta(); });
  window.addEventListener("storage", function (e) { if (e.key && e.key.indexOf("repas-eso:") === 0) pinta(); });

  function munta() {
    var estil = document.createElement("style");
    estil.textContent =
      ".re-maryam{position:fixed;right:16px;bottom:16px;z-index:50;font:inherit;font-weight:600;" +
      "color:#fff;background:#6D28D9;border:2px solid #111;border-radius:999px;padding:.7rem 1.2rem;" +
      "box-shadow:0 4px 14px rgba(0,0,0,.18);cursor:pointer}" +
      ".re-maryam:hover{background:#5B21B6}.re-maryam:focus-visible{outline:3px solid #111;outline-offset:3px}" +
      "@media print{.re-maryam{display:none}}";
    document.head.appendChild(estil);
    boto = document.createElement("button");
    boto.type = "button";
    boto.className = "re-maryam";
    boto.id = "re-maryam";
    boto.addEventListener("click", torna);
    document.body.appendChild(boto);
    apunta();
    pinta();
    setInterval(function () { if (apunta()) pinta(); else if (boto) boto.remove(); }, 5000);
  }
  if (document.body) munta(); else document.addEventListener("DOMContentLoaded", munta);

  return pur;
})();
