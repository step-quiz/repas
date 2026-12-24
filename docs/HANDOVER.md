# HANDOVER — arquitectura de `repas-eso`

Document per a qui hagi de continuar aquest projecte, humà o agent. Explica
com està muntat el lloc i on s'ha de tocar cada cosa. Per a l'orientació
general llegiu primer el `README.md`; per a escriure el contingut d'un full
nou, `AUTHORING-GUIDE.md`.

Tot el que hi ha aquí descriu el comportament actual del codi. Abans de
confiar en qualsevol fragment, contrasteu-lo amb el fitxer real: el codi és
la font de veritat, això n'és el comentari.

---

## 1. Les tres capes

**Capa de contingut (Python, `tools/`).** No s'executa mai al navegador.
Converteix el material font en bancs de preguntes de tria múltiple amb
resposta, distractors diagnòstics, pistes i resolució. Sortida: els
`data/fullN.js` i els `revisio/REVISIO-fullN.html`.

**Capa de pràctica (JS, els tres nivells).** El lloc "normal": tria de full,
tria de bloc o exercici, i el cicle de resposta. Desa el progrés per full a
`localStorage`.

**Capa de tutor (JS, test + itinerari).** Viu a sobre de tota l'oferta. No
duplica res de la capa de pràctica: llegeix el mateix banc de preguntes i
consulta el mateix progrés.

---

## 2. Inventari i correspondència amb el material font

El material original són 259 exercicis, transcrits a un paquet LaTeX de 13
fitxers `enunciats/imN.tex` (enunciats) i 13 `enunciats/r-imN.tex`
(resolucions desenvolupades). El lloc en fa **12 fulls**, perquè el Full 5
recull dos fitxers font. Això fa que, a partir del Full 6, el número del full
vagi un per sota del número de fitxer:

| Full | Tema | Font | Exercicis | De la font | Nous | Total |
|---|---|---|---|---:|---:|---:|
| 1 | Nombres enters, fraccions i decimals | `im1.tex` | 1–34 | 144 | — | 150 |
| 2 | Potències | `im2.tex` | 35–46 | 89 | — | 93 |
| 3 | Successions i progressions | `im3.tex` | 47–61 | 56 | — | 60 |
| 4 | Polinomis | `im4.tex` | 62–74 | 71 | — | 75 |
| 5 | Equacions i sistemes | `im5.tex` + `im6.tex` | 75–100 | 99 | — | 107 |
| 6 | Proporcionalitat i percentatges | `im7.tex` | 101–118 | 48 | +27 | 54 |
| 7 | Teorema de Pitàgores. Àrees | `im8.tex` | 119–151 | 62 | — | 64 |
| 8 | Teorema de Tales. Semblança | `im9.tex` | 152–169 | 59 | +27 | 69 |
| 9 | Cossos geomètrics. Àrea i volum | `im10.tex` | 170–199 | 52 | +4 | 58 |
| 10 | Funcions | `im11.tex` | 200–217 | 85 | +28 | 91 |
| 11 | Estadística | `im12.tex` | 218–235 | 91 | +39 | 101 |
| 12 | Combinatòria i probabilitat | `im13.tex` | 236–259, 305–320 | 95 | +28 | 107 |

**Aquesta taula és normativa.** Està repetida al capdamunt de `js/inici.js`
perquè qui hi arribi primer la trobi sense buscar-la.

Les tres últimes columnes compten coses diferents i per això no coincideixen
amb un sol número: **de la font** són els ítems transcrits del material de
partida, **nous** els que s'han escrit per tapar buits (§3.3bis) i **total**
el que hi ha ara a `data/fullN.js`. El `README.md` dona només el total, que és
el que li interessa a qui fa servir el lloc. Si algun dia les dues taules
deixen de quadrar, la de veritat és aquesta i el total el diu `data/`.

### 2.1 Exercicis sense cap pregunta

Onze dels 259 exercicis no han generat cap ítem, sempre pel mateix motiu: la
resposta depèn d'una figura que el text no descriu amb prou precisió, i
inventar-se una lectura seria pitjor que ometre'l. El criteri és descartar
l'exercici o l'apartat **sencer**, mai a mitges.

| Full | Exercicis | Motiu |
|---|---|---|
| 7 | 139, 145a/b/d | disposició de la figura indeterminada |
| 8 | 152d/g/h, 157 | mesures no localitzables; el 157 demana amidar el dibuix amb un regle |
| 9 | 170f–j, 178, 192, 194, 195b/d/g | figures 3D amb mesures superposades |
| 10 | 204, 205, 210, 211, 213 | cal dibuixar, o identificar una gràfica numerada dins d'una figura |
| 11 | 233 | gràfic de línies sense valors numèrics |

El docstring de cada `c_<tema>.py` detalla el seu cas concret.

---

## 3. La capa de contingut

### 3.1 `tools/lib.py` — el motor

Exposa el vocabulari amb què s'escriu un ítem:

```python
Q(id, bloc, encapcalament, enunciat, correcta, distractors,
  pistes=[...], resolucio=[...], nota=None, comentari=None)
D(valor, etiqueta_error, text)   # distractor amb text propi
DT(valor, etiqueta_error, extra="")  # distractor amb el text canònic de TAX
tria(correcta, candidats, n=3)   # tria candidats sense col·lisions
ev("1/3 + 2/5")                  # avaluació exacta -> Fraction
banc()                           # tots els ítems registrats al procés
```

`TAX` és el catàleg d'errors: un diccionari d'etiqueta → explicació del
malentès. Les etiquetes es descriuen en `SCREAMING_SNAKE_CASE` i anomenen el
**malentès**, no el símptoma (`RUFFINI_SIGNE_ARREL`, no `ERROR_66B`), perquè
la mateixa etiqueta es reutilitza a molts ítems i s'hi agrega per bloc.

El text de `TAX` no és documentació morta: `build.py` l'emet a `data/fullN.js`
(clau `errors`, només les etiquetes que el full fa servir). Ha de ser
**genèric i sense números concrets** —descriu el malentès, no un exercici—
mentre que el text del `D()` sí que ha de parlar dels números de l'ítem.
Avui l'alumne no el veu: el panell «els errors que repeteixes» es va treure de
`full.html` a posta, i `hub.js` (`pintaErrors`) en guarda la lògica per si
torna. L'**etiqueta** sí que treballa: el codi porta les tres més repetides
(les llegeix l'analitzador) i cada resposta que torna a la Maryam porta la seva.

Cada `Q()` passa per `_valida()`, que imposa aquestes regles sense excepció:
exactament 3 distractors; 4 opcions diferents entre si un cop tret l'espai en
blanc; cap distractor sense text de retroacció; com a mínim una pista i un pas
de resolució; una dificultat dins de l'escala; i cap referència a la font o a
feina pendent dins de la `nota` visible (això va a `nota_interna`, que només
surt al `REVISIO`); i que la `nota`, que es veu amb l'enunciat, no contingui
la resposta correcta (el que és per llegir un cop resolt va a `comentari`,
que surt amb la resolució). Si una falla, el build s'atura i diu quin ítem és.

### 3.2 `tools/build.py` — el compilador

`python3 build.py N` importa els mòduls del full N segons el registre
`FULLS`, recull `lib.banc()` i escriu les dues sortides. Les respostes
correctes van ofuscades en base64 dins de `data/fullN.js` — no és seguretat,
només evita que es llegeixin a simple vista des del navegador.

Un full per procés, a propòsit: `lib._BANC` és una llista de mòdul, i
importar dos fulls al mateix procés barrejaria els seus ítems.

`mathify()` embolcalla automàticament una opció en `$...$` si, un cop
tretes unes quantes macros conegudes, només queden xifres i signes. **No
reconeix cap lletra**: qualsevol opció amb una variable (`x`, `a_n`, `\sqrt`)
s'ha de lliurar ja delimitada, o la validació final la rebutjarà. Els fulls
amb aquest problema el resolen amb un parell de helpers de renderitzat, un
que retorna la cadena amb `$...$` (per fer-la servir com a opció directa) i
un altre sense (per incrustar-la dins d'un text que ja porta els seus
delimitadors); vegeu `poli_tex()`/`poli_tex_raw()` a `c_polinomis.py` o
`arrel_tex()`/`arrel_tex_raw()` a `c_geometria.py`.

### 3.3 Format de `data/fullN.js`

```js
window.FULL = {
  full: 7,
  titol: "Full 7 — Teorema de Pitàgores. Àrees",
  subtitol: "...",
  blocs: [ { id, titol, descripcio, items: [ids...] }, ... ],
  items: [ { id, bloc, encapcalament, enunciat, opcions: [4], clau, nota? }, ... ]
};
```

`clau` és un blob base64 que `RE.clau(item)` desxifra a
`{ok, err[], diag[], res[], com?}`: índex de la correcta, etiqueta d'error de
cada opció, text de diagnòstic, passos de resolució i, si n'hi ha, el
comentari «Per recordar» que surt amb la resolució. Totes les pàgines llegeixen
`window.FULL`; quin `data/fullN.js` es carrega ho decideix el paràmetre
`?full=N` de la URL, amb un `document.write` síncron just abans de carregar
els controladors (així no hi ha condició de cursa entre les dades i el codi
que les pinta). Si el fitxer no existeix, l'`onerror` mostra un avís i els
controladors surten amb un `if (!window.FULL) return;`.

---

### 3.3bis Contingut nou (Fulls 6, 8, 10, 11 i 12)

Quatre mòduls **no transcriuen res de la font**; són material escrit per tapar
els buits que va detectar l'auditoria:

| Mòdul | Full | Exercicis | Buit que tapa |
|---|---|---|---|
| `c_centralitzacio.py` | 11 | 260–274 | Cap mesura de centralització ni de dispersió |
| `c_percentatges.py` | 6 | 275–284 | El full sencer tenia 21 preguntes |
| `c_escales.py` | 8 | 285–294 | Res sobre com afecta la raó *k* a àrees i volums |
| `c_funcions_prod.py` | 10 | 295–304 | Només 8 de 45 preguntes demanaven construir res |

Un cinquè bloc de contingut nou, 305–320, es va afegir més tard al mòdul
`c_probabilitat.py` que ja existia (a diferència dels quatre de dalt, no és
un fitxer nou: els 236–259 originals de la font hi conviuen amb els 305–320
escrits després), per tapar el buit de probabilitat composta i condicionada
que el full 12 no cobria. Numeració a partir del 305, no del 260, perquè el
260–304 ja estava ocupat pels quatre blocs anteriors.

Tres coses per saber si s'hi torna:

- **Numeració a partir del 260.** Els números 1–259 són els de la font.
  Barrejar-hi material nou faria impossible saber d'on surt cada exercici.
- **L'ordre de codificació ja no lliga l'ordre de presentació.** El codi de
  verificació guarda els estats per POSICIÓ, i al principi això s'aconseguia
  amb una regla de disciplina: el contingut nou anava sempre al final del
  full. La regla es trenca sola quan es recupera un exercici que faltava,
  perquè el 170f va entre el 170e i el 171, no al final. Ara
  `tools/codi-ordre.json` desa l'ordre de CODIFICACIÓ i és **append-only**:
  un exercici nou s'insereix on toca per a l'alumne i s'afegeix al final
  d'aquella llista per al codi. Ho gestiona `build_codi.py` tot sol.
  Conseqüència: els blocs de `codi-taules.js` es donen com a **llista de
  posicions**, no com a rang, perquè en aquest ordre no són contigus.
- **El tutor hi ha d'apuntar.** Els blocs nous no serveixen de res si el test
  inicial no hi porta ningú. S'ha ampliat la llista `blocs` de les proves de
  percentatges, escales, paràboles i estadística; els blocs abastables pel
  tutor passen de 34 a 42.
- **Les llistes de dades estan triades perquè les quatre opcions surtin
  diferents.** A la mitjana, per exemple, la mitjana, la mediana, la suma i la
  "mitjana dels valors diferents" han de donar quatre nombres distints; si no,
  `_valida()` atura la compilació i, pitjor, l'ítem no distingiria l'error que
  vol distingir. Sempre que es pot es reutilitzen els conjunts de dades que ja
  surten al full (els viatges del 222, les talles del 227).

La variància i la desviació típica es calculen dividint per $N$ (les de la
població), que és la convenció de l'ESO. La versió amb $N-1$ no hi surt.

### 3.3ter Figures dels enunciats

El paquet `tools/figures/` genera els SVG i `Q()` els rep amb `figura=`. Van a
`data/fullN.js` com a cadena i els pinta `practica.js` sota l'enunciat; el
`REVISIO` també els mostra.

Es **generen**, no es dibuixen: cada funció rep les mesures i en treu l'SVG.
És el mateix criteri que la resta del projecte —les respostes es calculen, no
s'escriuen— i té el mateix efecte: canviar el costat d'un quadrat de 4 a 10 no
demana redibuixar res.

Cinc regles, i `lib._valida()` atura la compilació si alguna falla:

- **`viewBox` i cap mida fixa a l'etiqueta `<svg>`.** El CSS li dona
  l'amplada. (Els `<rect>` de dins sí que en porten, i la comprovació mira
  només l'etiqueta d'obertura.)
- **`role="img"` i un `<title>` que descrigui la figura amb paraules.**
- **Cap `$` a dins.** KaTeX no entra dins d'un SVG i els dòlars es veurien
  tal qual.
- **`currentColor` als traços** i `--fig-plena` / `--fig-marca` als
  ompliments: la figura hereta el color del text i no cal mantenir dues
  paletes.
- **La figura ACOMPANYA l'enunciat, no el substitueix.** L'enunciat ha de
  continuar dient les mesures perquè l'exercici es pugui resoldre amb un
  lector de pantalla; hi ha una prova que ho comprova.

Les plantilles viuen a `tools/figures/`, un mòdul per tema: `planes.py`
(figures planes), `cossos.py` (`ortoedre`, `cub`, `prisma_regular`,
`piramide_regular`, `tetraedre`, `cilindre`, `con`, `esfera`...),
`semblanca.py` (Tales i figures semblants), `grafics.py` (gràfiques de
funcions), `arbres.py` (diagrames d'arbre i taules de doble entrada) i
`etiquetatge.py` (on es col·loquen les cotes). Abans era un
sol `tools/figures.py`; la còpia vella que hi havia quedat, tapada pel
paquet, s'ha esborrat. Les dels cossos comparteixen convenció —perspectiva cavallera, base
aplanada, arestes del darrere discontínues— perquè el conjunt sembli d'una
peça.

Dues decisions que val la pena mantenir:

- **S'acota el que diu l'enunciat, no el que seria "més complet".** Si
  l'enunciat dona el diàmetre, la figura marca el diàmetre; si dona el radi,
  el radi. Obligar l'alumne a convertir-lo abans de poder llegir el dibuix el
  fa inútil.
- **Mai no es marquen alhora el radi, l'altura i la generatriu d'un con.**
  Amb els tres marcats, Pitàgores queda regalat i l'exercici deixa de ser-ho.

Cobertura actual: **42 dels 47 ítems del Full 9** i els 123a–d del Full 7.
Els cinc del Full 9 que en queden fora són cossos compostos (170e, 182, 196,
198) que necessitarien plantilles d'un sol ús. La resta del Full 7 i els
polígons del 140–144 són la feina pendent.

### 3.4 El codi de verificació

`js/codi.js` conté **el generador i el lector al mateix fitxer**, i això és
deliberat: si viuen separats, tard o d'hora divergeixen, i el símptoma és el
pitjor possible (codis que es llegeixen malament sense que res avisi).
`analitzador-repas.html` no en porta una còpia: `tools/build_analitzador.py`
hi incrusta aquest mateix fitxer.

El format sencer està documentat a la capçalera de `js/codi.js`. Les
decisions que costen més de reconstruir des del codi:

- **El codi és acumulatiu, no una sessió.** Repàs-ESO és treball propi durant
  setmanes; un tiquet per estona obligaria l'alumne a no perdre'n cap. Cada
  codi és la fotografia completa (des de l'últim esborrat) i substitueix
  l'anterior.
- **La nota no hi viatja.** La calcula l'analitzador a partir dels estats i de
  les dates. Aquest és el forat clàssic d'aquests sistemes: si el codi porta
  una nota *i* un detall, i el control només cobreix la nota, es pot retocar
  el detall. Aquí no hi ha dos nombres que puguin contradir-se, i el control
  cobreix tots els caràcters.
- **Una sola nota, calculada en un sol lloc.** És la nota de feina del tram
  (`RE_CODI.notaTram`, a `js/codi.js`) sobre els 20 últims exercicis fets per
  primer cop entre dues dates, i a l'analitzador només la crida
  `calculaTram`. Només es veu a «Full de respostes › Per alumne» i a les
  baixades (XLSX i CSV). Fins a l'octubre de 2026 n'hi havia tres —la mitjana
  de tot el codi (`resum().nota`), la del tram i la qualificació del
  trimestre— i un mateix alumne en podia tenir tres de diferents; `resum()`
  ja no en porta cap. El tram, la feina mínima, el màxim i els valors de cada
  estat són uns únics camps compartits entre «Full de respostes» i el panell
  del mini-examen (`espeja()`), de manera que la taula de notes i els
  exàmens surten sempre del mateix tram.
- **Dos caràcters de control, no un.** La lletra del DNI és una suma mod 23
  per a 8 xifres. Amb càrregues de centenars de caràcters cal (a) pesar per
  posició, o les transposicions no es detecten mai, i (b) un mòdul més gran
  que l'alfabet, o el "0" i la "Z" valen el mateix. Amb mòdul 1021 i pesos,
  es detecten **totes** les substitucions d'un caràcter i **totes** les
  transposicions de dos.
- **`tools/codi-etiquetes.txt` és append-only.** El codi guarda l'ÍNDEX de
  l'etiqueta d'error, no el nom. Reordenar el fitxer fa il·legibles tots els
  codis ja emesos; `build_codi.py` ho vigila.
- **Un sol botó i un sol codi.** El botó és flotant, fix a dalt a la dreta, i
  se'l posa `codi-ui.js` tot sol a qualsevol pàgina que el carregui. Al
  principi hi havia dos panells incrustats (peu del full i peu de la portada)
  que donaven codis d'abast diferent; això obligava l'alumne a decidir quin
  codi tocava i feia que el del full no portés el test inicial, perquè
  `full.html` no carregava `diagnostic-dades.js`. Ara totes les pàgines de
  treball carreguen el mateix bloc de scripts i el codi és sempre el mateix.
- **El volum es veu al costat de la nota, sempre.** L'analitzador té un
  llindar de feina mínima al tram (10, de `js/calendari.js`); per sota, la
  nota es pinta apagada i amb asterisc, perquè no convidi a comparar-la. No es
  posa a zero: la fórmula ja dona poc a qui fa poc (un exercici a la primera,
  un 3,7).
- **L'anàlisi de trimestre viu de la propietat acumulativa.** La resta entre
  dos codis consecutius d'un mateix alumne és la feina feta entremig, amb el
  detall de com li ha anat. Sense això només es podria mesurar l'estat final;
  amb això es mesura el camí. Quatre decisions que costen de reconstruir:
  (a) un enviament només compta com a dia de feina si porta exercicis nous,
  perquè reenviar el mateix codi vint vegades no és constància;
  (b) les dues meitats que es comparen es parteixen per **volum acumulat**, no
  pel calendari, o comparar 40 exercicis amb 4 seria soroll;
  (c) l'encert de la variació s'**estandarditza per dificultat**, perquè si no
  un alumne que passa dels exercicis directes als problemes semblaria que
  empitjora;
  (d) la feina anterior al trimestre no compta: la línia de base és l'últim
  codi anterior al període;
  (e) la línia de base és **acumulativa** —la unió de tot el que s'ha vist—,
  no l'últim codi tot sol. Normalment és el mateix, perquè cada codi conté
  l'anterior. Deixa de ser-ho si l'alumne perd les dades del navegador i torna
  a començar: llavors el seu codi següent en porta menys, i amb una base no
  acumulativa el que repetia es tornava a comptar i el volum sortia inflat.
  L'analitzador detecta la caiguda i l'avisa.
- **L'anàlisi de trimestre ja no dona nota.** Mostra l'activitat (constància,
  volum, encert, pistes, millora) i prou; la nota és només la del tram. Els
  números no es recalculen a cada tecla: hi ha un botó «Accepta i calcula», i
  mentre hi hagi canvis sense aplicar el botó es posa ambre i ho diu. La
  capçalera del resultat repeteix sempre el període i els objectius amb què
  s'han calculat.
- **Qui té codis al full però cap dins del període hi surt amb zero.** Tant al
  trimestre com a la taula de notes del tram: no haver fet res és un zero, no
  una absència de dades, i desaparèixer de la llista no ho diria. Si això li
  passa a tothom al trimestre, l'analitzador avisa que segurament les dates
  estan malament i diu quin rang cobreixen els codis de debò.
- **La nota de feina no compta mai sola.** Mesura volum, no aprenentatge: vint
  exercicis contestats a l'atzar en donen de mitjana un 7,6. El professorat la
  valida sempre amb un examen presencial: si l'examen és de menys de 5, o la
  feina i l'examen es porten més de 3 punts, només compta l'examen. Per això
  no cal endurir la fórmula ni amagar les respostes (vegeu
  `GUIA-PROFESSORAT.md` i `DESPLEGAMENT.md` §1).
- **El tram del mini-examen el tria el professor amb dues dates, i cada tram
  comença de zero.** L'analitzador no té calendari de trams ni setmanes de
  descans: compta qualsevol dia que sigui entre les dues dates. L'endemà de
  l'examen l'alumnat esborra els codis, i l'historial va per (exercici, dia
  del primer intent): un exercici refet més tard és una altra feina, amb el
  resultat nou, i no toca el tram on s'havia fet abans; i si dins del tram
  triat hi és dues vegades, mana la primera (un fallat refet puja, com a molt,
  a segon intent). Un codi enviat tard sí que pot afegir feina a un tram ja
  examinat, si aquella feina té data del tram: mana la data de l'exercici, no
  la de l'enviament. Els codis sense dates (RC1-RC3) no compten:
  abans se'n deduïa la data de la de l'enviament, i la feina d'abans
  d'esborrar inflava el tram. El lloc de l'alumne tampoc no parla de trams:
  el botó Codi diu quants exercicis porta des de l'últim esborrat i quants
  se'n demanen, i ja no hi ha avís de tancament ni setmanes de descans. A
  `js/calendari.js` hi queden la feina demanada (10-20) i unes dates de
  mostra per a l'exemple de l'analitzador i les proves.
- **El format de la data del formulari es detecta sol.** Google exporta la
  marca de temps amb el format del full, que pot ser d/m/Y o m/d/Y, i amb dies
  de l'1 al 12 no es poden distingir: "8/5/2026" tant pot ser el 8 de maig com
  el 5 d'agost. Es resol comparant-ho amb la data que el codi porta a dins
  —entre generar-lo i enviar-lo passen minuts, no mesos— i es decideix per
  majoria per a tot el full. L'analitzador diu quin format ha triat.
- **L'empaquetat és sense pèrdua, per construcció.** Set exercicis de 6 estats
  possibles caben en 4 caràcters base32 perquè $6^7=279{.}936 \le 32^4=1{.}048{.}576$:
  el canvi de base és injectiu i s'ha comprovat exhaustivament sobre les
  279.936 combinacions. La sobrecàrrega respecte del mínim teòric és del 10,5 %,
  que ve de quantitzar en grups de 7; són bits que sobren, no que falten.
  L'enter més gran que es manipula és 279.935, deu ordres de magnitud per sota
  del límit segur de JavaScript.
- **Sí que hi ha pèrdua a tres llocs, tots deliberats i acotats:** l'hora va a
  resolució de 2 minuts, el compte de cada etiqueta d'error topa a 31, i només
  hi van les 3 etiquetes més repetides.
- **La data ocupa 3 caràcters des de la versió RC2.** A l'RC1 n'ocupava 2, i
  això topava als 1024 dies: a partir del 20 de juny de 2028 tots els codis
  haurien dit la mateixa data, en silenci. El lector accepta les dues
  versions, de manera que els codis ja emesos segueixen valent.
- **L'hora té resolució de 2 minuts.** És el que cabia en dos caràcters, i per
  a la comprovació de "quant ha trigat entre generar-lo i enviar-lo" (llindar
  de 30 min) la precisió al minut no aporta res.

## 4. La capa de pràctica

### 4.1 `js/nucli.js` → `window.RE`

```js
RE.llegeix(full) / RE.desa(full, dades) / RE.esborra(full)
RE.apunta(full, id, dades)   // registra el progrés d'un ítem
RE.estat(full, id)           // "" | "vist" | "net" | "pista" | "segon" | "fallat"
RE.clau(item)                // desxifra la clau de respostes
RE.mapa(D, itemsFets)        // pinta el mapa de caselles
RE.mat(el)                   // renderitza matemàtiques amb KaTeX
RE.ETIQ                      // etiqueta d'error -> nom llegible
```

`RE.estat()` és **l'única font de veritat sobre si un exercici està fet**.
Tota la resta del lloc, tutor inclòs, hi pregunta en lloc de portar el seu
propi registre.

El progrés viu a `localStorage["repas-eso:full" + N]`, una clau per full.

**Exercicis a mitges.** `RE.visita(full, id)` (en obrir l'exercici) posa
`vist` si no hi havia res i renova `tvis`; `RE.cronoExercici(full, id)` desa a
`tact` el temps que l'exercici ha estat obert (en segons, pel rellotge i no
només amb la pantalla visible: un mòbil s'apaga sol mentre l'alumne escriu;
màxim 15 min per visita; sense tocar `ts`); `RE.marcaOpcions()` posa
`opc: 1`; `RE.marcaTriada()` desa `tri` (l'opció original triada i no comprovada; `practica.js` la torna a marcar en tornar, i `RE.intent()` l'esborra); `RE.marcaSeguent()` posa `sseg: 1` quan se surt amb «Següent
exercici» (o la fletxa →) sense respondre. `RE.motiuAMitges(it)` dona la
frase que va darrere de «No l'has acabat:», triada pel pas més avançat:
fallat amb un intent > opció triada > opcions > pista > «Següent» > només llegit. `RE.esAMitges(it)` decideix: sense desenllaç i amb `tact >= 40`,
pistes o opcions, o fallat amb un sol intent. `RE.aMitges(full?)` els torna
ordenats per `tvis` (o `ts` per als registres antics); `RE.nomesOberts(full)`
dona els `vist` sense cap senyal. `RE.descartaAMitges()` desa `amd`/`amt`
(quan i quant temps portava); `RE.recuperaAMitges()` ho desfà. La interfície
—la llista de la portada i del full, i el cercador per codi— és a
`js/amitges.js` (`window.RE_MITGES`). Els `vist` que venen d'un codi recuperat
porten `rec`: l'avís de dalt de la portada (`#recuperats`, a `inici.js`,
exposat com a `window.RE_INICI.pintaRecuperats` perquè `codi-ui.js` el
repinti en recuperar) ensenya els 6 primers, té «Mostra'ls tots» i «Ja ho sé,
treu l'avís», que esborra `rec`. Cap d'aquests camps entra al codi de
verificació: `codi.js` només llegeix `estat`, `npis`, `tf`, `rep`, `errs` i
`imp`.

### 4.2 Els controladors

`inici.js` pinta les targetes de full a partir de la taula `FULLS` que porta
a dins; és l'únic lloc del JS on hi ha el títol i el total de preguntes de
cada full escrits a mà.

`hub.js` pinta la pàgina d'un full a partir de `window.FULL`. Amb `?bloc=<id>`
destaca aquell bloc i hi fa scroll. «Continua on ho vas deixar» va a
l'exercici a mitges més recent d'aquell full i, si no n'hi ha, al primer
pendent; si encara no se n'ha obert cap, el botó diu «Comença el full».

`practica.js` porta el cicle de quatre passos. Amb `?origen=itinerari` canvia
**tota** la navegació de sortida —Següent, Anterior i l'enllaç de tornada— cap
a `itinerari.html`; sense el paràmetre es comporta exactament com si el tutor
no existís. Totes les sortides passen per `surt()`, que, si l'exercici és a
mitges i encara no s'ha avisat en aquesta pàgina, mostra `#avis-sortida` en
lloc de marxar.

---

## 5. La capa de tutor

### 5.1 El test inicial: `js/proves-inicials.js`

Les preguntes del test **no surten del banc d'exercicis**. Són 15 proves
escrites expressament, en un fitxer a part, perquè la seva funció és una
altra: un exercici de pràctica ha de fer treballar; una prova del test només
ha de distingir qui en sap de qui no. Fer calcular vuit valors numèrics d'un
polinomi no diu res més que fer-ne calcular un, i costa vuit vegades més
temps i atenció.

Criteris amb què estan triades les 15:

- **Una destresa per prova, i la destresa pont del tema.** Qui sap
  factoritzar $x^2-25$ sap fer el valor numèric d'un polinomi; al revés no.
  S'escull sempre la que arrossega les altres.
- **Curtes**: enunciat d'una línia, sense context narratiu (la més llarga fa
  89 caràcters, la mediana 60). El temps de lectura no ha de competir amb el
  de pensar.
- **Diagnòstiques**: allà on hi ha un malentès clàssic, la prova el toca de
  ple ($-3^2$ contra $(-3)^2$; pujar i baixar un 20 % no torna al preu de
  partida), i els distractors són el resultat d'aquell error, no números a
  l'atzar.
- **Ordre de currículum, sense rotació ni barreja.** L'alumne ha de poder
  notar que va pujant i on deixa de reconèixer les coses; aquest punt és,
  ell mateix, una dada.
- **Cobertura**: una prova per full, i tres de més al Full 1 i al Full 5, que
  són els més amples i els més prerequisit.

Cada prova declara els blocs del lloc on portarà l'alumne si surt malament:
el principal primer, i després els que l'acompanyen (sumar fraccions porta a
Fraccions i també a Divisibilitat, perquè sense m.c.m. no se'n surt). Entre
totes cobreixen **34 dels 46 blocs**. Amb 15 preguntes no se'n poden cobrir
46, i el lloc ho diu obertament a la pàgina de resultats: el test serveix per
decidir per on començar, no per certificar res.

### 5.2 Les set situacions: `js/diagnostic-dades.js` → `window.RE_DIAG`

A cada prova l'alumne fa dues coses: marca una de les quatre respostes i tot
seguit contesta la pregunta de veritat. L'única resposta que se salta la
pregunta és "no recordo haver-ho fet mai": allà no hi ha res a mesurar.

Es demanen les dues coses perquè **el que l'alumne creu i el que l'alumne fa
són dades diferents, i totes dues fan falta**. Algú que diu "ho vaig
entendre però ho he oblidat" i tot seguit ho resol té una mancança molt
diferent d'algú que ho diu i falla: al primer li cal un parell d'exercicis,
al segon un repàs. Creuant les dues dades surten set situacions:

| Estat declarat | Encert | Situació | Prioritat | Pes |
|---|---|---|---:|---:|
| sé fer-ho | ✗ | `falsa_seguretat` | 4 | 8 |
| no ho he fet mai | — | `mai` | 3 | 8 |
| no ho vaig entendre | ✗ | `no_entes` | 3 | 8 |
| ho vaig entendre però ho he oblidat | ✗ | `oblidat` | 2 | 4 |
| no ho vaig entendre | ✓ | `infravalorat` | 2 | 4 |
| ho vaig entendre però ho he oblidat | ✓ | `recuperat` | 1 | 2 |
| sé fer-ho | ✓ | `dominat` | 0 | 0 |

Les files on el que diu i el que fa **no** coincideixen són les que aporten
informació que l'alumne no tenia abans d'entrar-hi. `falsa_seguretat` és la
que més mal fa: és l'únic tema que no repassaria pel seu compte, i per això
encapçala la llista. `infravalorat` i `recuperat` són l'altra cara, i el lloc
també les diu: sovint el que hi falla no és la destresa sinó la confiança, i
això canvia com l'alumne s'hi posa.

El **pes** decideix quants exercicis rep d'aquell tema. Refrescar una
destresa que va entendre costa la meitat que construir-ne una que no, i
consolidar-ne una que ja li surt, encara menys.

**A igualtat de prioritat mana l'ordre del currículum.** Si a algú li fallen
alhora les fraccions i les paràboles, les fraccions van abans: són
prerequisit, i atacar la paràbola sense elles és perdre el temps.

```js
RE_DIAG.analitza(dades)      // -> una entrada per prova, ordenada per urgència
RE_DIAG.recomanacio(analisi) // -> fins a MAX_TEMES (3) temes amb prioritat
RE_DIAG.resum(analisi)       // -> recompte per situació
RE_DIAG.blocsDisponibles(cb) // carrega el banc real (per a l'itinerari)
RE_DIAG.desa(respostes) / .llegeix() / .esborra()
RE_DIAG.esborraTot()         // el test, el que hi hagi a mitges i l'itinerari
```

El codi de l'alumne porta el test (`docs/CODIS.md`, DIAG). Qui el passa d'un
format a l'altre és `js/codi.js`: `RE_CODI.testActual()` (del navegador al codi),
`respostesTest(diag)` (a la inversa) i `xifresTest(diag)` (una ratlla per
comparar-ne dos). **Si canvia el que desa `desa()`, cal canviar `testActual()`**:
en passar a la versió 2 no es va fer, i fins al 24/12/2026 cap codi no el va
portar, sense que cap prova ho digués. Ara ho comproven `tests/codi.test.js`
(anada i tornada amb les respostes tal com les desa la pàgina) i
`tests/pagines.test.js` (fent el test de debò i demanant el codi a cada pàgina).

`FULLS_AMB_BANC = [1..12]` no té res a veure amb el test: és quins fulls es
carreguen per construir l'itinerari.

`llegeix()` descarta qualsevol diagnòstic que no porti `versio: 2`. Els
resultats desats per la versió anterior del test (encerts sobre preguntes del
banc) no es poden reinterpretar amb aquestes regles, així que es tracten com
si no n'hi hagués cap i el lloc ofereix fer el test.

### 5.3 `js/diagnostic.js` i `js/resultat.js`

`diagnostic.js` pinta una prova per pantalla i prou: cap fase prèvia, cap
pista, cap segon intent, cap resolució. Com que les proves no surten del
banc, la pàgina **no carrega cap `data/fullN.js`** i s'obre a l'instant.

Tampoc diu si la resposta era bona. El test no és un examen, i saber-ho
pregunta a pregunta només hi afegiria pressió al moment en què l'alumne
encara s'hi està posant; tot ve junt a `resultat.html`.

Cada resposta es desa en donar-la (`RE_DIAG.desaMig`): si la pàgina es
recarrega, el test continua per la pregunta on era. Al cap de 12 hores, o si
les proves del test han canviat, es comença de nou.

La targeta ensenya una cosa cada vegada. En marcar l'estat, el panell
d'autoavaluació (`#autoavaluacio`) s'amaga sencer i deixa lloc a les quatre
opcions de la resposta: amb tots dos alhora la targeta no cabia en pantalla i
calia baixar per contestar. Torna a aparèixer a la pregunta següent.

Entre pregunta i pregunta hi ha una pausa d'1,5 s amb l'avís "Passem a la
següent pregunta…", i mentre dura la targeta queda inerta (`.inert`, sense
`pointer-events`) per si algú clica de pressa: sense això, un doble clic
podria menjar-se una pregunta.
L'autopercepció no té pantalla pròpia: va dins de cada prova. Preguntar "et
costen les potències?" davant d'una llista de títols és molt menys fiable que
ensenyar $2^5\cdot 2^{-3}:2^2$ i preguntar-ho allà mateix, amb la destresa a
la vista.

`resultat.js` no dona cap nota. L'ordre de la pàgina està invertit respecte
del que semblaria natural: **la targeta de l'itinerari va a dalt de tot**,
abans del resum i de qualsevol explicació, amb una crida a l'acció explícita
("Clica aquí per començar el teu itinerari"). És l'única acció de la pàgina, i
tota la resta només la justifica: qui vulgui saber d'on surt ho té just a
sota, però qui només vulgui començar no ha de llegir res per trobar-hi el
botó.

Sota la targeta: el recompte per situació en una línia, els temes de
`falsa_seguretat` (l'única informació que l'alumne no tenia abans d'entrar) i
els d'`infravalorat`/`recuperat` en verd. La llista sencera de les 15 queda
dins d'un `<details>`, en ordre de currículum, perquè pugui veure on se li va
trencar el recorregut i triar pel seu compte si vol.

### 5.4 `js/itinerari-dades.js` → `window.RE_ITI`

```js
RE_ITI.generaRuta(blocsRecomanats, blocsDisponibles)  // funció pura
RE_ITI.obtenIGenera(cb)      // reutilitza la ruta desada, o en genera una
RE_ITI.desa(ruta) / .llegeix() / .esborra()
RE_ITI.pasFet(pas)           // consulta RE.estat() en viu
RE_ITI.progres(ruta)         // -> {fets, total}
RE_ITI.primerPendent(ruta)   // -> el pas següent, o null si és completa
RE_ITI.OBJECTIU_TOTAL / .MIN_TOTAL / .MAX_TOTAL   // 24 / 20 / 30
```

**La invariant més important del subsistema:** `localStorage["repas-eso:itinerari"]`
desa **només la ruta** (quins ítems i en quin ordre), mai si un pas està fet.
Això es consulta sempre en viu amb `RE.estat()`. Així, un exercici resolt pel
camí normal compta com a fet a l'itinerari sense cap sincronització. No
afegiu un indicador de "fet" dins de l'emmagatzematge de l'itinerari.

Com es genera la ruta:

1. Es prenen fins a 3 **temes** recomanats pel test, cadascun amb el seu pes
   (§5.2), i s'expandeixen als seus blocs: el principal se'n queda la
   meitat del pes i la resta van baixant.
2. Els ítems de cada bloc s'ordenen per longitud d'enunciat, de menys a més.
3. Es reparteixen 24 ítems entre els blocs **proporcionalment al pes**; un
   bloc petit no pot aportar més ítems dels que té, i el que hi falta es
   redistribueix als altres començant pels de més pes. Per això un tema que
   cal reconstruir aporta el doble d'exercicis que un que només cal
   refrescar.
4. De cada bloc s'agafa **un exercici de cada nivell de dificultat que hi
   hagi** abans de repetir nivell, i el sobrant es reparteix pesant cap al
   graó d'entrada (3-2-1 per als nivells 1-2-3): qui ha de reconstruir un
   tema necessita més rodatge a baix que a dalt, però la ruta ha de pujar.
   Dins de cada nivell, els `quota` es trien a l'atzar d'una finestra una
   mica més ampla (`triaAmbVarietat` → `mostra`), perquè generar un itinerari
   nou no torni a donar exactament el mateix i el botó no sembli avariat. La
   variació és sempre entre exercicis del mateix graó, mai entre graons.
5. Els exercicis que l'alumne **ja ha resolt** van al final de la cua de cada
   bloc, no fora: una ruta nova li dona material que no ha vist, però si un
   bloc se li ha quedat curt encara pot completar els 24. Aquest filtre és el
   paràmetre opcional `jaFet(full, id)` de `generaRuta`; sense passar-lo, la
   funció segueix sent pura i determinista tret de la varietat del punt 4.
4. Es prenen **un de cada bloc per torns**, no bloc a bloc: la ruta va
   canviant de tema a cada pas.
5. Si el material disponible no arriba a `MIN_TOTAL`, la ruta és més curta i
   la pàgina ho diu; mai s'omple amb contingut no recomanat per arribar a la
   xifra.

La ruta és un pla estable, no una recomanació que es refresca. `obtenIGenera`
reutilitza la que hi hagi desada. Només es torna a generar amb el botó
explícit (amb confirmació) o quan es refà el test — i quan es regenera, dona
exercicis nous dels mateixos temes (punts 4 i 5 de dalt), que és el que
l'alumne espera del botó.

### 5.5 Claus de `localStorage`

| Clau | Propietari | Contingut |
|---|---|---|
| `repas-eso:full<N>` | `RE` (`nucli.js`) | `{v, items: {id: {estat, ...}}}`, una per full. Per ítem, a més de l'estat: `tact` (s actius), `tvis` (última visita), `opc` (opcions mostrades), `tri` (opció triada i no comprovada, índex original; l'esborra `RE.intent`), `sseg` (sortit amb «Següent» sense respondre), `amd`/`amt` (tret de «a mitges»), `imp` (recuperat d'un codi, amb resultat), `rec` (`vist` recuperat d'un codi: el que avisa la portada; «Ja ho sé, treu l'avís» l'esborra) |
| `repas-eso:diagnostic` | `RE_DIAG` | `{ts, versio: 2, respostes: [{prova, estat, encert}]}` — `encert` és `null` si no es va comprovar |
| `repas-eso:diagnostic-a-mitges` | `RE_DIAG` | `{ts, versio: 2, respostes}`: el test començat i no acabat (12 hores). L'esborra `diagnostic.js` en acabar |
| `repas-eso:itinerari` | `RE_ITI` | `{ts, ruta: [{full, bloc, blocTitol, tema, id}]}` — sense estat |
| `repas-eso:meta` | `RE` (`nucli.js`) | minuts, repeticions, importacions, esborrats i l'empremta de l'últim codi importat (viatgen al codi) |
| `repas-eso:desat` | `RE_DESA` (`desa-local.js`) | la signatura de la feina l'últim cop que es va desar |
| `repas-eso:guia` | `RE_GUIA` (`guia.js`) | l'obertura de la Maryam; `tornada`: ja s'ha tornat per l'adreça i el botó no surt, si la Maryam no la torna a obrir |
| `repas-eso:preguntes` | `preguntes.js` | `{tk, t0, vis, pauses, fets}`: les respostes donades a `preguntes.html` amb aquell testimoni |

Refer el test esborra les dues claus del tutor, mai el progrés dels fulls. Es
pot fer des de la portada i des de la pàgina de resultats, i **totes dues han
de fer el mateix**: si algun dia s'hi afegeix un tercer estat derivat del
diagnòstic, cal esborrar-lo als dos llocs.

---

## 6. Afegir un full nou

Si algun dia arriba material nou (un `im14.tex`), el circuit és:

1. Escriure `tools/c_<tema>.py` seguint l'`AUTHORING-GUIDE.md`.
2. Afegir una entrada al registre `FULLS` de `tools/build.py`, al final,
   sense tocar cap entrada existent.
3. Compilar-lo: `cd tools && python3 build.py 13`.
4. Afegir-lo a la taula `FULLS` de `js/inici.js` amb el `total` que hagi
   reportat el compilador.
5. Afegir el número a `FULLS_AMB_BANC` de `js/diagnostic-dades.js`, perquè
   els seus exercicis puguin entrar a l'itinerari. Si el tema nou també ha
   d'entrar al test inicial, cal escriure-hi una prova a
   `js/proves-inicials.js` i mapar-la als seus blocs (§5.1) — el test no
   s'alimenta del banc, així que no hi entra sol.
6. Actualitzar el `README.md` (taula de contingut, arbre de fitxers, ítems
   amb nota) i la taula de correspondència del §2 d'aquest document i del
   capdamunt de `js/inici.js`.
7. Recompilar **tots** els fulls i comprovar que els altres surten byte a
   byte idèntics. Si no, alguna cosa compartida (`lib.py`, `build.py`) s'ha
   tocat més del compte.

---

## 6ter. Com està preparat per treballar-hi en paral·lel

Quatre peces del projecte són estat compartit que tothom qui afegeix contingut
vol tocar. Estan repartides perquè diverses persones (o diversos agents)
puguin treballar-hi alhora sense trepitjar-se:

| Peça | Abans | Ara |
|---|---|---|
| Figures | `tools/figures.py`, un fitxer | Paquet `tools/figures/` amb un mòdul per tema |
| Catàleg d'errors | `TAX = {...}` dins de `lib.py` | Paquet `tools/tax/`, fusionat, **avortant si una clau es duplica amb text diferent** |
| Blocs d'un full | `FULLS[N]["blocs"]` a build.py | També `lib.blocs([...], despres=...)` des del mòdul |
| Proves del banc | `tests/test_banc.py` | `comu.py` + quatre fitxers per tema |

La protecció que importa és la del catàleg: dos autors que defineixen la
mateixa etiqueta volent dir coses diferents es fusionarien **sense soroll**, i
l'analitzador en sumaria els errors com si fossin el mateix. Amb
l'avortament, això és un build trencat amb un missatge que diu on són les dues.

Les llistes centrals segueixen funcionant: el que ja hi era no s'ha mogut, i
`build_tot.py` produeix exactament els mateixos bytes que abans del repartiment.
Vegeu `TECHNICAL-STATE.md` §9 per al pla de vies i el protocol de merge.

## 6bis. Proves

`sh tests/executa.sh`, sense instal·lar res. Es fa servir `unittest` i no
`pytest` perquè el projecte no té dependències, i afegir-ne una perquè les
assercions siguin més boniques seria canviar una propietat que val la pena per
comoditat. Les de l'analitzador necessiten `jsdom`; si no hi és, se salten i
la resta continua.

Dues decisions que les fan servir de res:

- **Les de matemàtiques recalculen de zero**, amb `Fraction` i sense importar
  res de `tools/`. Comprovar `lib.py` amb `lib.py` no detectaria mai una
  errada del motor.
- **Cada prova de `Presentacio` és una cicatriu**: els `$$` doblats del 4/64a,
  el `36--64` del discriminant, les opcions sense delimitadors del 4/72a, les
  notes amb rastres de `.tex`, els 170a–e sense enunciat. Escrivint-les, la de
  `36--64` va atrapar un cas nou al Full 11 que se m'havia colat.

També hi ha `TaulesCoherents`, que compara els recomptes del `README`, del
`HANDOVER` i de `data/`. Existeix perquè van desfasar-se de debò i la portada
va arribar a dir «0/21» d'un full que en tenia 48; ara `js/inici.js` els
deriva de `RE_TAULES` en comptes de portar-los escrits.

## 6quater. Esmenes fetes al tancament del merge

Quatre defectes que cap prova automàtica va atrapar i que es van trobar
llegint. Val la pena saber-los perquè són els patrons que es repeteixen:

1. **12/305b** — un distractor valia `6/25`, exactament el mateix que la
   clau (`6/10·4/10` contra `4/10·6/10`). La seva pròpia retroacció ho
   admetia: «el resultat numèric coincideix per casualitat». Una opció amb
   el valor correcte no es pot marcar com a errònia, digui el que digui el
   text. Substituït per `2·(4/10)(6/10)=12/25`, que modela comptar els dos
   ordres quan se'n demana un. **Hi ha prova nova**: vegeu
   `tests/test_opcions_distintes.py` (i, des del 24/12/2026, `tests/test_missatges.py`).
2. **Unitats de les figures** — el patró `"%g cm" % valor` portava la unitat
   cablejada i el separador decimal amb punt. El 7/130 i el 7/140b-d deien
   metres a l'enunciat i centímetres a la figura, i el 140c mostrava
   `4.13 cm`. Ara totes les cotes passen per `figures.mesura(valor, unitat)`,
   i les plantilles accepten `unitat=`.
3. **10/301a-c** — la gràfica no marcava res, però amb la corba dibuixada
   dos dels tres distractors s'eliminaven només mirant per quin costat
   creuava els eixos. Retirada.
4. **10/217a-b** — l'enunciat diu «sense representar-les» i portaven
   gràfica. Retirada, i hi ha prova que ho vigila.

## 6quinquies. Bug de UX/pedagogia corregit: la resolució no s'ofereix sola

`js/practica.js` tenia aquesta línia dins de `$("#comprova").onclick`, quan
l'exercici es tancava:

```js
if (!encert) $("#veure").click();
```

Si l'últim intent era erroni, el propi codi CLICAVA el botó "Mostra la
resolució" en nom de l'alumne: la resolució apareixia sense que ell l'hagués
demanada. És un bug real, no només d'estil, per dos motius:

- Converteix "mirar la resolució" en una cosa que li **passa** a l'alumne, en
  comptes d'una cosa que **ell decideix fer**, trencant la mateixa lògica que
  fa que les pistes siguin sempre una petició explícita.
- Trenca la simetria amb el cas d'encert: si respons bé, ningú et clica el
  botó per tu; si falles els dos intents, sí. No hi ha cap raó pedagògica per
  al tracte diferent.

**Arrel del bug.** La línia és de sempre (hi era ja a `js/practica.js` abans
del treball en paral·lel), però va sobreviure sense que cap prova la
detectés perquè cap prova mirava aquest camí. `tests/test_a11y.js` (la via
d'accessibilitat) prova el DOM de `practica.html` en profunditat i tampoc no
el va atrapar, perquè no és un problema d'accessibilitat: els atributs eren
correctes, el que fallava és QUAN es disparava l'acció.

**La correcció** és treure la línia i prou: el botó es queda visible i
sempre per prémer, mai premut per l'aplicació.

**`tests/test_flux_resolucio.js` és nou** i fixa la propietat perquè no hi
torni: comprova, amb un DOM real, que `#resolucio` es queda buit fins que
l'alumne prem el botó explícitament, tant si l'última resposta és correcta
com si no. Es descobreix la fila d'opcions correcta/incorrectes llegint
`data-orig` contra `RE.clau(item).ok`, no per posició (les opcions es
pinten barrejades a cada càrrega).

Aquest fitxer i `tests/test_a11y.js` (que ja existia però no estava
connectat) ara formen part de `tests/executa.sh`.

## 7. Límits coneguts

- **Un sol navegador.** Tot és `localStorage`: no hi ha comptes ni
  sincronització entre dispositius.
- **L'itinerari no s'amplia.** Quan se'n completen els 24 passos, la pàgina
  felicita i prou; no hi ha manera d'estendre'l amb més material sense
  regenerar-lo.
- **El test cobreix 34 dels 46 blocs.** Els 12 restants no es poden
  recomanar automàticament; s'hi arriba navegant. Ampliar la cobertura vol
  dir escriure més proves, no canviar cap algorisme.
- **La verificació és d'una sola pregunta.** Qui domina un tema i falla per
  un badall queda marcat com a `falsa_seguretat`; qui no en sap i encerta de
  sort, com a `dominat`. Es va acceptar a canvi de la brevetat: el cost
  d'anar a parar a un tema que ja se sap és baix, i amb 15 proves la sort no
  mou gaire el resultat global.
- **La dificultat la fixa una taula a mà**, exercici per exercici, a dalt de
  cada `c_<tema>.py` (`dificultats({...})`, escala 1-3 documentada a
  `lib.py`). És un judici del qui l'ha escrita, no una mesura: dos
  professors la posarien diferent en uns quants exercicis. A canvi és
  explícita, es revisa d'una ullada i es pot discutir número a número. Abans
  s'ordenava per longitud de l'enunciat, que mesurava esforç de lectura i no
  matemàtiques: els exercicis amb les dades a l'encapçalament tenien
  enunciats curtíssims i pujaven al davant encara que fossin dels més
  difícils del full.
- **KaTeX ve d'un CDN.** Sense xarxa, les matemàtiques es veuen com a LaTeX
  en cru; el lloc segueix funcionant.
