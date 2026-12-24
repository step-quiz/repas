/* preguntes.js — preguntes soltes per a la Maryam (preguntes.html).

   preguntes.html?f=<full>&ids=<id>,<id>…&guia=<testimoni>   (com a molt 5 preguntes, totes del mateix full)
   Una pregunta per pantalla, les quatre opcions a la vista (barrejades amb el testimoni, sempre igual per a la
   mateixa obertura), cap pista, un sol intent. En triar: el veredicte i, si és errònia, el diagnòstic d'aquella
   opció (ja és a la clau de cada pregunta). No es desa res al registre de repas.

   En acabar, la mateixa pestanya va a la Maryam: https://guia.step-quiz.net/#r1.repas.<base64url del JSON>
   (a la còpia de GitHub, step-quiz.github.io/guia/) amb { tk, act: "preguntes", durada, visible, pauses,
   preguntes: [{ encert, intents: 1, ajuda: false, segons, errors?: [codi], id }] }.
   Sense un testimoni vàlid, la pàgina no fa res (no és part del recorregut normal de repas).

   Cada resposta es desa en donar-la, amb el testimoni («repas-eso:preguntes»; 24/12/2026): si la pàgina es recarrega,
   o si la xarxa falla en tornar i la Maryam la torna a obrir, continua on era. El que ja s'ha respost no es torna a
   preguntar (un sol intent), i si ja hi és tot, només queda «Torna a la Maryam». */
(function () {
  "use strict";
  /* ── Pure part (tests/preguntes.test.js): no DOM ── */
  /* An order of 0..n-1 that depends only on `llavor` (FNV-1a, then a xorshift-multiply Fisher–Yates): the same
     opening (token) always shows the same questions in the same order, with the options in the same order. */
  function barreja(n, llavor) {
    var h = 2166136261;
    for (var k = 0; k < llavor.length; k++) { h ^= llavor.charCodeAt(k); h = Math.imul(h, 16777619); }
    var a = []; for (var j = 0; j < n; j++) a.push(j);
    for (var m = n - 1; m > 0; m--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; var r = h % (m + 1); var x = a[m]; a[m] = a[r]; a[r] = x; }
    return a;
  }
  var ETIQUETA = /^[A-Z][A-Z0-9_]{0,39}$/;
  /* The address's parameters → { tk, full, ids } (ids: the n chosen, in the listed order), or null. */
  function llegeixParams(search) {
    var q = new URLSearchParams(search);
    var tk = q.get("guia"), full = q.get("f");
    var ids = (q.get("ids") || "").split(",").filter(function (x) { return /^[\w.-]{1,40}$/.test(x); }).slice(0, 40);
    if (!/^[0-9A-Z]{8}$/.test(tk || "") || !/^([1-9]|1[0-2])$/.test(full || "") || !ids.length) return null;
    /* &n=K: K of the listed ids (a topic lists the level's candidates; the token picks which). At most 5. */
    var n = Math.min(5, /^[1-5]$/.test(q.get("n") || "") ? +q.get("n") : ids.length);
    if (ids.length > n) ids = barreja(ids.length, tk + "ids").slice(0, n).sort(function (a, b) { return a - b; }).map(function (k) { return ids[k]; });
    return { tk: tk, full: full, ids: ids };
  }
  /* One answered question, as Maryam reads it: one attempt, never help; the chosen option's error tag if wrong. */
  function resposta(id, clau, k, segons) {
    var be = k === clau.ok;
    var p = { encert: be, intents: 1, ajuda: false, segons: Math.max(0, Math.min(86400, Math.round(segons))), id: id };
    var err = !be && clau.err && clau.err[k];
    if (err && ETIQUETA.test(err)) p.errors = [err];
    return p;
  }
  window.RE_PREGUNTES = { barreja: barreja, llegeixParams: llegeixParams, resposta: resposta };
  if (typeof document === "undefined") return;

  /* ── The page ── */
  var $ = function (id) { return document.getElementById(id); };
  var P = llegeixParams(location.search);
  if (!P) {
    $("main").innerHTML = '<p class="cimera">Aquesta pàgina només s\'obre des de la Maryam.</p><a class="btn" href="index.html">Repàs de Matemàtiques</a>';
    return;
  }
  var TK = P.tk, FULL = P.full, IDS = P.ids;
  var MIRALL = "step-quiz.github.io";
  var DESTI = location.hostname === MIRALL ? "https://step-quiz.github.io/guia/" : "https://guia.step-quiz.net/";
  var t0 = Date.now(), fets = [], i = 0, items = {}, tPregunta = 0;

  /* El temps visible i les pauses d'un minut o més sense tocar res (la regla de la Maryam). */
  var vis = 0, des = document.visibilityState === "visible" ? Date.now() : null, toc = Date.now(), pauses = [];
  function apunta(t) { var p = Math.round((t - toc) / 1000); if (p >= 60 && pauses.length < 1000) pauses.push(p); }
  ["pointerdown", "keydown", "touchstart", "wheel"].forEach(function (e) {
    document.addEventListener(e, function () { if (des !== null) { apunta(Date.now()); toc = Date.now(); } }, { capture: true, passive: true });
  });
  document.addEventListener("visibilitychange", function () {
    var t = Date.now();
    if (document.visibilityState === "visible") { if (des === null) { des = t; toc = t; } }
    else if (des !== null) { vis += (t - des) / 1000; apunta(t); des = null; }
  });
  function rellotge() {
    var t = Date.now(), v = vis, ps = pauses.slice();
    if (des !== null) { v += (t - des) / 1000; var p = Math.round((t - toc) / 1000); if (p >= 60) ps.push(p); }
    return { visible: Math.round(v), pauses: ps };
  }

  var CLAU = "repas-eso:preguntes";
  function desa() {
    var r = rellotge();
    try {
      localStorage.setItem(CLAU, JSON.stringify({ tk: TK, t0: t0, vis: r.visible, pauses: r.pauses, fets: fets }));
    } catch (e) { /* ple o bloquejat */ }
  }
  (function () {
    var d;
    try { d = JSON.parse(localStorage.getItem(CLAU)); } catch (e) { d = null; }
    if (!d || d.tk !== TK || !Array.isArray(d.fets)) return;
    t0 = d.t0 || t0; vis = d.vis || 0; pauses = d.pauses || []; fets = d.fets;
  })();

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function pinta() {
    var id = IDS[i], it = items[id];
    if (!it) { seguent(); return; }
    tPregunta = Date.now();
    $("compte").textContent = (i + 1) + " de " + IDS.length;
    $("encap").textContent = it.encapcalament || "";
    $("enunciat").textContent = it.enunciat || "";
    var fig = $("figura");
    if (it.figura) { fig.innerHTML = it.figura; fig.hidden = false; } else { fig.hidden = true; fig.innerHTML = ""; }
    var ordre = barreja((it.opcions || []).length, TK + id);
    $("opcions").innerHTML = ordre.map(function (k, n) {
      return '<button type="button" class="opcio" data-k="' + k + '"><span class="lletra">' + "ABCD".charAt(n) +
        '</span><span>' + esc(it.opcions[k]) + "</span></button>";
    }).join("");
    $("veredicte").innerHTML = "";
    $("seguent").hidden = true;
    RE.mat($("main"));
  }

  $("opcions").addEventListener("click", function (ev) {
    var b = ev.target.closest(".opcio");
    if (!b || $("opcions").dataset.fet === "1") return;
    $("opcions").dataset.fet = "1";
    var id = IDS[i], it = items[id], c = RE.clau(it), k = +b.dataset.k, be = k === c.ok;
    fets.push(resposta(id, c, k, (Date.now() - tPregunta) / 1000));
    desa();
    Array.prototype.forEach.call($("opcions").children, function (o) {
      o.disabled = true;
      if (+o.dataset.k === c.ok) o.classList.add("bona");
    });
    if (!be) b.classList.add("dolenta");
    var diag = !be && c.diag && c.diag[k] ? c.diag[k] : "";
    $("veredicte").innerHTML = "<p><b>" + (be ? "Ben fet!" : "No és aquesta.") + "</b></p>" + (diag ? "<p>" + esc(diag) + "</p>" : "");
    RE.mat($("veredicte"));
    var b2 = $("seguent");
    b2.textContent = i + 1 < IDS.length ? "Següent" : "Torna a la Maryam";
    b2.hidden = false;
    b2.focus();
  });

  function torna() {
    var r = rellotge();
    var dades = { tk: TK, act: "preguntes", durada: Math.max(0, Math.min(86400, Math.round((Date.now() - t0) / 1000))),
      visible: r.visible, pauses: r.pauses, preguntes: fets };
    var bytes = unescape(encodeURIComponent(JSON.stringify(dades)));
    location.href = DESTI + "#r1.repas." + btoa(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function seguent() {
    $("opcions").dataset.fet = "";
    i++;
    if (i >= IDS.length) torna(); else pinta();
  }
  $("seguent").addEventListener("click", seguent);

  /* Per la primera sense respondre (de les desades, les que són el principi d'aquestes preguntes) */
  function comenca() {
    while (i < IDS.length && fets[i] && fets[i].id === IDS[i]) i++;
    fets = fets.slice(0, i);
    if (i < IDS.length) { pinta(); return; }
    $("enunciat").textContent = "Ja està, gràcies!";
    $("seguent").textContent = "Torna a la Maryam";
    $("seguent").hidden = false;
  }

  /* Les dades: l'índex del full i els blocs que tenen alguna de les preguntes (com practica.html). */
  function carrega(src, fet) {
    var s = document.createElement("script");
    s.src = src; s.onload = fet;
    s.onerror = function () { $("main").innerHTML = '<p class="cimera">No s\'han pogut carregar les preguntes.</p>'; };
    document.head.appendChild(s);
  }
  carrega("data/full" + FULL + "-index.js", function () {
    var I = window.FULL_INDEX;
    var blocs = ((I && I.blocs) || []).filter(function (b) { return IDS.some(function (id) { return b.items.indexOf(id) >= 0; }); });
    var falten = blocs.length;
    if (!falten) { $("main").innerHTML = '<p class="cimera">Aquestes preguntes no hi són.</p>'; return; }
    blocs.forEach(function (b) {
      carrega("data/full" + FULL + "-" + b.id + ".js", function () {
        ((window.FULL && window.FULL.items) || []).forEach(function (it) { if (IDS.indexOf(it.id) >= 0) items[it.id] = it; });
        if (--falten === 0) { IDS = IDS.filter(function (id) { return items[id]; }); comenca(); }
      });
    });
  });
})();
