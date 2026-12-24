# -*- coding: utf-8 -*-
"""tests/test_missatges.py — el que diuen les opcions i els missatges d'error.

PER QUÈ EXISTEIX AQUESTA PROVA

Una revisió externa (24/12/2026) va trobar tres menes de defecte que cap prova
no veia:

- **Opcions que es delaten.** Al Full 12, 69 exercicis tenien opcions
  incorrectes amb el seu propi error escrit («$17/81$, confonent-la amb la
  d'aprovar»). La bona no en portava mai: es podia encertar sense saber gens
  de probabilitat. L'explicació va al missatge (`diag`), mai a l'opció.
- **Igualtats falses** als missatges i a les resolucions («$12:24=2$»).
- **Text d'un altre tema.** `DT()` enganxa al missatge el text genèric de
  l'etiqueta, i en una àrea es llegia «Pitàgores diu que es sumen els seus
  QUADRATS».

QUAN FALLI: canvia el text de l'exercici, no la prova.
"""
import ast
import operator
import os
import re
import sys
import unittest
from fractions import Fraction as F

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from comu import PLANS  # noqa: E402

DELATA = re.compile(
    r"per error|confon|en realitat|mal comptat|comptant|sense simplificar|oblida|en comptes d|en lloc d|com si "
    r"|sumant|restant|multiplicant|dividint|calculant|comparant|agafant|repetint|invertint|intercanviant|copiant"
    r"|descomptant|sense (fer servir|combinar|ajustar|descomptar)", re.I)
# Aquí el raonament ÉS l'opció (l'exercici demana el perquè), i no diu quin error s'hi ha comès.
RAONAMENT_A_L_OPCIO = {"239d", "314c", "232c"}


def fora_de_formula(text):
    return " ".join(text.split("$")[0::2])


class LesOpcionsNoEsDelaten(unittest.TestCase):

    def test_cap_opcio_incorrecta_explica_el_seu_error(self):
        dolents = []
        for it in PLANS:
            if it["id"] in RAONAMENT_A_L_OPCIO or DELATA.search(fora_de_formula(it["opcions"][it["ok"]])):
                continue
            for i, o in enumerate(it["opcions"]):
                if i != it["ok"] and DELATA.search(fora_de_formula(o)):
                    dolents.append("%s: %s" % (it["id"], o[:110]))
        self.assertEqual(dolents, [], "\n  " + "\n  ".join(dolents))


# ------------------------------------------------------------- igualtats

OPS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}


def _val(n):
    if isinstance(n, ast.Constant) and isinstance(n.value, (int, float)):
        return F(str(n.value))
    if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.USub, ast.UAdd)):
        return -_val(n.operand) if isinstance(n.op, ast.USub) else _val(n.operand)
    if isinstance(n, ast.BinOp) and type(n.op) in OPS:
        return OPS[type(n.op)](_val(n.left), _val(n.right))
    if isinstance(n, ast.BinOp) and isinstance(n.op, ast.Pow):
        b, e = _val(n.left), _val(n.right)
        if e.denominator != 1 or abs(e) > 40:
            raise ValueError
        return b ** int(e)
    raise ValueError


def valor(t):
    """El valor exacte d'un tros de LaTeX, o None si no és només aritmètica (lletres, arrels, unitats…)."""
    s = t.replace("{,}", ".").replace("\\,", "").replace("\\left", "").replace("\\right", "")
    s = re.sub(r"\\d?frac\s*(\d)\s*(\d)(?!\d)", r"((\1)/(\2))", s)
    s = re.sub(r"\\d?frac\s*(\d)\s*\{", r"\\frac{\1}{", s)
    for _ in range(6):
        s = re.sub(r"\\d?frac\{([^{}]*)\}\{([^{}]*)\}", r"((\1)/(\2))", s)
    s = s.replace("\\cdot", "*").replace("\\times", "*").replace(":", "/")
    s = re.sub(r"\^\{([^{}]*)\}", r"**(\1)", s)
    s = re.sub(r"\^(\d)", r"**\1", s)
    s = re.sub(r"(?<![\d.])0+(?=\d)", "", s.strip())
    if not s or not re.fullmatch(r"[\d\s.+\-*/()]+", s) or re.search(r"\d\s+\d|\)\s*\(|\d\s*\(", s):
        return None
    try:
        return _val(ast.parse(s, mode="eval").body)
    except (SyntaxError, ValueError, ZeroDivisionError):
        return None


def igualtats_falses(text):
    dolentes = []
    for f in re.findall(r"\$([^$]*)\$", text or ""):
        for tros in re.split(r"\\qquad|\\quad|\\;", f):
            if re.search(r"\\ne|\\Longrightarrow|\\Rightarrow|\\to", tros):
                continue
            parts, prev = re.split(r"(=|\\approx)", tros), None
            for i in range(0, len(parts), 2):
                v = valor(parts[i])
                if v is not None and prev is not None:
                    marge = F(2, 100) * max(1, abs(v)) if parts[i - 1] != "=" else 0
                    if abs(v - prev) > marge:
                        dolentes.append(tros)
                if v is not None:
                    prev = v
    return dolentes


# Igualtats falses que l'exercici ha de dir: l'error que s'explica, o una contradicció.
A_POSTA = {
    ("1b", "diag"): "«Has fet (-15)·(-4) = -60»: és el que ha fet l'alumne",
    ("75a", "res"): "queda 66 = 52: per això l'equació no té solució",
    ("226b", "res"): "«20 % de 50 = 50·0,20»: el 50 és la dada, no el membre esquerre",
    ("223a", "res"): "«50 % de 30 = 30·0,50»: igual",
}


class LesIgualtatsSonCertes(unittest.TestCase):

    def test_missatges_pistes_i_resolucions(self):
        dolents, mirades = [], 0
        for it in PLANS:
            for camp, textos in (("diag", it["diag"]), ("pistes", it["pistes"]), ("res", it.get("res") or [])):
                for t in textos:
                    mirades += len(re.findall("=", t or ""))
                    m = igualtats_falses(t)
                    if m and (it["id"], camp) not in A_POSTA:
                        dolents.append("%s (%s): %s" % (it["id"], camp, m[0][:120]))
        self.assertGreater(mirades, 3000, "la prova ja no llegeix les fórmules")
        self.assertEqual(dolents, [], "\n  " + "\n  ".join(dolents))


# ------------------------------------------------------- textos que no hi han de ser

class CapTextForaDeLloc(unittest.TestCase):

    def _tots(self):
        for it in PLANS:
            for t in [it.get("enunciat"), it.get("encapcalament"), it.get("nota"), it.get("com")] \
                    + it["opcions"] + it["diag"] + it["pistes"] + (it.get("res") or []):
                if t:
                    yield it, t

    def test_ortografia_i_paraules_sense_sentit(self):
        dolents = ["%s: %s" % (it["id"], t[:100]) for it, t in self._tots()
                   if re.search(r"\bdóna\b|\benlloc de\b|\benlloc d'|es couen|es cou\b", t)]
        self.assertEqual(dolents, [], "\n  " + "\n  ".join(dolents))

    def test_cap_exponent_on_no_n_hi_ha(self):
        """A les progressions aritmètiques, (n-1) és un factor, no un exponent."""
        dolents = [it["id"] for it, t in self._tots() if "l'exponent de $(n-1)$" in t]
        self.assertEqual(dolents, [])

    def test_pitagores_no_surt_a_les_arees(self):
        dolents = [it["id"] for it, t in self._tots()
                   if "Pitàgores diu que es sumen" in t and re.search(r"m\$\^2\$", " ".join(it["opcions"]))]
        self.assertEqual(dolents, [])


if __name__ == "__main__":
    unittest.main(verbosity=2)
