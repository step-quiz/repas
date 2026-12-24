# TODO-AI.md — outstanding work on repàs-ESO

**Audience:** a Claude instance picking up this repository with no prior
context. Everything you need to act is here or reachable from a path named
here. Written in English because that is what the model reads best; **all
code, comments, identifiers and user-facing strings in this repo are in
Catalan and must stay that way.** Do not translate anything you touch.

**Last verified:** all builds and tests below were run green immediately
before this file was written. If something here does not reproduce, the repo
moved on and this file did not — trust the code, then fix this file.

---

## 0. Orientation, in the order you should read things

| Read this | To learn |
|---|---|
| `README.md` | what the product is |
| `HANDOVER.md` | project history and current state |
| `AUTHORING-GUIDE.md` §4bis | the 4-level difficulty scale; read before touching content |
| `CODIS.md` | the verification-code format (RC4), including its two hard ceilings |
| `DESPLEGAMENT.md` | what must never be published, and why |
| `tools/lib.py` | the content engine; `Q()`, `D()`, `DT()`, `dificultats()`, `blocs()` |
| `tools/build.py` | `_gradua()` and `_informa_graduacio()` — the difficulty ordering |

**Build:** `cd tools && python3 build_tot.py`. Takes ~3 min. Deterministic:
same inputs produce byte-identical outputs. If a rebuild produces a diff you
did not intend, stop and find out why before continuing.

**Test:** `sh tests/executa.sh`. **Run `npm install --no-save jsdom` first**
— see task 9, this is not optional advice.

Current baseline (2026-12-24): 197 Python tests + ~535 JS checks, all green. 1029 items
across 12 sheets: 136 trivial, 257 direct, 398 chained, 238 complete.

---

## 1. `taula_proves()` parses JavaScript with a regex

**File:** `tools/build_codi.py`, function `taula_proves()` (~line 213).
**Severity:** medium. Build breaks silently-ish on an unrelated edit.

```python
parells = re.findall(r'\bid:\s*"(\w+)",\s*\n\s*tema:\s*"([^"]+)"', s)
assert len(parells) == 15, "esperava 15 proves, n'he trobat %d" % len(parells)
```

It reads `js/proves-inicials.js` — a JavaScript source file — with a regex
that depends on `id:` and `tema:` being on consecutive lines. Reformatting
that file, or reordering those two keys, breaks the build. The `assert`
catches it, so it fails loudly rather than corrupting data, which is why this
is medium and not high.

**Fix:** make `js/proves-inicials.js` emit its table as JSON that both sides
read, or move the canonical list into Python and generate the JS from it (the
direction the rest of the project already goes: `js/codi-taules.js` is
generated). Do not write a JS parser.

**Acceptance:** reformatting `js/proves-inicials.js` with any whitespace or
key order does not change `build_tot.py` output.

---

## 2. Answer keys are public — RESOLVED (owner's decision)

**Files:** `revisio/REVISIO-full1.html` … `revisio/REVISIO-full12.html`,
`analitzador-repas.html`, `tools/_banc.json`.

The repository is public on GitHub, so these are readable regardless of what
Cloudflare Pages serves. **The owner has decided this is acceptable and it
must not be "fixed" without asking.** Every student's work grade is validated
by an in-person exam: if the exam is below 5, or the work grade and the exam
grade differ by more than 3 points, only the exam counts. Copying the keys
therefore buys a high work grade that the exam throws away. See
`DESPLEGAMENT.md` §1 and `GUIA-PROFESSORAT.md` («L'examen valida la nota de
feina»). `tools/fes-paquet-alumnat.py` stays for the day the repo goes private.

---

## 3. `.github/workflows/unzip-upload.yml`

**Severity:** high. Arbitrary file overwrite in the repository.

The workflow runs `unzip -o "$z" -d .` on anything pushed under `_uploads/`,
then `git add -A && git push`, with `permissions: contents: write`. Any zip
can overwrite any tracked file; a zip with `../` paths can write outside the
tree. The bot commit then makes it permanent.

**Fix options, in order of preference:** delete the workflow; or restrict
extraction to a subdirectory, reject entries with `..` or absolute paths,
and never `git add -A` (add explicit paths only).

*(2026-10-18: the workflow was rewritten. It ignores `.github/`, `__MACOSX/` and `.DS_Store`,
and a broken ZIP is removed without saving anything. Info-ZIP `unzip` already strips `../`
components and leading `/` (it only keeps them with `-:`), so a ZIP cannot write outside the
tree: checked with a crafted ZIP. Overwriting tracked files is the intended behaviour — it is how
deliveries arrive — so the workflow stays.)*

**Again, a human decision** — someone may depend on this. `.gitignore` now
exists, which reduces (does not remove) the blast radius.

---

## 4. Per-page payload — the one metric moving the wrong way

**Status (2026-10-18): data split done.** `tools/build.py` now also writes
`data/fullN-index.js` (`window.FULL_INDEX`: block ids and item ids, a few kB)
and one `data/fullN-<bloc>.js` per block (the same shape as `fullN.js`, with
only that block's items and error labels). `practica.html` loads the index,
then only the block of `?q=` (or the first): measured in Chromium, the data a
practice page downloads went from 244 kB to 64 kB (sheet 1) and from 310 kB to
110 kB (sheet 10); the whole page from 737 kB to 557 kB and 819 kB to 620 kB.
`practica.js` takes the sheet order from `D.blocs`, so Previous/Next and «N de
M» still span the whole sheet (each exercise is a page load). `full.html`,
the diagnostic and the analyser still use the whole `data/fullN.js` (the hub
needs every item's error tags). `data/fullN.js` is byte-identical to before.
**Still open:** the 250 kB target is not reachable while every page loads
KaTeX (~270 kB) and its fonts; that would need lazy KaTeX.

**Severity:** medium, and it degrades with every content addition.

To answer **one** exercise, `practica.html?full=1` downloads ~621 kB
uncompressed: 199 kB is the whole sheet's bank, 270 kB is KaTeX, the rest is
CSS/JS. Sheet sizes today:

```
full1  199.6 kB   full2  118.5 kB   full3   89.4 kB
full4   95.5 kB   full5  137.6 kB   full6   73.9 kB
full7  175.2 kB   full8  171.3 kB   full9  184.2 kB
full10 263.7 kB   full11 154.7 kB   full12 244.5 kB
```

This matters because the target hardware is school Chromebooks and phones on
mobile data, and because **every task in section 8 makes it worse.**

**Fix:** split `data/fullN.js` per block — `data/fullN-<bloc>.js` — and load
only the block being practised. Constraints you must respect:

- `hub.js` needs per-block *counts* and progress for the sheet landing page;
  emit a small `data/fullN-index.js` with ids and `dif` only, no
  `enunciat`/`opcions`/`figura`/`pistes`.
- `practica.js` navigates "next exercise" across the whole sheet in
  presentation order; it needs the index to know what comes next and must
  load the next block's file when it crosses a boundary.
- `codi-taules.js` is independent of this (it carries only ids and `dif`) and
  must not change.
- The site must keep working from `file://`.

**Acceptance:** `practica.html?full=1` under 250 kB; `sh tests/executa.sh`
green; `data/` still byte-reproducible.

---

## 5. `tools/lib.py` uses module-level mutable state

**Severity:** medium (architecture, not a bug).

`_BANC`, `_ERRORS`, `_DIF`, `_BLOCS` are module globals. Because content
modules register into them at *import* time, two sheets imported in one
process would merge their banks. `build_tot.py` works around this by
launching **one subprocess per sheet**. The docstring admits it.

Consequences: no parallel build in-process; tests must be careful about
import order; `dificultats({999: …})` in `tests/test_lib.py` pollutes a real
namespace (it uses out-of-range exercise numbers precisely to avoid
collisions, which is a workaround for the same problem).

**Fix:** a `Banc` builder object that `Q()`/`D()`/`dificultats()`/`blocs()`
write into, with a module-level default instance so existing content files
keep working unchanged. Then `build.py` can construct one `Banc` per sheet in
a single process.

**Do this before task 8 if you plan to add a lot of content**, because the
subprocess-per-sheet build is the slowest part of the loop.

---

## 6. `tools/analitzador-plantilla.html` is a 3,037-line single file

**Severity:** medium (maintainability).

93 named functions, 344 top-level declarations, longest functions
`analitzaTrimestre` (146 lines), `pintaProgres` (142), `detallProgres` (109).
HTML, CSS and JS all inline. It builds into `analitzador-repas.html` (1.7 MB)
by string substitution of `/*__TAULES__*/`, `/*__CODI__*/`, `/*__BANC__*/`.

It works and it is well commented. The cost is that every new feature is
more expensive than the last.

**Latent hazard, now guarded — do not remove the guard:** `_banc.json` is
injected inside an inline `<script>`. Inside a script the HTML parser looks
for the literal sequence `</script` and does not care that it sits inside a
JavaScript string. The bank currently carries SVG markup (`</text`, `</g`,
`</svg`) but no `</script`. The day a figure or an enunciat contains one, the
script is cut in half and the analyser is broken with no visible error until
someone opens it. `tools/build_analitzador.py` now asserts that none of the
four injected payloads contains `</script`, `<!--` or `<![`. Verified by
injecting `</script>` into the bank: the build exits 1 with the reason.

**Fix (larger, still open):** split the JS into modules under
`tools/analitzador/` and concatenate at build time, mirroring what
`tools/figures/` already does for figures and for the same stated reason
(parallel work without merge conflicts).

---

## 7. Content is fused with code

**Status (2026-10-18): the cheap partial fix is done.** `Q()` is keyword-only
after `bloc` (`def Q(qid, ex, ap, bloc, *, tipus, enunciat, …)`), and all 809
call sites in `tools/c_*.py` were rewritten mechanically (with Python's `ast`)
to `tipus=…, enunciat=…, correcta=…, distractors=…, pistes=…, resolucio=…`.
Every generated file (`data/`, `revisio/`, `js/codi-taules.js`, the analyser)
came out byte-identical. The big fix below (content as data) is still open.

**Severity:** medium (architecture). ~29,000 lines of Python, mostly prose
literals.

`Q()` takes 15 parameters and is called with six positional arguments
including nested `D()` lists. Enunciats, distractors and feedback are Python
string literals inside `tools/c_*.py`. A teacher cannot fix a typo without
editing Python, and content review happens only by reading generated HTML.

Note the README's claim that "cap resposta s'escriu a mà" is true for numeric
answers (computed with `Fraction`/SymPy) and **false for prose answers**,
which are literals. Do not repeat that claim as unqualified.

**Fix (large, do not start without agreement):** move item content to a data
format (YAML/JSON per exercise) with a schema, keep the computation in Python,
and have `Q()` read the data. This is weeks, not hours.

**Cheap partial fix:** make `Q()` keyword-only after `bloc`. It makes call
sites readable and diffs meaningful, and it is mechanical.

---

## 8. Blocks without a trivial-level exercise — RESOLVED

*(2026-10-18: done. Exercises 341–379 add one trivial exercise, two items
each, to every one of the 39 blocks listed below: 78 new items, 1029 in all.
Every block now opens at level 1 except the 6 that are legitimately advanced
(`aplicacions` ×2, `aplicacions_percentatge`, `encadenats`, `problemes` ×2).
The section is kept because the recipe below is how the next one is added.)*

**Severity:** low-medium. This is planned work, not a defect.

After the trivial tier was introduced, 11 blocks open at level 1, 6 are
legitimately advanced (all level 4, marked as such in the UI), and **39 open
at level 2 (directa)** — which is where the whole project opened before the
trivial tier existed. The build reports these as a count, deliberately without
warning, so the real signal ("opens at level 3 or 4 despite having a scale")
stays visible. See `_informa_graduacio()` in `tools/build.py`.

Largest blocks still without a trivial:

```
F1  decimals      54 items    F1  fraccions     41 items
F2  basiques      23 items    F1  enters        19 items
F3  termes        20 items    F2  verifica      20 items
F4  notables      12 items    F3  geometriques  11 items
```

**How to add one — follow the existing pattern exactly:**

1. Read `AUTHORING-GUIDE.md` §4bis for the trivial criterion. The cotton
   test: *if the student knows the definition they get it right; if not they
   get it wrong; and there is no third thing that can go wrong.*
2. Pick the next free exercise number (highest in use is 379).
3. Add to the relevant `tools/c_<tema>.py`: a `dificultats({N: 1})` block, an
   `E<N>` instruction string, and the `Q()` calls.
4. Reuse error labels from `tools/tax/` (256 exist). Only add a new label if
   nothing fits; new labels go in a `tax_<tema>.py` and are permanent
   (the catalogue is append-only by design).
5. Sheets 7 and 9 have a figure-coverage test (`tests/test_figures.py`
   requires ≥85 % on sheet 9) — new items there need figures from
   `tools/figures/`.
6. Update the counts in `README.md`, `HANDOVER.md`, `GUIA-PROFESSORAT.md`.
   **`tests/test_banc.py` will fail if you forget** — that is intentional.

**Instruction-writing rule, learned from human review and worth obeying:**
an instruction (`ex_text`) must be **self-contained and must name the object
it talks about**. It is read in three places where the surrounding context is
absent: a direct `?q=<id>` link, the analyser's printed exam, and the REVISIO
file. Write "Troba el vèrtex de la paràbola representada per l'equació
següent", not "Troba el vèrtex d'aquesta paràbola". Name the method when the
method is the point ("Fent servir el teorema del residu…", "Aplica la
propietat distributiva…"). Do not put hints in the instruction — hints go in
the `pistes` argument.

---

## 9. jsdom is not installed by default and 207 checks skip in yellow

*(2026-10-17: the number is now 207 of 532; it was 156 when this section was written.
2026-10-18: `.github/workflows/tests.yml` installs jsdom and runs `sh tests/executa.sh` on every
push and PR, so on GitHub none of them is skipped. Locally the warning still applies.)*

**Severity:** medium. This has already cost real bugs.

`tests/executa.sh` skips three blocks (analitzador, accessibility, resolution
flow) when jsdom is absent, printing a yellow warning. The script's own
comment explains why that is dangerous. It then happened anyway: **21 checks
were red for an unknown period** because nobody ran them. The underlying bug
(`js/teoria.js` calling `fetch` unguarded, which took down the whole of
`practica.js`) shipped.

**Fix:** make the script fail rather than warn when jsdom is missing in CI.
Keep the yellow-skip for local runs if you like, but CI must go red. Think
twice before committing a `package.json` for this: the site is deployed by
Cloudflare Pages straight from the repository, and its build system installs
dependencies on its own when it finds one, which slows down or breaks every
deploy for a test-only dependency.

**Until this is done: always run `npm install --no-save jsdom` before
trusting a green result.** It must be jsdom 27 or later (plain `npm install
--no-save jsdom` gets the latest): older versions do not expose
`TextDecoder`, and `tests/test_flux_resolucio.js` fails with
`TextDecoder is not defined` although the site has no bug.

---

## 10. `document.write` in `full.html` and `practica.html`

**Status (2026-10-18): done, with the "proper fix" below.** Neither page uses
`document.write` any more. Each adds the data `<script>` with
`createElement` (works from `file://`); its `onload` calls
`RE_DADES_LLESTES()`, which sets `window.RE_DADES_OK` and fires the `re:dades`
event. `js/hub.js` and `js/practica.js` run their body in `inicia()`, at once
if the data is already there and on `re:dades` otherwise. The `?full=`
validation and `RE_FULL_ABSENT()` (also on a failed load) are unchanged; the
accessibility tests (`tests/test_a11y.js`, injection included) pass. The text
below is the history.

**Severity:** low. Currently correct and deliberate; documented in place.

Both pages load `data/fullN.js` with `document.write`. This is **not** an
oversight — the parser block is load-bearing: it guarantees the data script
runs before the controller `<script>` that follows in the document. Replacing
it with `createElement` + `async=false` was tried and **broke the page**
(`practica.js` found `window.FULL` empty and returned immediately, leaving a
blank page); the accessibility tests caught it. The reason is written in a
comment at both call sites. Read it before touching them.

**Proper fix, if you want one:** make the consumers *wait for* the data
rather than assume it is present — e.g. `data/fullN.js` ends by calling
`RE_ARRENCA()`, or all scripts get `defer` and the consumers initialise on
`DOMContentLoaded`.

The consumers of `window.FULL`, verified by grep — do not trust a shorter
list:

- `js/hub.js` (loaded by `full.html`) — guards with `if (!window.FULL) return;`
- `js/practica.js` (loaded by `practica.html`) — same guard
- `js/diagnostic-dades.js` — different pattern: it loads sheets itself and
  stashes them as `window["FULL_" + n]`, so it is already asynchronous and is
  the model to copy
- `js/nucli.js` — takes the object as an argument, does not read the global

`analitzador-repas.html` also references `data/full`, but it embeds the bank
at build time and is unrelated. Three files load `data/fullN.js` at runtime:
`full.html`, `practica.html`, and the analyser's own embedded copy.

---

## 11. Book-comparison tests never run here

`tests/executa.sh` skips them with "no s'ha trobat el repositori del llibre al
costat". They need the source-book repo as a sibling directory. If you have
it, place it alongside and re-run; those checks verify transcription fidelity
against the original exercises and are the only guard against a
transcription error that is internally consistent.

---

## 12. Read every feedback message of the bank — DONE 2026-12-24

**Decision (owner, 2026-12-24, review «Revisió a cegues», point C3):** the 3,087 `diag` messages are read in full, two
sheets per round, each round with its own sentence-by-sentence review artifact before the ZIP.
**Done:** the 40 items an external review had flagged plus `165`-style neighbours in the same items, and all of sheet 12's
69 items whose wrong options used to spell out their own error (every value recomputed: `243`, `248a`, `248c`, `249a`,
`306c` did not match their explanation). `tests/test_missatges.py` now holds the machine-checkable part.
**What to look for, from what was found:** a value the explanation does not produce (recompute the wrong calculation); a
generic `TAX` text glued by `DT()` that talks about another topic; a message that calls wrong a method that gives the
right answer; a hint or `res` that shows a false chain of equalities.
**Round 1 (2026-12-24): sheets 1 and 2 read in full**, plus `161`, `164` and `244`: 93 items changed (58 messages or values
rewritten, 62 repeated or misplaced tails cut). Main causes, to look for in the next rounds: `SIGNE_FINAL` («Revisa quin dels
dos termes és més gran en valor absolut») where both terms have the same sign or the error is a bracket; a `DT()` extra that
already says everything, followed by a generic text that repeats or contradicts it (`FACTOR_OBLIDAT`, `NOUS_I_ZEROS`,
`REGLA_NOMES_QUOCIENT`); «Has restat en l'ordre equivocat» where nothing is subtracted; values needing two errors when the
message names one. The items of sheet 1 come from generators (`FQ` in `c_fraccions.py`, where a text starting with `PROPI` is
the whole message; `item_periodic`, `item_tipus`, `item_mcm`): fix the generator, never `data/`.
**Round 2 (2026-12-24): sheets 3 and 4 read in full**: 55 items changed (58 options, 15 tails cut). Mostly values that the message
does not produce: hand-typed lists of terms in `c_successions.py` (exercises 47–48) and three generator bugs in
`c_polinomis.py`: `RUFFINI_QUOCIENT_GRAU` («un grau de més») added 1 to the leading coefficient instead of raising the degree;
the «arrel oposada» options of `67d`–`67f` only flipped signs; `68c`/`68d` told the student to change the dividend's sign and
never said that the remainder changes sign too. Check every value by computing the wrong calculation, never by eye.
**Round 3 (2026-12-24): sheets 5 and 6 read in full**: 91 items changed. Worst finds: a right answer marked wrong (`80b`, `80f`:
«Sense solució» next to «Sense solucions reals»), the same wrong option twice in another order (`80g`, `84a`) or in other words
(`81c`, `81e`), and swapped messages (`86e`). Also: the filler «right answer + 1» of the `76` generator; «divided by $a$ instead of
$2a$» explained as an unsimplified fraction or a badly divided common factor (`80d`, `84f`, all of `82`); systems where the wrong
sign is in $y$ but the message explained $x$ (`85`, `88`). When reading, compare the options with each other as answers, not as text.
**Round 4 (2026-12-24): sheets 7 and 8 read in full**: 51 items changed. Worst find: `124b` offered `\sqrt{48+4^2}` with a false
«≈8,25» as a wrong option, and it is exactly 8, the right answer. After it, every numeric option of the bank was evaluated against
its right option and every «≈» recomputed (one-off script, 1,491 options): nothing else left, only non-reduced forms that are wrong
on purpose (`340`, `5`, `20a`). Also: «Aquest valor no coincideix…» texts that never named the error (perimeters, trapezia), areas
of polygons whose option did not match the named slip, `POTENCIA_10` of the `286` generator a thousand times off (now «forgot one
zero»), options in km or m that the calculation gives in cm (`160a`, `286`), and `$1:4{,}00$` (`288`).
**Round 5 (2026-12-24): sheets 9 and 10 read in full**: 67 items changed, almost all in sheet 9 (`c_cossos.py`). Main cause: options
that were a round number near the answer with the text «No coincideix amb …: revisa…», which names no slip; each one now is the
result of one named slip (base area not halved, one face pair forgotten, height taken as apothem, slant height as hypotenuse).
Totals whose option was only the unhalved lateral area, without the base (`177`, `179a`). A false statement: «apotema i costat
coincideixen en el quadrat» (`172`). Sheet 10 was mostly right: `303b`, the generic texts of `212` and `368`, a raw `\emph` (`200c`).
**Round 6 (2026-12-24): sheets 11 and 12 read in full, the last ones**: 82 items changed, 58 of them only straight quotes turned into
«» or generic tails cut. All counts recomputed from the data lists. Worst finds: `226c` offered `12 %` as wrong next to the right
`6/50=0,12` and called it the percentage of another sport; `316a` closed with the conditional-probability tail, which says the
opposite of what that item needs; leftovers of a translation (`223b` «that is», `235b` «calidria»).
**Finished.** The 3,087 messages have been read once. Messages of new items must name the slip that gives exactly that value: compute
the wrong calculation before writing it, and compare every wrong option with the right one as an answer, not as text.

## Invariants — do not break these

These are load-bearing. Each has a test; if you find yourself editing the
test to make your change pass, stop and reconsider.

1. **Emitted verification codes must keep working.** `tools/codi-ordre.json`
   is append-only and keyed by id. Presentation order (`data/fullN.js`) and
   coding order are deliberately decoupled — reordering presentation is free,
   reordering `codi-ordre.json` invalidates every code a student has already
   submitted. Test: "l'ordre de codificació és append-only" in
   `tests/codi.test.js`.

2. **The RC4 format has two hard ceilings: 217 items per sheet and 12
   sheets.** Both used to overflow *silently*, producing a code that reported
   `integre: true` with all work lost. They are now explicit
   (`MAX_ITEMS`, `MAX_FULLS` in `js/codi.js`) and checked at build time
   (`comprova_sostres()` in `tools/build_codi.py`). Sheet 1 is at 144/217
   (66 %). Passing either ceiling needs a new format (RC4), not a patch.

3. **Nothing from the student answer sheet enters `innerHTML` unescaped.**
   The `grup` and `alumne` fields come from a form students fill in. Use
   `escapa()`, which covers `& < > " '` — the quotes matter because it is
   used inside `data-alumne="…"` attributes. Tests: "El full de respostes no
   pot injectar res a la pàgina" in `tests/analitzador.test.js`.

4. **An optional decoration must never take down the exercise.** This is the
   `teoria.js` lesson. Any call to an optional feature from the top level of
   a controller goes inside `try`/`catch`. Test: "Una decoració trencada no
   pot tombar l'exercici" in `tests/test_a11y.js`.

5. **`js/` is ES5 on purpose.** No arrow functions, no `let`/`const`, no
   template literals, no `fetch` without an `XMLHttpRequest` fallback. Verify
   with a grep before committing; the one modern API that slipped in broke
   the practice page.

6. **The build is deterministic.** Same input, byte-identical output. If your
   change makes a rebuild produce an unexpected diff, that is the bug.

7. **Tests must not be weakened to pass.** Two tests in this repo were
   written against snapshots ("the last four items", "under 600 characters")
   and went stale as the bank grew. They were rewritten to check the
   *property* (relative order; characters-per-item with a ceiling derived
   from the bank size), not the number. Do the same: if a test fails because
   the world legitimately changed, fix the test's *shape*, and say so
   explicitly in the commit and to the human.

8. **Figures accompany the enunciat, they do not replace it.** Measurements
   stay in the text so the exercise is solvable with a screen reader.
   `lib._valida()` enforces `role="img"`, `<title>`, a `viewBox`, no fixed
   width/height, and no `$` inside SVG. A `cota()` with empty text draws
   nothing — do not reintroduce empty dimension lines.

9. **Never cote a measurement the enunciat does not give.** If you need a
   pyramid drawn but only have the base area, pass `etq_costat=False` to
   `piramide_regular()` rather than inventing a side length.
