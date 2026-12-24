/* Generat per tools/build.py — no editeu aquest fitxer a mà. */
window.FULL = {
 "full": 5,
 "titol": "Full 5 — Equacions i sistemes",
 "subtitol": "Equacions de primer i segon grau, sistemes d'equacions lineals i problemes que es resolen plantejant-los.",
 "blocs": [
  {
   "id": "primer_grau",
   "titol": "Equacions de primer grau",
   "descripcio": "Equacions amb parèntesis i amb un o diversos denominadors.",
   "items": [
    "350a",
    "350b",
    "76a",
    "76b",
    "76c",
    "76d",
    "76e",
    "76f",
    "77a",
    "77b",
    "77c",
    "77d",
    "75a",
    "75b",
    "75c",
    "75d",
    "75e",
    "75f",
    "78a",
    "78b",
    "78c",
    "78d",
    "78e",
    "78f",
    "79a",
    "79b",
    "79c",
    "79d",
    "79e"
   ]
  },
  {
   "id": "formula_general",
   "titol": "Segon grau: fórmula i discriminant",
   "descripcio": "Fórmula general i nombre de solucions segons el discriminant.",
   "items": [
    "351a",
    "351b",
    "80a",
    "80b",
    "80c",
    "80d",
    "80e",
    "80f",
    "80g",
    "81a",
    "81b",
    "81c",
    "81d",
    "81e",
    "81f",
    "81g"
   ]
  },
  {
   "id": "factoritzacio",
   "titol": "Segon grau: factor comú i factorització",
   "descripcio": "Equacions incompletes, ja factoritzades i que cal reordenar.",
   "items": [
    "352a",
    "352b",
    "82a",
    "82b",
    "82c",
    "82d",
    "82e",
    "82f",
    "82g",
    "82h",
    "82i",
    "83a",
    "83b",
    "83c",
    "83d",
    "83e",
    "83f",
    "84a",
    "84b",
    "84c",
    "84d",
    "84e",
    "84f",
    "84g"
   ]
  },
  {
   "id": "sistemes",
   "titol": "Sistemes d'equacions",
   "descripcio": "Substitució, igualació i reducció, amb denominadors i parèntesis.",
   "items": [
    "353a",
    "353b",
    "85a",
    "85b",
    "85c",
    "85d",
    "85e",
    "85f",
    "85g",
    "85h",
    "86a",
    "86b",
    "86c",
    "86d",
    "86e",
    "86f",
    "88a",
    "88b",
    "88c",
    "88d",
    "88e",
    "88f",
    "89a",
    "89b",
    "89c",
    "89d",
    "87"
   ]
  },
  {
   "id": "problemes",
   "titol": "Problemes amb equacions i sistemes",
   "descripcio": "Problemes d'edats, nombres, preus i geometria que es plantegen amb una equació o un sistema.",
   "items": [
    "90",
    "91",
    "92",
    "93",
    "94",
    "95",
    "96",
    "97",
    "98",
    "99",
    "100"
   ],
   "avancat": true
  }
 ],
 "errors": {
  "FACTOR_OBLIDAT": "T'has deixat pel camí un dels factors en combinar els exponents.",
  "ORDRE_MULTIPLICACIO_DIVISIO": "La divisió i la multiplicació tenen la mateixa prioritat i es fan d'esquerra a dreta: no es pot agrupar la multiplicació primer perquè \"queda més bé\".",
  "PARITAT_EXPONENT": "Revisa la paritat de l'exponent: amb exponent parell, una base negativa dona resultat positiu; amb exponent senar, el resultat es queda negatiu.",
  "POTENCIA_COM_PRODUCTE": "$x^2$ no és $2x$: és $x\\cdot x$. Prova-ho amb $x=3$, que dona $9$ i no $6$.",
  "PRODUCTE_CREUAT": "Per multiplicar fraccions es fa numerador per numerador i denominador per denominador. Creuar-los és el que es fa per COMPARAR-les, no per multiplicar-les.",
  "SIGNE_FINAL": "El resultat té el signe canviat. Revisa quin dels dos termes és més gran en valor absolut.",
  "SIGNE_PRODUCTE": "Revisa la regla dels signes del producte: signes diferents donen resultat negatiu.",
  "SIGNE_QUOCIENT": "Revisa la regla dels signes del quocient: signes diferents donen resultat negatiu.",
  "SUMA_EN_LLOC_RESTA": "Sumar un nombre negatiu és restar-lo.",
  "VEREDICTE_INVERTIT": "El veredicte (cert/fals, o sí/no) que has triat és l'oposat del correcte: torna a comprovar la condició amb els valors concrets de l'enunciat."
 },
 "items": [
  {
   "id": "351a",
   "ex": 351,
   "ap": "a",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula el discriminant d'aquesta equació de segon grau. Recorda: a $ax^2+bx+c=0$, el discriminant és $\\Delta=b^2-4ac$.",
   "enunciat": "$x^2+5x+4=0$",
   "opcions": [
    "$\\Delta=9$",
    "$\\Delta=-6$",
    "$\\Delta=41$",
    "$\\Delta=21$"
   ],
   "pistes": [
    "Aquí $a=1$, $b=5$ i $c=4$.",
    "$\\Delta=5^2-4\\cdot1\\cdot4$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiJGJeMj01XjI9MjUkLCBubyAkMlxcY2RvdDU9MTAkLiIsICJIYXMgc3VtYXQgJDRhYyQuIExhIGbDs3JtdWxhIGVsIFJFU1RBOiAkMjUtMTYkLiIsICJIYXMgcmVzdGF0IG5vbcOpcyBlbCAkNCQuIFPDs24gJDRcXGNkb3QgYVxcY2RvdCBjPTRcXGNkb3QxXFxjZG90ND0xNiQuIl0sICJlcnIiOiBbIiIsICJQT1RFTkNJQV9DT01fUFJPRFVDVEUiLCAiU1VNQV9FTl9MTE9DX1JFU1RBIiwgIkZBQ1RPUl9PQkxJREFUIl0sICJyZXMiOiBbIiRhPTEsXFwgYj01LFxcIGM9NCQiLCAiJFxcRGVsdGE9NV4yLTRcXGNkb3QxXFxjZG90ND0yNS0xNj05JCJdfQ=="
  },
  {
   "id": "351b",
   "ex": 351,
   "ap": "b",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula el discriminant d'aquesta equació de segon grau. Recorda: a $ax^2+bx+c=0$, el discriminant és $\\Delta=b^2-4ac$.",
   "enunciat": "$x^2-6x+5=0$",
   "opcions": [
    "$\\Delta=16$",
    "$\\Delta=-56$",
    "$\\Delta=56$",
    "$\\Delta=-32$"
   ],
   "pistes": [
    "Aquí $a=1$, $b=-6$ i $c=5$.",
    "$\\Delta=(-6)^2-4\\cdot1\\cdot5$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiJCgtNileMj0rMzYkLCBubyAkLTM2JC4iLCAiSGFzIHN1bWF0ICQ0YWMkLiBMYSBmw7NybXVsYSBlbCBSRVNUQTogJDM2LTIwJC4iLCAiJGJeMj0oLTYpXjI9MzYkLCBubyAkMlxcY2RvdCgtNik9LTEyJC4iXSwgImVyciI6IFsiIiwgIlBBUklUQVRfRVhQT05FTlQiLCAiU1VNQV9FTl9MTE9DX1JFU1RBIiwgIlBPVEVOQ0lBX0NPTV9QUk9EVUNURSJdLCAicmVzIjogWyIkYT0xLFxcIGI9LTYsXFwgYz01JCIsICIkXFxEZWx0YT0oLTYpXjItNFxcY2RvdDFcXGNkb3Q1PTM2LTIwPTE2JCJdfQ=="
  },
  {
   "id": "80a",
   "ex": 80,
   "ap": "a",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol les equacions de segon grau aplicant-hi la fórmula general.",
   "enunciat": "$x^2-5x+6=0$",
   "opcions": [
    "$x=2,\\ 3$",
    "$x=1,\\ 6$",
    "$x=-2,\\ -3$",
    "$x=3$ (doble)"
   ],
   "pistes": [
    "Identifica $a$, $b$ i $c$ amb el seu signe: aquí $a=1$, $b=-5$ i $c=6$.",
    "Calcula primer $\\Delta=(-5)^2-4\\cdot 1\\cdot 6$. Si surt negatiu, no hi ha solucions reals; si no, aplica $x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiUmV2aXNhIGxhIGbDs3JtdWxhOiBubyBuJ2hpIGhhIHByb3UgZGUgZGVzY29tcG9uZHJlICQ2JCBjb20gYSBwcm9kdWN0ZSBkZSBkb3MgZmFjdG9ycywgY2FsIGFwbGljYXIgJHg9XFxmcmFjey1iXFxwbVxcc3FydFxcRGVsdGF9ezJhfSQuIiwgIlJldmlzYSBlbCBzaWduZSBkZSAkLWIkIGFsIG51bWVyYWRvcjogYW1iICRiPS01JCwgZWwgbnVtZXJhZG9yIGRlIGxhIGbDs3JtdWxhIHBvcnRhICQrNSQsIGkgbGVzIGR1ZXMgc29sdWNpb25zIHN1cnRlbiBwb3NpdGl2ZXMuIiwgIkVsIGRpc2NyaW1pbmFudCAkXFxEZWx0YT0xJCDDqXMgcG9zaXRpdSAobm8gemVybyk6IGhpIGhhIERVRVMgc29sdWNpb25zIGRpZmVyZW50cywgbm8gdW5hIGRlIGRvYmxlLiJdLCAiZXJyIjogWyIiLCAiUFJPRFVDVEVfQ1JFVUFUIiwgIlNJR05FX1FVT0NJRU5UIiwgIlZFUkVESUNURV9JTlZFUlRJVCJdLCAicmVzIjogWyIkYT0xLFxcIGI9LTUsXFwgYz02JDogJFxcRGVsdGE9KC01KV4yLTRcXGNkb3QxXFxjZG90Nj0yNS0yND0xJCIsICIkeD1cXGRmcmFjezVcXHBtXFxzcXJ0ezF9fXsyfSQiLCAiJHg9MixcXCAzJCJdfQ=="
  },
  {
   "id": "80b",
   "ex": 80,
   "ap": "b",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol les equacions de segon grau aplicant-hi la fórmula general.",
   "enunciat": "$2x^2-4x+13=0$",
   "opcions": [
    "$x=1\\pm\\dfrac{\\sqrt{30}}{2}$",
    "$x=1$ (doble)",
    "Sense solucions reals",
    "$x=-1,\\ 1$"
   ],
   "pistes": [
    "Identifica $a$, $b$ i $c$ amb el seu signe: aquí $a=2$, $b=-4$ i $c=13$.",
    "Calcula primer $\\Delta=(-4)^2-4\\cdot 2\\cdot 13$. Si surt negatiu, no hi ha solucions reals; si no, aplica $x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgc3VtYXQgJDRhYyQgZW4gY29tcHRlcyBkZSByZXN0YXItbG86ICRcXERlbHRhPTE2LTEwND0tODgkLCBuZWdhdGl1LiIsICJVbiBkaXNjcmltaW5hbnQgbmVnYXRpdSB2b2wgZGlyIHF1ZSBOTyBoaSBoYSBjYXAgc29sdWNpw7MgcmVhbCwgbmkgdGFuIHNvbHMgdW5hIGRlIGRvYmxlOiB0b3JuYSBhIGNhbGN1bGFyICRcXERlbHRhPWJeMi00YWMkLiIsICIiLCAiUmV2aXNhIGVsIGPDoGxjdWwgZGVsIGRpc2NyaW1pbmFudCBhbWIgY3VyYTogJFxcRGVsdGE9KC00KV4yLTRcXGNkb3QyXFxjZG90MTM9MTYtMTA0PS04OCQsIG5lZ2F0aXUuIl0sICJlcnIiOiBbIlNVTUFfRU5fTExPQ19SRVNUQSIsICJQQVJJVEFUX0VYUE9ORU5UIiwgIiIsICJTSUdORV9QUk9EVUNURSJdLCAicmVzIjogWyIkYT0yLFxcIGI9LTQsXFwgYz0xMyQ6ICRcXERlbHRhPSgtNCleMi00XFxjZG90MlxcY2RvdDEzPTE2LTEwND0tODgkIiwgIkNvbSBxdWUgJFxcRGVsdGE8MCQsIGwnZXF1YWNpw7Mgbm8gdMOpIHNvbHVjaW9ucyByZWFscy4iXX0="
  },
  {
   "id": "80c",
   "ex": 80,
   "ap": "c",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol les equacions de segon grau aplicant-hi la fórmula general.",
   "enunciat": "$x^2+8x+16=0$",
   "opcions": [
    "$x=-8$ (doble)",
    "Sense solucions reals",
    "$x=-4$ (doble)",
    "$x=-4,\\ 4$"
   ],
   "pistes": [
    "Identifica $a$, $b$ i $c$ amb el seu signe: aquí $a=1$, $b=8$ i $c=16$.",
    "Calcula primer $\\Delta=8^2-4\\cdot 1\\cdot 16$. Si surt negatiu, no hi ha solucions reals; si no, aplica $x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJSZXZpc2EgbGEgZGl2aXNpw7MgZmluYWwgZW50cmUgJDJhPTIkOiBlbCBudW1lcmFkb3IgJC04XFxwbTAkIGVzIGRpdmlkZWl4IFRPVCBlbnRyZSAkMiQsIG5vIGVzIHF1ZWRhIHNlbnNlIGRpdmlkaXIuIiwgIiRcXERlbHRhPTAkIG5vIHZvbCBkaXIgcXVlIG5vIGhpIGhhZ2kgc29sdWNpb25zIHJlYWxzOiB2b2wgZGlyIHF1ZSBuJ2hpIGhhIGV4YWN0YW1lbnQgdW5hIChkb2JsZSkuIiwgIiIsICJRdWFuICRcXERlbHRhPTAkIG5vbcOpcyBoaSBoYSBVTkEgc29sdWNpw7MgKGRvYmxlKSwgbm8gZHVlcyBkZSBzaWduZSBvcG9zYXQ6IHJldmlzYSBlbCBzaWduZSBkZSAkLWIkIGFsIG51bWVyYWRvci4iXSwgImVyciI6IFsiT1JEUkVfTVVMVElQTElDQUNJT19ESVZJU0lPIiwgIlZFUkVESUNURV9JTlZFUlRJVCIsICIiLCAiU0lHTkVfUVVPQ0lFTlQiXSwgInJlcyI6IFsiJGE9MSxcXCBiPTgsXFwgYz0xNiQ6ICRcXERlbHRhPSg4KV4yLTRcXGNkb3QxXFxjZG90MTY9NjQtNjQ9MCQiLCAiJHg9XFxkZnJhY3stOFxccG1cXHNxcnR7MH19ezJ9JCIsICIkeD0tNCQgKGRvYmxlKSJdfQ=="
  },
  {
   "id": "80d",
   "ex": 80,
   "ap": "d",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol les equacions de segon grau aplicant-hi la fórmula general.",
   "enunciat": "$3x^2+2x-16=0$",
   "opcions": [
    "$x=-\\dfrac{8}{3},\\ -2$",
    "$x=-\\dfrac{8}{3},\\ 2$",
    "$x=-\\dfrac{4}{3},\\ 1$",
    "$x=\\dfrac{8}{3},\\ -2$"
   ],
   "pistes": [
    "Identifica $a$, $b$ i $c$ amb el seu signe: aquí $a=3$, $b=2$ i $c=-16$.",
    "Calcula primer $\\Delta=2^2-4\\cdot 3\\cdot (-16)$. Si surt negatiu, no hi ha solucions reals; si no, aplica $x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJSZXZpc2EgZWwgc2lnbmUgZGUgbGEgc2Vnb25hIHNvbHVjacOzOiAkXFxmcmFjey0yKzE0fXs2fT1cXGZyYWN7MTJ9ezZ9PTIkLCBwb3NpdGl1LiIsICIiLCAiSGFzIGRpdmlkaXQgZW50cmUgJDEyJC4gRWwgZGVub21pbmFkb3IgZGUgbGEgZsOzcm11bGEgw6lzICQyYT02JC4iLCAiUmV2aXNhIGVsIHNpZ25lIGRlICQtYiQgYWwgbnVtZXJhZG9yOiBhbWIgJGI9MiQsIGVsIG51bWVyYWRvciBwb3J0YSAkLTIkLiJdLCAiZXJyIjogWyJTSUdORV9GSU5BTCIsICIiLCAiT1JEUkVfTVVMVElQTElDQUNJT19ESVZJU0lPIiwgIlNJR05FX1FVT0NJRU5UIl0sICJyZXMiOiBbIiRhPTMsXFwgYj0yLFxcIGM9LTE2JDogJFxcRGVsdGE9KDIpXjItNFxcY2RvdDNcXGNkb3QoLTE2KT00KzE5Mj0xOTYkIiwgIiR4PVxcZGZyYWN7LTJcXHBtXFxzcXJ0ezE5Nn19ezZ9JCIsICIkeD0tXFxkZnJhY3s4fXszfSxcXCAyJCJdfQ=="
  },
  {
   "id": "80e",
   "ex": 80,
   "ap": "e",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol les equacions de segon grau aplicant-hi la fórmula general.",
   "enunciat": "$x^2-2x+1=0$",
   "opcions": [
    "Sense solucions reals",
    "$x=1,\\ -1$",
    "$x=2$ (doble)",
    "$x=1$ (doble)"
   ],
   "pistes": [
    "Identifica $a$, $b$ i $c$ amb el seu signe: aquí $a=1$, $b=-2$ i $c=1$.",
    "Calcula primer $\\Delta=(-2)^2-4\\cdot 1\\cdot 1$. Si surt negatiu, no hi ha solucions reals; si no, aplica $x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyIkXFxEZWx0YT0wJCBubyB2b2wgZGlyIHF1ZSBubyBoaSBoYWdpIHNvbHVjaW9ucyByZWFsczogdm9sIGRpciBxdWUgbidoaSBoYSBleGFjdGFtZW50IHVuYSAoZG9ibGUpLiIsICJRdWFuICRcXERlbHRhPTAkIG5vbcOpcyBoaSBoYSBVTkEgc29sdWNpw7MgKGRvYmxlKTogcmV2aXNhIGVsIHNpZ25lIGRlICQtYiQgYWwgbnVtZXJhZG9yLCBhbWIgJGI9LTIkIGVsIG51bWVyYWRvciBwb3J0YSAkKzIkLiIsICJSZXZpc2EgbGEgZGl2aXNpw7MgZmluYWwgZW50cmUgJDJhPTIkOiBlbCBudW1lcmFkb3IgJDJcXHBtMCQgZXMgZGl2aWRlaXggZW50cmUgJDIkLCBpIGRvbmEgJDEkLCBubyAkMiQuIiwgIiJdLCAiZXJyIjogWyJWRVJFRElDVEVfSU5WRVJUSVQiLCAiU0lHTkVfUVVPQ0lFTlQiLCAiT1JEUkVfTVVMVElQTElDQUNJT19ESVZJU0lPIiwgIiJdLCAicmVzIjogWyIkYT0xLFxcIGI9LTIsXFwgYz0xJDogJFxcRGVsdGE9KC0yKV4yLTRcXGNkb3QxXFxjZG90MT00LTQ9MCQiLCAiJHg9XFxkZnJhY3syXFxwbVxcc3FydHswfX17Mn0kIiwgIiR4PTEkIChkb2JsZSkiXX0="
  },
  {
   "id": "80f",
   "ex": 80,
   "ap": "f",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol les equacions de segon grau aplicant-hi la fórmula general.",
   "enunciat": "$7x^2-3x+1=0$",
   "opcions": [
    "Sense solucions reals",
    "$x=-\\dfrac{3}{14},\\ \\dfrac{3}{14}$",
    "$x=\\dfrac{3}{14}$ (doble)",
    "$x=\\dfrac{3\\pm\\sqrt{37}}{14}$"
   ],
   "pistes": [
    "Identifica $a$, $b$ i $c$ amb el seu signe: aquí $a=7$, $b=-3$ i $c=1$.",
    "Calcula primer $\\Delta=(-3)^2-4\\cdot 7\\cdot 1$. Si surt negatiu, no hi ha solucions reals; si no, aplica $x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiUmV2aXNhIGVsIGPDoGxjdWwgZGVsIGRpc2NyaW1pbmFudDogJFxcRGVsdGE9KC0zKV4yLTRcXGNkb3Q3XFxjZG90MT05LTI4PS0xOSQsIG5lZ2F0aXUuIiwgIlVuIGRpc2NyaW1pbmFudCBuZWdhdGl1IHZvbCBkaXIgcXVlIE5PIGhpIGhhIGNhcCBzb2x1Y2nDsyByZWFsLCBuaSB0YW4gc29scyB1bmEgZGUgZG9ibGU6IHRvcm5hIGEgY2FsY3VsYXIgJFxcRGVsdGE9Yl4yLTRhYyQuIiwgIkhhcyBzdW1hdCAkNGFjJCBlbiBjb21wdGVzIGRlIHJlc3Rhci1sbzogJFxcRGVsdGE9OS0yOD0tMTkkLCBuZWdhdGl1LiJdLCAiZXJyIjogWyIiLCAiU0lHTkVfUFJPRFVDVEUiLCAiUEFSSVRBVF9FWFBPTkVOVCIsICJTVU1BX0VOX0xMT0NfUkVTVEEiXSwgInJlcyI6IFsiJGE9NyxcXCBiPS0zLFxcIGM9MSQ6ICRcXERlbHRhPSgtMyleMi00XFxjZG90N1xcY2RvdDE9OS0yOD0tMTkkIiwgIkNvbSBxdWUgJFxcRGVsdGE8MCQsIGwnZXF1YWNpw7Mgbm8gdMOpIHNvbHVjaW9ucyByZWFscy4iXX0="
  },
  {
   "id": "80g",
   "ex": 80,
   "ap": "g",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol les equacions de segon grau aplicant-hi la fórmula general.",
   "enunciat": "$-x^2-4x+5=0$",
   "opcions": [
    "$x=-10,\\ 2$",
    "$x=5,\\ -1$",
    "$x=-5,\\ 1$",
    "Sense solucions reals"
   ],
   "pistes": [
    "Identifica $a$, $b$ i $c$ amb el seu signe: aquí $a=-1$, $b=-4$ i $c=5$.",
    "Calcula primer $\\Delta=(-4)^2-4\\cdot (-1)\\cdot 5$. Si surt negatiu, no hi ha solucions reals; si no, aplica $x=\\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}$. Compte: com que $a$ és negatiu, el denominador $2a$ també ho és."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgZGl2aWRpdCBlbnRyZSAkLTEkLiBFbCBkZW5vbWluYWRvciBkZSBsYSBmw7NybXVsYSDDqXMgJDJhPS0yJC4iLCAiUmV2aXNhIGVsIHNpZ25lIGRlICQtYiQgYWwgbnVtZXJhZG9yOiBhbWIgJGI9LTQkLCBlbCBudW1lcmFkb3IgcG9ydGEgJCs0JDsgaSBlbCBkZW5vbWluYWRvciAkMmE9LTIkIMOpcyBuZWdhdGl1LCBjb3NhIHF1ZSB0YW1iw6kgYWZlY3RhIGVsIHNpZ25lIGZpbmFsLiIsICIiLCAiSGFzIHJlc3RhdCAkMjAkLiBDb20gcXVlICRhPS0xJCwgJC00YWMkIMOpcyAkKzIwJDogJFxcRGVsdGE9MTYrMjA9MzYkLiJdLCAiZXJyIjogWyJPUkRSRV9NVUxUSVBMSUNBQ0lPX0RJVklTSU8iLCAiU0lHTkVfUVVPQ0lFTlQiLCAiIiwgIlNJR05FX1BST0RVQ1RFIl0sICJyZXMiOiBbIiRhPS0xLFxcIGI9LTQsXFwgYz01JDogJFxcRGVsdGE9KC00KV4yLTRcXGNkb3QoLTEpXFxjZG90NT0xNisyMD0zNiQiLCAiJHg9XFxkZnJhY3s0XFxwbVxcc3FydHszNn19ey0yfSQiLCAiJHg9LTUsXFwgMSQiXX0="
  },
  {
   "id": "81a",
   "ex": 81,
   "ap": "a",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Sense resoldre-les, esbrina el nombre de solucions d'aquestes equacions.",
   "enunciat": "$x^2+5x+6=0$",
   "opcions": [
    "Cap solució real",
    "2 solucions",
    "3 solucions",
    "1 solució (doble)"
   ],
   "pistes": [
    "No cal resoldre l'equació: només calcula el discriminant $\\Delta=b^2-4ac$ i mira'n el signe.",
    "Aquí $\\Delta=5^2-4\\cdot 1\\cdot 6$: compte amb els signes. Després: $\\Delta>0$, dues solucions; $\\Delta=0$, una (doble); $\\Delta<0$, cap de real."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJSZXZpc2EgZWwgY8OgbGN1bCBkZSAkXFxEZWx0YT1iXjItNGFjJCBhbWIgZWxzIHNpZ25lcyBjb3JyZWN0ZXMgZGUgJGEkLCAkYiQgaSAkYyQ6IHVuIGVycm9yIGRlIHNpZ25lIGFxdcOtIGNhbnZpYSBjb21wbGV0YW1lbnQgZWwgdmVyZWRpY3RlLiIsICIiLCAiVW5hIGVxdWFjacOzIGRlIHNlZ29uIGdyYXUgdMOpIGNvbSBhIG1vbHQgJDIkIHNvbHVjaW9ucy4iLCAiTWlyYSBlbCBzaWduZSBkZWwgZGlzY3JpbWluYW50LiBQb3NpdGl1OiBkdWVzIHNvbHVjaW9ucy4gWmVybzogdW5hIGRlIGRvYmxlLiBOZWdhdGl1OiBjYXAgZGUgcmVhbC4iXSwgImVyciI6IFsiU0lHTkVfUFJPRFVDVEUiLCAiIiwgIlBBUklUQVRfRVhQT05FTlQiLCAiVkVSRURJQ1RFX0lOVkVSVElUIl0sICJyZXMiOiBbIiRhPTEsXFwgYj01LFxcIGM9NiQ6ICRcXERlbHRhPSg1KV4yLTRcXGNkb3QxXFxjZG90Nj0yNS0yND0xJCIsICIkXFxEZWx0YT4wJCAkXFxSaWdodGFycm93JCAyIHNvbHVjaW9ucyJdfQ=="
  },
  {
   "id": "81b",
   "ex": 81,
   "ap": "b",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Sense resoldre-les, esbrina el nombre de solucions d'aquestes equacions.",
   "enunciat": "$-2x^2-6x+8=0$",
   "opcions": [
    "3 solucions",
    "Cap solució real",
    "2 solucions",
    "1 solució (doble)"
   ],
   "pistes": [
    "No cal resoldre l'equació: només calcula el discriminant $\\Delta=b^2-4ac$ i mira'n el signe.",
    "Aquí $\\Delta=(-6)^2-4\\cdot (-2)\\cdot 8$: compte amb els signes. Després: $\\Delta>0$, dues solucions; $\\Delta=0$, una (doble); $\\Delta<0$, cap de real."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJVbmEgZXF1YWNpw7MgZGUgc2Vnb24gZ3JhdSB0w6kgY29tIGEgbW9sdCAkMiQgc29sdWNpb25zLiIsICJSZXZpc2EgZWwgY8OgbGN1bCBkZSAkXFxEZWx0YT1iXjItNGFjJCBhbWIgZWxzIHNpZ25lcyBjb3JyZWN0ZXMgZGUgJGEkLCAkYiQgaSAkYyQ6IHVuIGVycm9yIGRlIHNpZ25lIGFxdcOtIGNhbnZpYSBjb21wbGV0YW1lbnQgZWwgdmVyZWRpY3RlLiIsICIiLCAiTWlyYSBlbCBzaWduZSBkZWwgZGlzY3JpbWluYW50LiBQb3NpdGl1OiBkdWVzIHNvbHVjaW9ucy4gWmVybzogdW5hIGRlIGRvYmxlLiBOZWdhdGl1OiBjYXAgZGUgcmVhbC4iXSwgImVyciI6IFsiUEFSSVRBVF9FWFBPTkVOVCIsICJTSUdORV9QUk9EVUNURSIsICIiLCAiVkVSRURJQ1RFX0lOVkVSVElUIl0sICJyZXMiOiBbIiRhPS0yLFxcIGI9LTYsXFwgYz04JDogJFxcRGVsdGE9KC02KV4yLTRcXGNkb3QoLTIpXFxjZG90OD0zNis2ND0xMDAkIiwgIiRcXERlbHRhPjAkICRcXFJpZ2h0YXJyb3ckIDIgc29sdWNpb25zIl19"
  },
  {
   "id": "81c",
   "ex": 81,
   "ap": "c",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Sense resoldre-les, esbrina el nombre de solucions d'aquestes equacions.",
   "enunciat": "$x^2-8x+16=0$",
   "opcions": [
    "Cap solució real",
    "3 solucions",
    "1 solució (doble)",
    "2 solucions"
   ],
   "pistes": [
    "No cal resoldre l'equació: només calcula el discriminant $\\Delta=b^2-4ac$ i mira'n el signe.",
    "Aquí $\\Delta=(-8)^2-4\\cdot 1\\cdot 16$: compte amb els signes. Després: $\\Delta>0$, dues solucions; $\\Delta=0$, una (doble); $\\Delta<0$, cap de real."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJSZXZpc2EgZWwgY8OgbGN1bCBkZSAkXFxEZWx0YT1iXjItNGFjJCBhbWIgZWxzIHNpZ25lcyBjb3JyZWN0ZXMgZGUgJGEkLCAkYiQgaSAkYyQ6IHVuIGVycm9yIGRlIHNpZ25lIGFxdcOtIGNhbnZpYSBjb21wbGV0YW1lbnQgZWwgdmVyZWRpY3RlLiIsICJVbmEgZXF1YWNpw7MgZGUgc2Vnb24gZ3JhdSB0w6kgY29tIGEgbW9sdCAkMiQgc29sdWNpb25zLiIsICIiLCAiTWlyYSBlbCBzaWduZSBkZWwgZGlzY3JpbWluYW50LiBQb3NpdGl1OiBkdWVzIHNvbHVjaW9ucy4gWmVybzogdW5hIGRlIGRvYmxlLiBOZWdhdGl1OiBjYXAgZGUgcmVhbC4iXSwgImVyciI6IFsiU0lHTkVfUFJPRFVDVEUiLCAiUEFSSVRBVF9FWFBPTkVOVCIsICIiLCAiVkVSRURJQ1RFX0lOVkVSVElUIl0sICJyZXMiOiBbIiRhPTEsXFwgYj0tOCxcXCBjPTE2JDogJFxcRGVsdGE9KC04KV4yLTRcXGNkb3QxXFxjZG90MTY9NjQtNjQ9MCQiLCAiJFxcRGVsdGE9MCQgJFxcUmlnaHRhcnJvdyQgMSBzb2x1Y2nDsyAoZG9ibGUpIl19"
  },
  {
   "id": "81d",
   "ex": 81,
   "ap": "d",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Sense resoldre-les, esbrina el nombre de solucions d'aquestes equacions.",
   "enunciat": "$-x^2+x+1=0$",
   "opcions": [
    "1 solució (doble)",
    "2 solucions",
    "Cap solució real",
    "3 solucions"
   ],
   "pistes": [
    "No cal resoldre l'equació: només calcula el discriminant $\\Delta=b^2-4ac$ i mira'n el signe.",
    "Aquí $\\Delta=1^2-4\\cdot (-1)\\cdot 1$: compte amb els signes. Després: $\\Delta>0$, dues solucions; $\\Delta=0$, una (doble); $\\Delta<0$, cap de real."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJNaXJhIGVsIHNpZ25lIGRlbCBkaXNjcmltaW5hbnQuIFBvc2l0aXU6IGR1ZXMgc29sdWNpb25zLiBaZXJvOiB1bmEgZGUgZG9ibGUuIE5lZ2F0aXU6IGNhcCBkZSByZWFsLiIsICIiLCAiUmV2aXNhIGVsIGPDoGxjdWwgZGUgJFxcRGVsdGE9Yl4yLTRhYyQgYW1iIGVscyBzaWduZXMgY29ycmVjdGVzIGRlICRhJCwgJGIkIGkgJGMkOiB1biBlcnJvciBkZSBzaWduZSBhcXXDrSBjYW52aWEgY29tcGxldGFtZW50IGVsIHZlcmVkaWN0ZS4iLCAiVW5hIGVxdWFjacOzIGRlIHNlZ29uIGdyYXUgdMOpIGNvbSBhIG1vbHQgJDIkIHNvbHVjaW9ucy4iXSwgImVyciI6IFsiVkVSRURJQ1RFX0lOVkVSVElUIiwgIiIsICJTSUdORV9QUk9EVUNURSIsICJQQVJJVEFUX0VYUE9ORU5UIl0sICJyZXMiOiBbIiRhPS0xLFxcIGI9MSxcXCBjPTEkOiAkXFxEZWx0YT0oMSleMi00XFxjZG90KC0xKVxcY2RvdDE9MSs0PTUkIiwgIiRcXERlbHRhPjAkICRcXFJpZ2h0YXJyb3ckIDIgc29sdWNpb25zIl19"
  },
  {
   "id": "81e",
   "ex": 81,
   "ap": "e",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Sense resoldre-les, esbrina el nombre de solucions d'aquestes equacions.",
   "enunciat": "$x^2+8x+16=0$",
   "opcions": [
    "Cap solució real",
    "2 solucions",
    "1 solució (doble)",
    "3 solucions"
   ],
   "pistes": [
    "No cal resoldre l'equació: només calcula el discriminant $\\Delta=b^2-4ac$ i mira'n el signe.",
    "Aquí $\\Delta=8^2-4\\cdot 1\\cdot 16$: compte amb els signes. Després: $\\Delta>0$, dues solucions; $\\Delta=0$, una (doble); $\\Delta<0$, cap de real."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJSZXZpc2EgZWwgY8OgbGN1bCBkZSAkXFxEZWx0YT1iXjItNGFjJCBhbWIgZWxzIHNpZ25lcyBjb3JyZWN0ZXMgZGUgJGEkLCAkYiQgaSAkYyQ6IHVuIGVycm9yIGRlIHNpZ25lIGFxdcOtIGNhbnZpYSBjb21wbGV0YW1lbnQgZWwgdmVyZWRpY3RlLiIsICJNaXJhIGVsIHNpZ25lIGRlbCBkaXNjcmltaW5hbnQuIFBvc2l0aXU6IGR1ZXMgc29sdWNpb25zLiBaZXJvOiB1bmEgZGUgZG9ibGUuIE5lZ2F0aXU6IGNhcCBkZSByZWFsLiIsICIiLCAiVW5hIGVxdWFjacOzIGRlIHNlZ29uIGdyYXUgdMOpIGNvbSBhIG1vbHQgJDIkIHNvbHVjaW9ucy4iXSwgImVyciI6IFsiU0lHTkVfUFJPRFVDVEUiLCAiVkVSRURJQ1RFX0lOVkVSVElUIiwgIiIsICJQQVJJVEFUX0VYUE9ORU5UIl0sICJyZXMiOiBbIiRhPTEsXFwgYj04LFxcIGM9MTYkOiAkXFxEZWx0YT0oOCleMi00XFxjZG90MVxcY2RvdDE2PTY0LTY0PTAkIiwgIiRcXERlbHRhPTAkICRcXFJpZ2h0YXJyb3ckIDEgc29sdWNpw7MgKGRvYmxlKSJdfQ=="
  },
  {
   "id": "81f",
   "ex": 81,
   "ap": "f",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Sense resoldre-les, esbrina el nombre de solucions d'aquestes equacions.",
   "enunciat": "$2x^2-4x+13=0$",
   "opcions": [
    "Cap solució real",
    "1 solució (doble)",
    "Infinites solucions",
    "2 solucions"
   ],
   "pistes": [
    "No cal resoldre l'equació: només calcula el discriminant $\\Delta=b^2-4ac$ i mira'n el signe.",
    "Aquí $\\Delta=(-4)^2-4\\cdot 2\\cdot 13$: compte amb els signes. Després: $\\Delta>0$, dues solucions; $\\Delta=0$, una (doble); $\\Delta<0$, cap de real."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiTWlyYSBlbCBzaWduZSBkZWwgZGlzY3JpbWluYW50LiBQb3NpdGl1OiBkdWVzIHNvbHVjaW9ucy4gWmVybzogdW5hIGRlIGRvYmxlLiBOZWdhdGl1OiBjYXAgZGUgcmVhbC4iLCAiVW5hIGVxdWFjacOzIGRlIHNlZ29uIGdyYXUgdMOpIGNvbSBhIG1vbHQgJDIkIHNvbHVjaW9ucy4iLCAiUmV2aXNhIGVsIGPDoGxjdWwgZGUgJFxcRGVsdGE9Yl4yLTRhYyQgYW1iIGVscyBzaWduZXMgY29ycmVjdGVzIGRlICRhJCwgJGIkIGkgJGMkOiB1biBlcnJvciBkZSBzaWduZSBhcXXDrSBjYW52aWEgY29tcGxldGFtZW50IGVsIHZlcmVkaWN0ZS4iXSwgImVyciI6IFsiIiwgIlZFUkVESUNURV9JTlZFUlRJVCIsICJQQVJJVEFUX0VYUE9ORU5UIiwgIlNJR05FX1BST0RVQ1RFIl0sICJyZXMiOiBbIiRhPTIsXFwgYj0tNCxcXCBjPTEzJDogJFxcRGVsdGE9KC00KV4yLTRcXGNkb3QyXFxjZG90MTM9MTYtMTA0PS04OCQiLCAiJFxcRGVsdGE8MCQgJFxcUmlnaHRhcnJvdyQgQ2FwIHNvbHVjacOzIHJlYWwiXX0="
  },
  {
   "id": "81g",
   "ex": 81,
   "ap": "g",
   "bloc": "formula_general",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Sense resoldre-les, esbrina el nombre de solucions d'aquestes equacions.",
   "enunciat": "$7x^2-3x+1=0$",
   "opcions": [
    "Infinites solucions",
    "2 solucions",
    "1 solució (doble)",
    "Cap solució real"
   ],
   "pistes": [
    "No cal resoldre l'equació: només calcula el discriminant $\\Delta=b^2-4ac$ i mira'n el signe.",
    "Aquí $\\Delta=(-3)^2-4\\cdot 7\\cdot 1$: compte amb els signes. Després: $\\Delta>0$, dues solucions; $\\Delta=0$, una (doble); $\\Delta<0$, cap de real."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJVbmEgZXF1YWNpw7MgZGUgc2Vnb24gZ3JhdSB0w6kgY29tIGEgbW9sdCAkMiQgc29sdWNpb25zLiIsICJSZXZpc2EgZWwgY8OgbGN1bCBkZSAkXFxEZWx0YT1iXjItNGFjJCBhbWIgZWxzIHNpZ25lcyBjb3JyZWN0ZXMgZGUgJGEkLCAkYiQgaSAkYyQ6IHVuIGVycm9yIGRlIHNpZ25lIGFxdcOtIGNhbnZpYSBjb21wbGV0YW1lbnQgZWwgdmVyZWRpY3RlLiIsICJNaXJhIGVsIHNpZ25lIGRlbCBkaXNjcmltaW5hbnQuIFBvc2l0aXU6IGR1ZXMgc29sdWNpb25zLiBaZXJvOiB1bmEgZGUgZG9ibGUuIE5lZ2F0aXU6IGNhcCBkZSByZWFsLiIsICIiXSwgImVyciI6IFsiUEFSSVRBVF9FWFBPTkVOVCIsICJTSUdORV9QUk9EVUNURSIsICJWRVJFRElDVEVfSU5WRVJUSVQiLCAiIl0sICJyZXMiOiBbIiRhPTcsXFwgYj0tMyxcXCBjPTEkOiAkXFxEZWx0YT0oLTMpXjItNFxcY2RvdDdcXGNkb3QxPTktMjg9LTE5JCIsICIkXFxEZWx0YTwwJCAkXFxSaWdodGFycm93JCBDYXAgc29sdWNpw7MgcmVhbCJdfQ=="
  }
 ]
};
