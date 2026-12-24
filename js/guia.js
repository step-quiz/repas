/* guia.js — «Torna a la Maryam» (guia.step-quiz.net).

   La Maryam obre un bloc d'un full amb la seva adreça més `&guia=<testimoni>`
   (8 caràcters 0-9 A-Z), per exemple
     full.html?full=5&bloc=primer_grau&guia=ABCD2345
   Aquí es desa aquella obertura (testimoni, hora, full, bloc) al localStorage
   d'aquest web ("repas-eso:guia"), perquè l'alumne passa del full a cada
   exercici i l'adreça dels exercicis ja no porta `guia`. Mentre dura (com a
   molt MAX_HORES; si la Maryam la torna a obrir més tard, continua amb el que
   ja s'hi havia fet), cada pàgina d'aquell full mostra un botó fix
   «Torna a la Maryam · N fets».

   El botó porta la mateixa pestanya a
     https://guia.step-quiz.net/#r1.repas.<base64url del JSON>
   (a les còpies de GitHub, https://step-quiz.github.io/guia/#r1.repas.…: destiDe)
   amb el que la Maryam espera (guia/ARCHITECTURE.md §7.2):
     tk, act ("full5.primer_grau"), durada, visible, pauses,
     preguntes: un element per cada exercici del bloc respost des de
       l'obertura, tal com el desa el registre (nucli.js): net → 1 intent;
       pista → 1 intent amb ajuda; segon → 2 intents; fallat → encert fals.
       Un exercici que ja estava fet abans es torna a fer de nou i també hi
       compta (`refets`, a l'obertura; al registre no canvia res).
       Per a l'analitzador de la Maryam (no per decidir), cada pregunta porta
       també, si n'hi ha: `pistes` (quantes ha obert), `opcions` (ha demanat
       «Mostra'm les opcions») i `resolucio` (ha obert la resolució durant
       aquesta obertura; es desa a l'obertura, no al registre).
   Quan la Maryam respon que ja té el resultat, l'obertura s'esborra. Si s'hi torna per l'adreça, ningú no pot dir si
   ha arribat (la xarxa pot fallar just llavors): l'obertura només queda marcada (`ob.tornada`), el botó ja no surt, i
   si la Maryam torna a obrir l'activitat amb el mateix testimoni, o l'alumne prem «Enrere», continua amb tot el que
   s'hi havia fet (24/12/2026).

   El rellotge (temps visible i pauses de 60 s o més sense tocar res, com a
   molt 1.000) és la mateixa regla que guia/js/io/rellotge.js: ho comprova
   tests/contracte-guia.test.js amb els casos de prova de la guia. Cada
   càrrega de pàgina hi desa el seu tros (`pag[<id de la càrrega>]`), i el
   total és la suma: passar d'una pàgina a una altra no compta dues vegades.

   Els problemes triats (19/12/2026, revisió «Coherència de tots els temes» de la Maryam, E2 i P2): amb
   `&ids=91,92,94` a més de `guia`, la Maryam tria quins exercicis del bloc es fan (`ob.tria`). Llavors només
   compten aquests (els fets i el retorn), full.html els destaca dins del bloc (hub.js) i «Següent» i
   «Anterior» de practica.html passen només per ells (practica.js). Quan l'obre la Maryam, full.html va
   directament al primer exercici pendent del que ha demanat (hub.js). Sense `guia`, `ids` no fa res.

   Sense `guia` a l'adreça i sense obertura desada, aquest fitxer no fa res: ni
   el registre ni el codi de verificació no en saben res. */
window.RE_GUIA = (function () {
  "use strict";

  var CLAU = "repas-eso:guia";
  /* A quina Maryam es torna (13/12/2026): quan Cloudflare no serveix step-quiz.net, el David fa servir les còpies
     de GitHub Pages (step-quiz.github.io/repas/, /guia/…). Un full torna sempre a la Maryam del seu propi domini:
     des de step-quiz.github.io, a step-quiz.github.io/guia/; si no, a guia.step-quiz.net. Res més. */
  var MIRALL = "step-quiz.github.io";
  function destiDe(host) { return host === MIRALL ? "https://step-quiz.github.io/guia/" : "https://guia.step-quiz.net/"; }
  function origenDe(host) { return host === MIRALL ? "https://step-quiz.github.io" : "https://guia.step-quiz.net"; }
  var HOST = typeof location !== "undefined" && location ? location.hostname : "";
  var DESTI = destiDe(HOST);
  var ORIGEN_GUIA = origenDe(HOST);
  var ESPERA_ACK = 1500;       // ms: sense resposta de la Maryam, es torna per l'adreça
  var PAUSA_MIN = 60;          // s: una pausa és un tram visible sense tocar res d'1 minut o més
  var MAX_HORES = 3;           // una obertura caduca: l'endemà el botó ja no hi és, si no la torna a obrir la Maryam
  var MAX_DIES = 14;           // el que s'hi havia fet es guarda aquests dies, per si la torna a obrir
  var MAX_PAGINES = 200;
  var MAX_PAUSES = 1000;       // la Maryam rebutja un retorn amb més pauses
  var ETIQUETA = /^[A-Z][A-Z0-9_]{0,39}$/;
  /* La icona de la Maryam: 力 (esforç), la mateixa forma que a guia (js/ui/screen.js): el botó es reconeix d'un
     cop d'ull. Cap tipus de lletra xinesa. */
  var ICONA =
    '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false" style="flex:none">' +
    '<circle cx="12" cy="12" r="11" fill="#fff" stroke="#111014" stroke-width="1.5"/>' +
    '<path d="M5.5 8.7H17.6V16.3Q17.6 19.6 14.2 19M11.4 4.2V9.8Q10.9 15.9 5 19.2" fill="none" stroke="#6D28D9" ' +
    'stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function testimoniValid(t) { return typeof t === "string" && /^[0-9A-Z]{8}$/.test(t); }
  function enter(x) { return Math.max(0, Math.min(86400, Math.round(+x || 0))); }

  /* ── el rellotge d'una pàgina (pur: `ara` en ms) ──────────────────────── */
  function creaRellotge(ara, visible) {
    var vis = 0, pauses = [], des = visible ? ara : null, toc = ara;
    /* Es comparen els segons arrodonits: 59,5 s és una pausa de 60, com a la Maryam. */
    function pausa(t) { return Math.round((t - toc) / 1000); }
    function apunta(t) {
      if (pausa(t) >= PAUSA_MIN && pauses.length < MAX_PAUSES) pauses.push(pausa(t));
    }
    function tancaTram(t) {
      if (des === null) return;
      vis += (t - des) / 1000;
      apunta(t);
      des = null;
    }
    return {
      toca: function (t) {
        if (des === null) return;
        apunta(t);
        toc = t;
      },
      visible: function (t, si) {
        if (si && des === null) { des = t; toc = t; } else if (!si) tancaTram(t);
      },
      foto: function (t) {
        var v = vis, ps = pauses.slice();
        if (des !== null) {
          v += (t - des) / 1000;
          if (pausa(t) >= PAUSA_MIN && ps.length < MAX_PAUSES) ps.push(pausa(t));
        }
        return { visible: Math.round(v), pauses: ps };
      }
    };
  }

  /* ── què es porta a la Maryam (pur) ───────────────────────────────────── */
  function pregunta(id, it, vistes) {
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
    if ((it.npis || 0) > 0) p.pistes = Math.min(20, Math.round(it.npis));
    if (it.opc) p.opcions = true;
    if (vistes && vistes.indexOf(id) >= 0) p.resolucio = true;
    return p;
  }

  /* Si l'exercici s'ha respost per primer cop a partir de `t0` (no abans, ni importat d'un codi). */
  function primerCop(it, t0) { return !!(it && it.tf && it.tf >= t0 && !it.imp); }

  /* Els exercicis de `ids` (o tots, si és null) respostos a partir de `t0`, en l'ordre en què es van respondre: els
     d'aquest primer cop, tal com els desa el registre, i els que ja estaven respostos d'abans i s'han tornat a fer en
     aquesta obertura (`refets`: ob.refets, amb els mateixos camps). */
  function preguntes(items, ids, t0, vistes, refets) {
    items = items || {}; refets = refets || {};
    function de(id) {
      if (primerCop(items[id], t0)) return items[id];
      var r = refets[id];
      if (!r || !r.tf) return null;
      var seg = ((items[id] || {}).tact || 0) - (r.tact0 || 0);
      return Object.assign({}, r, { tact: seg > 0 ? seg : 0 });
    }
    var tots = Object.keys(items).concat(Object.keys(refets).filter(function (id) { return !items[id]; }));
    var llista = (ids || tots).filter(de);
    llista.sort(function (a, b) { return de(a).tf - de(b).tf; });
    return llista.map(function (id) { return pregunta(id, de(id), vistes); })
      .filter(Boolean).slice(0, 100);
  }

  /* El primer exercici que toca fer: el primer sense resoldre (ni al registre ni en aquesta obertura); si tots ho
     estan, el primer que encara no s'ha fet en aquesta obertura; si no, el primer. `fets`: els ids d'aquesta obertura. */
  function pendent(items, ids, fets) {
    var nous = ids.filter(function (id) { return fets.indexOf(id) < 0; });
    var senseResoldre = nous.filter(function (id) {
      var e = ((items || {})[id] || {}).estat;
      return e !== "net" && e !== "pista" && e !== "segon";
    });
    return senseResoldre[0] || nous[0] || ids[0];
  }

  function sumaPagines(pag) {
    var v = 0, ps = [];
    Object.keys(pag || {}).forEach(function (k) {
      v += pag[k].visible || 0;
      ps = ps.concat(pag[k].pauses || []);
    });
    return { visible: enter(v), pauses: ps.slice(0, MAX_PAUSES).map(enter) };
  }

  function base64url(text) {
    var bytes = unescape(encodeURIComponent(text));      // UTF-8, un caràcter per byte
    return btoa(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  /* El que porta l'adreça després de «#r1.»; també és el que s'envia per missatge (millora C). */
  function textRetorn(dades) { return "repas." + base64url(JSON.stringify(dades)); }
  function adrecaRetorn(dades) { return DESTI + "#r1." + textRetorn(dades); }

  function dadesRetorn(ob, items, ara) {
    var t = sumaPagines(ob.pag);
    return {
      tk: ob.tk,
      act: "full" + ob.full + (ob.bloc ? "." + ob.bloc : ""),
      durada: enter((ara - ob.t0) / 1000),
      visible: t.visible,
      pauses: t.pauses,
      preguntes: preguntes(items, ob.ids, ob.t0, ob.res, ob.refets)
    };
  }

  /* L'obertura que diu l'adreça: { tk, full, bloc, tria } o null (tria: els exercicis de `ids`, o null). */
  function obertura(search) {
    var q = new URLSearchParams(search || "");
    var tk = q.get("guia"), full = q.get("full"), bloc = q.get("bloc");
    if (!testimoniValid(tk) || !/^([1-9]|1[0-2])$/.test(full || "")) return null;
    var tria = (q.get("ids") || "").split(",").filter(function (x) { return /^[\w]{1,8}$/.test(x); }).slice(0, 60);
    return { tk: tk, full: +full, bloc: /^[\w-]{1,40}$/.test(bloc || "") ? bloc : null, tria: tria.length ? tria : null };
  }

  /* Els exercicis d'un bloc (o de tot el full, sense bloc) que compten; amb tria, els triats que són al full, en
     l'ordre de la tria (de qualsevol bloc: la Maryam hi pot afegir un problema d'un altre bloc, com el 128a dels
     triangles als problemes del full 7); D: les dades del full (window.FULL) o el seu índex (window.FULL_INDEX). */
  function delBloc(D, bloc, tria) {
    if (!D || !D.blocs) return null;
    if (tria) bloc = null;
    var tots = bloc
      ? ((D.blocs.filter(function (x) { return x.id === bloc; })[0] || {}).items || null)
      : D.blocs.reduce(function (a, b) { return a.concat(b.items || []); }, []);
    if (!tots) return null;
    tots = tots.map(function (x) { return typeof x === "string" ? x : x.id; });
    return tria ? tria.filter(function (id) { return tots.indexOf(id) >= 0; }) : tots;
  }

  var pur = {
    testimoniValid: testimoniValid, creaRellotge: creaRellotge, pregunta: pregunta,
    preguntes: preguntes, pendent: pendent, sumaPagines: sumaPagines, base64url: base64url,
    adrecaRetorn: adrecaRetorn, textRetorn: textRetorn, dadesRetorn: dadesRetorn, obertura: obertura, delBloc: delBloc,
    tria: function () { return null; }, activa: function () { return false; }, refet: function () { return null; },
    ORIGEN_GUIA: ORIGEN_GUIA, destiDe: destiDe, origenDe: origenDe,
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
  /* Si la pàgina s'ha obert amb «Enrere» (o «Endavant») del navegador */
  function ambEnrere() {
    try { return performance.getEntriesByType("navigation")[0].type === "back_forward"; } catch (e) { return false; }
  }

  var ara = Date.now();
  var nova = obertura(location.search);
  var ob = llegeix();
  if (nova && !(ob && ob.tk === nova.tk)) {
    ob = { tk: nova.tk, t0: ara, full: nova.full, bloc: nova.bloc, tria: nova.tria, ids: null, pag: {} };
    desa(ob);
  } else if (nova && ara - (ob.renovada || ob.t0) > MAX_HORES * 3600 * 1000) {
    /* La mateixa obertura, caducada, que la Maryam torna a obrir («Torna a obrir l'activitat»): segueix amb el que ja
       s'hi havia fet (t0 no canvia). */
    ob.renovada = ara;
    desa(ob);
  }
  if (ob && ob.tornada && (nova || ambEnrere())) { delete ob.tornada; desa(ob); }
  var quan = ob ? ob.renovada || ob.t0 : 0;
  if (!ob || !testimoniValid(ob.tk) || ara - quan > MAX_HORES * 3600 * 1000) {
    if (ob && !(ara - quan < MAX_DIES * 24 * 3600 * 1000)) esborra();
    return pur;
  }
  var fullAqui = new URLSearchParams(location.search).get("full") || "1";
  if (+fullAqui !== +ob.full || ob.tornada) return pur;      // un altre full, o ja s'ha tornat: aquí no hi ha botó

  /* Els exercicis que la Maryam ha triat d'aquest full (&ids=), amb el bloc: { bloc, ids } o null */
  pur.tria = function () {
    var ids = ob.tria && delBloc(window.FULL || window.FULL_INDEX, ob.bloc, ob.tria);
    return ids && ids.length ? { bloc: ob.bloc, ids: ids } : null;
  };

  /* Amb la Maryam, el codi propi de repas no hi surt (css/estil.css): l'analitzador de la Maryam no el pot llegir. */
  document.documentElement.classList.add("amb-maryam");
  pur.activa = function () { return true; };
  pur.nova = !!nova;                           // l'adreça porta &guia=: ve de la Maryam ara mateix
  pur.bloc = ob.bloc;
  pur.fets = function (nomesBe) {              // els ids fets en aquesta obertura (o només els que han sortit)
    return preguntes(items(), ob.ids, ob.t0, null, ob.refets)
      .filter(function (p) { return !nomesBe || p.encert; }).map(function (p) { return p.id; });
  };
  pur.primer = function (ids) { return pendent(items(), ids, pur.fets()); };

  /* Un exercici que ja estava respost abans d'aquesta obertura (o importat d'un codi) es torna a fer de nou: dos
     intents, pistes i opcions compten per a la Maryam. El registre de repas segueix la seva regla i no se n'assabenta. */
  pur.refet = function (id) {
    var it = items()[id];
    if (!it || !it.estat || it.estat === "vist" || primerCop(it, ob.t0)) return null;
    if (ob.ids && ob.ids.indexOf(id) < 0) return null;
    function canvia(fn) {
      var actual = llegeix();
      if (actual && actual.tk === ob.tk) ob = actual;
      ob.refets = ob.refets || {};
      var r = ob.refets[id] = ob.refets[id] || { tact0: it.tact || 0 };
      fn(r);
      desa(ob);
      return r;
    }
    return {
      dades: canvia(function () {}),
      pista: function (n) { return canvia(function (r) { r.npis = Math.max(r.npis || 0, n); }).npis; },
      opcions: function () { canvia(function (r) { r.opc = 1; }); },
      intent: function (encert, etiqueta) {
        var r = canvia(function (r) {
          r.nint = (r.nint || 0) + 1;
          if (etiqueta) r.errs = (r.errs || []).concat(etiqueta).slice(-12);
          r.estat = window.RE.estatDe(r.nint, r.npis || 0, encert);
          r.tancat = encert || r.nint >= 2 ? 1 : 0;
          if (!r.tf) r.tf = Date.now();
        });
        pinta();
        return { estat: r.estat, repas: false, tancat: !!r.tancat };
      }
    };
  };

  var pagina = ara.toString(36) + Math.random().toString(36).slice(2, 6);
  var rellotge = creaRellotge(ara, !document.hidden);
  var boto = null;

  /* Els exercicis del bloc, de les dades del full (full.html) o del seu índex (practica.html). */
  function idsDelBloc() {
    var D = window.FULL || window.FULL_INDEX;
    if (!D || +D.full !== +ob.full) return null;
    return delBloc(D, ob.bloc, ob.tria || null);
  }

  function apunta() {
    var actual = llegeix();
    if (!actual || actual.tk !== ob.tk || actual.tornada) return false;     // ja s'ha tornat, o una altra obertura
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

  /* «Mostra la resolució» (practica.html, #veure) d'aquest exercici: s'apunta a l'obertura. */
  document.addEventListener("click", function (e) {
    if (!e.target || !e.target.closest || !e.target.closest("#veure")) return;
    var q = new URLSearchParams(location.search).get("q");
    var actual = llegeix();
    if (!q || !actual || actual.tk !== ob.tk) return;
    actual.res = actual.res || [];
    if (actual.res.indexOf(q) < 0 && actual.res.length < 200) actual.res.push(q);
    desa(actual);
    ob = actual;
  }, true);

  function pinta() {
    if (!boto || boto.disabled) return;          // ja s'està tornant (o ja s'ha tornat)
    var n = preguntes(items(), ob.ids, ob.t0, null, ob.refets).length;
    boto.innerHTML = ICONA + "<span>Torna a la Maryam · " + n + (n === 1 ? " fet" : " fets") + "</span>";
  }

  /* «Torna a la Maryam». Si la pestanya de la Maryam que ha obert aquesta encara hi és (window.opener), li envia
     el resultat per missatge; quan ella respon que l'ha rebut, aquesta pestanya es tanca (o, si el navegador no ho
     deixa perquè s'hi ha navegat, diu que ja es pot tancar). Sense resposta en 1,5 s, o sense la Maryam, torna per
     l'adreça #r1 com abans: el pla B, que només marca l'obertura (a dalt, «ob.tornada»). */
  function perAdreca(adreca) {
    ob.tornada = Date.now();
    desa(ob);
    location.href = adreca;
  }

  function torna() {
    if (!apunta()) { if (boto) boto.remove(); return; }
    var dades = dadesRetorn(ob, items(), Date.now());
    var adreca = adrecaRetorn(dades);
    var op = window.opener;
    if (!op || op.closed) { perAdreca(adreca); return; }
    boto.disabled = true;
    var fet = false;
    function escolta(e) {
      if (e.origin !== ORIGEN_GUIA || !e.data || e.data.tipus !== "guia-ack" || e.data.tk !== dades.tk) return;
      fet = true;
      window.removeEventListener("message", escolta);
      esborra();
      window.close();
      setTimeout(function () {
        if (window.closed || !boto) return;
        boto.textContent = "La Maryam ja té la informació: pots tancar aquesta pestanya";
        boto.className = "re-maryam re-maryam-fet";
      }, 300);
    }
    window.addEventListener("message", escolta);
    try {
      op.postMessage({ tipus: "guia-retorn", r1: textRetorn(dades) }, ORIGEN_GUIA);
    } catch (e) {
      window.removeEventListener("message", escolta);
      perAdreca(adreca); return;
    }
    setTimeout(function () {
      if (fet) return;
      window.removeEventListener("message", escolta);
      perAdreca(adreca);
    }, ESPERA_ACK);
  }

  /* «Enrere» sense que el navegador torni a carregar la pàgina: el botó torna a servir. */
  window.addEventListener("pageshow", function (e) {
    var actual = e.persisted && llegeix();
    if (!actual || actual.tk !== ob.tk || !actual.tornada || !boto) return;
    delete actual.tornada;
    ob = actual;
    desa(ob);
    if (!boto.isConnected) document.body.appendChild(boto);
    boto.disabled = false;
    pinta();
  });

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
      "display:inline-flex;align-items:center;gap:10px;" +
      "color:#fff;background:#6D28D9;border:5px solid #FACC15;border-radius:999px;padding:.55rem 1.2rem .55rem .6rem;" +
      "box-shadow:0 4px 14px rgba(0,0,0,.18);cursor:pointer}" +
      ".re-maryam:hover{background:#5B21B6}.re-maryam:disabled{cursor:default}" +
      ".re-maryam-fet{background:#fff;color:#111;cursor:default}.re-maryam:focus-visible{outline:3px solid #111;outline-offset:3px}" +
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
    setInterval(function () {
      if (boto && boto.disabled) return;
      if (apunta()) pinta(); else if (boto) boto.remove();
    }, 5000);
  }
  if (document.body) munta(); else document.addEventListener("DOMContentLoaded", munta);

  return pur;
})();
