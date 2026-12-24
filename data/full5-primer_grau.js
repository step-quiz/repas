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
  "AGRUPACIO_TERMES_MAL": "Els termes amb incògnita no s'han agrupat bé: torna a sumar-ne els coeficients un per un, amb el seu signe.",
  "AILLAMENT_INCOMPLET": "Has parat abans d'acabar d'aïllar la incògnita: encara queda una operació per desfer. Comprova-ho substituint el teu valor a l'equació original.",
  "ARITMETICA_PAS_INTERMEDI": "El plantejament és bo, però hi ha un error de càlcul en un dels passos del mig. Refes l'operació pas a pas i comprova el resultat substituint-lo a l'enunciat original.",
  "DENOMINADOR_NO_ELIMINAT": "Has operat amb la fracció sense treure-li el denominador. Multiplica els dos membres pel denominador PRIMER, i només després aïlla la incògnita.",
  "DISTRIBUCIO_INCOMPLETA": "En multiplicar un polinomi per un altre, cada terme del primer s'ha de multiplicar per TOTS els termes del segon, no només per un.",
  "ENTER_MULTIPLICA_DENOMINADOR": "En multiplicar un enter per una fracció, l'enter multiplica NOMÉS el numerador; el denominador no canvia.",
  "FACTOR_COMU_INCOMPLET": "No has tret tot el factor comú possible: revisa si encara hi ha algun nombre o alguna $x$ que es repeteixi a tots els termes.",
  "GRAUS_MAL_AGRUPATS": "Només es poden sumar o restar termes del MATEIX grau: $x^3$ amb $x^3$, $x^2$ amb $x^2$... Revisa que has agrupat els termes correctes.",
  "GRAU_PRODUCTE_MAL": "En multiplicar potències de $x$, els exponents se SUMEN: $x^a\\cdot x^b=x^{a+b}$. El grau del producte és la suma dels graus dels factors.",
  "INVERTIDA": "Has invertit la fracció. Simplificar no canvia quin terme és a dalt i quin a baix.",
  "JERARQUIA": "Primer les multiplicacions i divisions; després, les sumes i restes.",
  "MENYS_PARENTESI": "El signe $-$ davant d'un parèntesi canvia el signe de TOTS els termes de dins, no només del primer.",
  "NUMERADORS_SENSE_AJUSTAR": "Has posat el denominador comú correcte, però has copiat els numeradors tal qual. Cada numerador s'ha de multiplicar pel mateix nombre que el seu denominador.",
  "OPERACIO_INVERSA": "Has fet l'operació contrària a la que tocava per desfer el pas anterior.",
  "PARENTESI_NO_DISTRIBUIT": "No has canviat cap signe en treure el parèntesi. Restar un parèntesi vol dir restar-ne tots els termes.",
  "PRODUCTE_CREUAT": "Per multiplicar fraccions es fa numerador per numerador i denominador per denominador. Creuar-los és el que es fa per COMPARAR-les, no per multiplicar-les.",
  "SIGNE_FINAL": "El resultat té el signe canviat. Revisa quin dels dos termes és més gran en valor absolut.",
  "SIGNE_QUOCIENT": "Revisa la regla dels signes del quocient: signes diferents donen resultat negatiu.",
  "SIGNE_TERME_INDEPENDENT": "Revisa el signe del terme independent (el que no porta $x$): és fàcil perdre'l en sumar o restar.",
  "SIMPLIFICACIO_INCOMPLETA": "Encara es pot simplificar més: busca el m.c.d. del numerador i el denominador i divideix-los pel m.c.d. d'un sol cop.",
  "TERME_OBLIDAT_OPERACIO": "T'has deixat algun terme pel camí en combinar els polinomis: revisa'ls tots un per un, grau a grau."
 },
 "items": [
  {
   "id": "350a",
   "ex": 350,
   "ap": "a",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Resol aquesta equació de primer grau desfent l'única operació que acompanya la $x$.",
   "enunciat": "$x+7=12$",
   "opcions": [
    "$x=5$",
    "$x=-5$",
    "$x=19$",
    "$x=\\dfrac{12}{7}$"
   ],
   "pistes": [
    "Quina operació fa el $7$ amb la $x$?",
    "Resta $7$ als dos costats."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIGZldCBsYSByZXN0YSBhbCByZXbDqXMuIERlIHF1aW4gbm9tYnJlIGNhbCByZXN0YXI/IiwgIkVsICQ3JCBzdW1hOiBwZXIgZGVzZmVyLWhvLCBlcyByZXN0YS4iLCAiRWwgJDckIG5vIG11bHRpcGxpY2EgbGEgJHgkOiBzJ2hpIHN1bWEuIEVzIGRlc2bDoCByZXN0YW50LiJdLCAiZXJyIjogWyIiLCAiU0lHTkVfRklOQUwiLCAiT1BFUkFDSU9fSU5WRVJTQSIsICJPUEVSQUNJT19JTlZFUlNBIl0sICJyZXMiOiBbIiR4PTEyLTc9NSQiLCAiQ29tcHJvdmFjacOzOiAkNSs3PTEyJCJdfQ=="
  },
  {
   "id": "350b",
   "ex": 350,
   "ap": "b",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Resol aquesta equació de primer grau desfent l'única operació que acompanya la $x$.",
   "enunciat": "$3x=21$",
   "opcions": [
    "$x=18$",
    "$x=63$",
    "$x=7$",
    "$x=\\dfrac{1}{7}$"
   ],
   "pistes": [
    "Quina operació fa el $3$ amb la $x$?",
    "Divideix per $3$ els dos costats."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCAkMyQgbm8gc2Ugc3VtYSBhIGxhICR4JDogbGEgbXVsdGlwbGljYS4gRXMgZGVzZsOgIGRpdmlkaW50LiIsICJFbCAkMyQgbXVsdGlwbGljYTogcGVyIGRlc2Zlci1obywgZXMgZGl2aWRlaXguIiwgIiIsICJIYXMgZmV0IGxhIGRpdmlzacOzIGFsIHJldsOpcy4gUXVpbiBub21icmUgY2FsIGRpdmlkaXI/Il0sICJlcnIiOiBbIk9QRVJBQ0lPX0lOVkVSU0EiLCAiT1BFUkFDSU9fSU5WRVJTQSIsICIiLCAiSU5WRVJUSURBIl0sICJyZXMiOiBbIiR4PVxcZGZyYWN7MjF9ezN9PTckIiwgIkNvbXByb3ZhY2nDszogJDNcXGNkb3Q3PTIxJCJdfQ=="
  },
  {
   "id": "76a",
   "ex": 76,
   "ap": "a",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol aquestes equacions.",
   "enunciat": "$\\dfrac{x}{5} = 3$",
   "opcions": [
    "$x=3$",
    "$x=15$",
    "$x=-15$",
    "$x=\\dfrac{3}{5}$"
   ],
   "pistes": [
    "Multiplica els dos costats per $5$ per fer desaparèixer el denominador.",
    "$\\dfrac{x}{5}=3$ vol dir que $x$ és $5$ vegades $3$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbCBxdWUgdmFsICQzJCBubyDDqXMgbGEgJHgkLCBzaW7DsyAkXFxmcmFje3h9ezV9JC4iLCAiIiwgIiRcXGZyYWN7eH17NX0kIMOpcyBwb3NpdGl1LiBRdWluIHNpZ25lIGhhIGRlIHRlbmlyIGxhICR4JD8iLCAiSGFzIGRpdmlkaXQgZW50cmUgJDUkLiBFbCAkNSQgamEgZGl2aWRlaXggbGEgJHgkOiBwZXIgdHJldXJlJ2wsIGVzIG11bHRpcGxpY2EuIl0sICJlcnIiOiBbIkRFTk9NSU5BRE9SX05PX0VMSU1JTkFUIiwgIiIsICJFTlRFUl9NVUxUSVBMSUNBX0RFTk9NSU5BRE9SIiwgIk9QRVJBQ0lPX0lOVkVSU0EiXSwgInJlcyI6IFsiJFxcZGZyYWN7eH17NX09MyBcXDtcXExvbmdyaWdodGFycm93XFw7IHg9MTUkIl19"
  },
  {
   "id": "76b",
   "ex": 76,
   "ap": "b",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol aquestes equacions.",
   "enunciat": "$\\dfrac{x}{2} = -21$",
   "opcions": [
    "$x=-42$",
    "$x=-\\dfrac{21}{2}$",
    "$x=-21$",
    "$x=42$"
   ],
   "pistes": [
    "Multiplica els dos costats per $2$ per fer desaparèixer el denominador.",
    "$\\dfrac{x}{2}=-21$ vol dir que $x$ és $2$ vegades $-21$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIGRpdmlkaXQgZW50cmUgJDIkLiBFbCAkMiQgamEgZGl2aWRlaXggbGEgJHgkOiBwZXIgdHJldXJlJ2wsIGVzIG11bHRpcGxpY2EuIiwgIkVsIHF1ZSB2YWwgJC0yMSQgbm8gw6lzIGxhICR4JCwgc2luw7MgJFxcZnJhY3t4fXsyfSQuIiwgIkxhIG1laXRhdCBkZSBsYSAkeCQgw6lzIG5lZ2F0aXZhLiBRdWluIHNpZ25lIGhhIGRlIHRlbmlyIGxhICR4JD8iXSwgImVyciI6IFsiIiwgIk9QRVJBQ0lPX0lOVkVSU0EiLCAiREVOT01JTkFET1JfTk9fRUxJTUlOQVQiLCAiRU5URVJfTVVMVElQTElDQV9ERU5PTUlOQURPUiJdLCAicmVzIjogWyIkXFxkZnJhY3t4fXsyfT0tMjEgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4PS00MiQiXX0="
  },
  {
   "id": "76c",
   "ex": 76,
   "ap": "c",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol aquestes equacions.",
   "enunciat": "$\\dfrac{-2x}{3} = 4$",
   "opcions": [
    "$x=4$",
    "$x=6$",
    "$x=-6$",
    "$x=-2$"
   ],
   "pistes": [
    "Multiplica els dos costats per $3$ per fer desaparèixer el denominador.",
    "Després de multiplicar per $3$ queda $-2x=3\\cdot4$. Ara divideix els dos costats per $-2$, amb el seu signe."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCBxdWUgdmFsICQ0JCBubyDDqXMgbGEgJHgkLCBzaW7DsyAkXFxmcmFjey0yeH17M30kLiBDb21lbsOnYSBwZXIgdHJldXJlIGVsIGRlbm9taW5hZG9yLiIsICJDb21wdGUgYW1iIGVsIHNpZ25lOiBsYSAkeCQgdmEgbXVsdGlwbGljYWRhIHBlciAkLTIkLCBubyBwZXIgJDIkLiIsICIiLCAiVCdoYXMgZGVpeGF0IGVsIGRlbm9taW5hZG9yOiBtdWx0aXBsaWNhIHByaW1lciBlbHMgZG9zIGNvc3RhdHMgcGVyICQzJC4iXSwgImVyciI6IFsiRU5URVJfTVVMVElQTElDQV9ERU5PTUlOQURPUiIsICJTSUdORV9GSU5BTCIsICIiLCAiREVOT01JTkFET1JfTk9fRUxJTUlOQVQiXSwgInJlcyI6IFsiJFxcZGZyYWN7LTJ4fXszfT00IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgLTJ4PTEyJCIsICIkeD0tNiQiXX0="
  },
  {
   "id": "76d",
   "ex": 76,
   "ap": "d",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol aquestes equacions.",
   "enunciat": "$\\dfrac{7x}{4} = 28$",
   "opcions": [
    "$x=4$",
    "$x=-16$",
    "$x=28$",
    "$x=16$"
   ],
   "pistes": [
    "Multiplica els dos costats per $4$ per fer desaparèixer el denominador.",
    "Després de multiplicar per $4$ queda $7x=4\\cdot28$. Ara divideix els dos costats per $7$, amb el seu signe."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJUJ2hhcyBkZWl4YXQgZWwgZGVub21pbmFkb3I6IG11bHRpcGxpY2EgcHJpbWVyIGVscyBkb3MgY29zdGF0cyBwZXIgJDQkLiIsICJFbiBhcXVlc3RhIGVxdWFjacOzIG5vIGhpIGhhIGNhcCBub21icmUgbmVnYXRpdS4gUG90IHNvcnRpciB1bmEgJHgkIG5lZ2F0aXZhPyIsICJFbCBxdWUgdmFsICQyOCQgbm8gw6lzIGxhICR4JCwgc2luw7MgJFxcZnJhY3s3eH17NH0kLiBDb21lbsOnYSBwZXIgdHJldXJlIGVsIGRlbm9taW5hZG9yLiIsICIiXSwgImVyciI6IFsiREVOT01JTkFET1JfTk9fRUxJTUlOQVQiLCAiU0lHTkVfRklOQUwiLCAiRU5URVJfTVVMVElQTElDQV9ERU5PTUlOQURPUiIsICIiXSwgInJlcyI6IFsiJFxcZGZyYWN7N3h9ezR9PTI4IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgN3g9MTEyJCIsICIkeD0xNiQiXX0="
  },
  {
   "id": "76e",
   "ex": 76,
   "ap": "e",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol aquestes equacions.",
   "enunciat": "$3x = -5$",
   "opcions": [
    "$x=-5$",
    "$x=-\\dfrac{5}{3}$",
    "$x=-8$",
    "$x=\\dfrac{5}{3}$"
   ],
   "pistes": [
    "Aquí no hi ha cap denominador: la $x$ ja només porta un coeficient al davant.",
    "Divideix els dos costats per $3$. Si la divisió no és exacta, deixa el resultat en forma de fracció, amb el seu signe."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbCBxdWUgdmFsICQtNSQgbm8gw6lzIGxhICR4JCwgc2luw7MgJDN4JC4gRXQgZmFsdGEgdW4gcGFzLiIsICIiLCAiSGFzIHJlc3RhdCAkMyQuIEVsICQzJCBtdWx0aXBsaWNhIGxhICR4JDogcGVyIHRyZXVyZSdsLCBlcyBkaXZpZGVpeC4iLCAiJDN4JCDDqXMgbmVnYXRpdS4gUXVpbiBzaWduZSBoYSBkZSB0ZW5pciBsYSAkeCQ/Il0sICJlcnIiOiBbIkRFTk9NSU5BRE9SX05PX0VMSU1JTkFUIiwgIiIsICJPUEVSQUNJT19JTlZFUlNBIiwgIkVOVEVSX01VTFRJUExJQ0FfREVOT01JTkFET1IiXSwgInJlcyI6IFsiJDN4PS01IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgeD0tXFxkZnJhY3s1fXszfSQiXX0="
  },
  {
   "id": "76f",
   "ex": 76,
   "ap": "f",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol aquestes equacions.",
   "enunciat": "$\\dfrac{-3x}{2} = -25$",
   "opcions": [
    "$x=\\dfrac{25}{3}$",
    "$x=-25$",
    "$x=\\dfrac{50}{3}$",
    "$x=-\\dfrac{50}{3}$"
   ],
   "pistes": [
    "Multiplica els dos costats per $2$ per fer desaparèixer el denominador.",
    "Després de multiplicar per $2$ queda $-3x=2\\cdot(-25)$. Ara divideix els dos costats per $-3$, amb el seu signe."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJUJ2hhcyBkZWl4YXQgZWwgZGVub21pbmFkb3I6IG11bHRpcGxpY2EgcHJpbWVyIGVscyBkb3MgY29zdGF0cyBwZXIgJDIkLiIsICJFbCBxdWUgdmFsICQtMjUkIG5vIMOpcyBsYSAkeCQsIHNpbsOzICRcXGZyYWN7LTN4fXsyfSQuIENvbWVuw6dhIHBlciB0cmV1cmUgZWwgZGVub21pbmFkb3IuIiwgIiIsICJDb21wdGUgYW1iIGVsIHNpZ25lIGVuIGRpdmlkaXI6IG1lbnlzIGVudHJlIG1lbnlzLCBxdcOoIGRvbmE/Il0sICJlcnIiOiBbIkRFTk9NSU5BRE9SX05PX0VMSU1JTkFUIiwgIkVOVEVSX01VTFRJUExJQ0FfREVOT01JTkFET1IiLCAiIiwgIlNJR05FX0ZJTkFMIl0sICJyZXMiOiBbIiRcXGRmcmFjey0zeH17Mn09LTI1IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgLTN4PS01MCQiLCAiJHg9XFxkZnJhY3s1MH17M30kIl19"
  },
  {
   "id": "77a",
   "ex": 77,
   "ap": "a",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$\\dfrac{x-2}{5} = 1$",
   "opcions": [
    "$x=3$",
    "$x=\\dfrac{11}{5}$",
    "$x=7$",
    "$x=-2$"
   ],
   "pistes": [
    "Multiplica els dos costats per $5$ per eliminar el denominador.",
    "A l'esquerra et queda tot el numerador, $x-2$. Aïlla la $x$ i comprova el resultat substituint-lo a l'equació."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJUJ2hhcyBkZWl4YXQgZWwgZGVub21pbmFkb3I6IG11bHRpcGxpY2EgcHJpbWVyIGVscyBkb3MgY29zdGF0cyBwZXIgJDUkLiIsICJFbCAkNSQgZGl2aWRlaXg6IHBlciB0cmV1cmUnbCwgZXMgbXVsdGlwbGljYS4iLCAiIiwgIkhhcyByZXN0YXQgZWwgJDUkLiBFbCAkNSQgZGl2aWRlaXg6IHBlciB0cmV1cmUnbCwgZXMgbXVsdGlwbGljYS4iXSwgImVyciI6IFsiUFJPRFVDVEVfQ1JFVUFUIiwgIklOVkVSVElEQSIsICIiLCAiT1BFUkFDSU9fSU5WRVJTQSJdLCAicmVzIjogWyIkXFxkZnJhY3t4LTJ9ezV9PTEgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4LTI9NSQiLCAiJHg9NyQiXX0="
  },
  {
   "id": "77b",
   "ex": 77,
   "ap": "b",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$\\dfrac{3x+15}{6} = -7$",
   "opcions": [
    "$x=-9$",
    "$x=19$",
    "$x=-19$",
    "$x=-\\dfrac{22}{3}$"
   ],
   "pistes": [
    "Multiplica els dos costats per $6$ per eliminar el denominador.",
    "Aïlla $x$: primer passa el $15$ a l'altre costat, després divideix."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbiBwYXNzYXIgZWwgJDE1JCBhIGwnYWx0cmUgY29zdGF0LCByZXZpc2EgZWwgc2lnbmU6ICQzeD0tNDItMTUkLiIsICJSZXZpc2EgZWxzIHNpZ25lczogZWxzIGRlbHMgdGVybWVzIHF1ZSBjYW52aWVuIGRlIGNvc3RhdCBpIGVsIGRlIGwnw7psdGltYSBkaXZpc2nDsy4iLCAiIiwgIlQnaGFzIGRlaXhhdCBlbCBkZW5vbWluYWRvcjogbXVsdGlwbGljYSBwcmltZXIgZWxzIGRvcyBjb3N0YXRzIHBlciAkNiQuIl0sICJlcnIiOiBbIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iLCAiU0lHTkVfRklOQUwiLCAiIiwgIkRFTk9NSU5BRE9SX05PX0VMSU1JTkFUIl0sICJyZXMiOiBbIiRcXGRmcmFjezN4KzE1fXs2fT0tNyBcXDtcXExvbmdyaWdodGFycm93XFw7IDN4KzE1PS00MiQiLCAiJDN4PS01NyQiLCAiJHg9LTE5JCJdfQ=="
  },
  {
   "id": "77c",
   "ex": 77,
   "ap": "c",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$\\dfrac{3x}{2} + 20 = x + 25$",
   "opcions": [
    "$x=2$",
    "$x=10$",
    "$x=90$",
    "$x=-10$"
   ],
   "pistes": [
    "Multiplica tota l'equació pel m.c.m.$(2,1)=2$ per eliminar el denominador.",
    "Un cop sense fraccions, agrupa termes amb $x$ i números per separat."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbCAkMngkIGRlIGxhIGRyZXRhIGNhbnZpYSBkZSBzaWduZSBxdWFuIHBhc3NhIGEgbCdlc3F1ZXJyYS4iLCAiIiwgIkVsICQ0MCQgZGUgbCdlc3F1ZXJyYSBjYW52aWEgZGUgc2lnbmUgcXVhbiBwYXNzYSBhIGxhIGRyZXRhLiIsICJSZXZpc2EgZWxzIHNpZ25lczogZWxzIGRlbHMgdGVybWVzIHF1ZSBjYW52aWVuIGRlIGNvc3RhdCBpIGVsIGRlIGwnw7psdGltYSBkaXZpc2nDsy4iXSwgImVyciI6IFsiQVJJVE1FVElDQV9QQVNfSU5URVJNRURJIiwgIiIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIlNJR05FX0ZJTkFMIl0sICJyZXMiOiBbIk11bHRpcGxpcXVlbSBwZXIgJDIkOiAkXFxkZnJhY3szeH17Mn0rMjA9eCsyNSBcXDtcXExvbmdyaWdodGFycm93XFw7IDN4KzQwPTJ4KzUwJCIsICIkM3gtMng9NTAtNDAkIiwgIiR4PTEwJCJdfQ=="
  },
  {
   "id": "77d",
   "ex": 77,
   "ap": "d",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$\\dfrac{3x}{4} - 1 = 12 - 3x$",
   "opcions": [
    "$x=\\dfrac{52}{3}$",
    "$x=-\\dfrac{52}{15}$",
    "$x=\\dfrac{52}{15}$",
    "$x=\\dfrac{13}{3}$"
   ],
   "pistes": [
    "Multiplica tota l'equació pel m.c.m.$(4,1)=4$.",
    "Agrupa tots els termes amb $x$ a un costat (compte amb el $-3x$ de la dreta, que passa sumant)."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgcGVyZHV0IHVuIHRlcm1lIGFtYiAkeCQ6IGEgbGEgZHJldGEgdGFtYsOpIG4naGkgaGEgdW4uIiwgIlJldmlzYSBlbHMgc2lnbmVzOiBlbHMgZGVscyB0ZXJtZXMgcXVlIGNhbnZpZW4gZGUgY29zdGF0IGkgZWwgZGUgbCfDumx0aW1hIGRpdmlzacOzLiIsICIiLCAiSGFzIHBlcmR1dCB1biB0ZXJtZSBhbWIgJHgkOiBhIGwnZXNxdWVycmEgdGFtYsOpIG4naGkgaGEgdW4uIl0sICJlcnIiOiBbIkZBQ1RPUl9DT01VX0lOQ09NUExFVCIsICJTSUdORV9GSU5BTCIsICIiLCAiU0lHTkVfVEVSTUVfSU5ERVBFTkRFTlQiXSwgInJlcyI6IFsiTXVsdGlwbGlxdWVtIHBlciAkNCQ6ICRcXGRmcmFjezN4fXs0fS0xPTEyLTN4IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgM3gtND00OC0xMngkIiwgIiQzeCsxMng9NDgrNCBcXDtcXExvbmdyaWdodGFycm93XFw7IDE1eD01MiQiLCAiJHg9XFxkZnJhY3s1Mn17MTV9JCJdfQ=="
  },
  {
   "id": "75a",
   "ex": 75,
   "ap": "a",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol.",
   "enunciat": "$6(x+11) = 40 + 6(x+2)$",
   "opcions": [
    "$x=0$",
    "$x=-\\dfrac{13}{20}$",
    "Sense solució",
    "$x=-\\dfrac{7}{6}$"
   ],
   "pistes": [
    "Distribueix el $6$ a dins de cada parèntesi abans de res.",
    "Un cop distribuïts els parèntesis, agrupa els termes amb $x$ a un costat i els números a l'altre."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJQb3NhICQwJCBlbiBsbG9jIGRlIGxhICR4JDogZWxzIGRvcyBjb3N0YXRzIGRvbmVuIGVsIG1hdGVpeD8iLCAiSGFzIHN1bWF0IHByaW1lciAkNDArNiQuIEVsICQ2JCBtdWx0aXBsaWNhIGVsIHBhcsOobnRlc2ksIGkgYWl4w7IgZXMgZmEgYWJhbnMuIiwgIiIsICJFbCAkNngkIGRlIGxhIGRyZXRhIGNhbnZpYSBkZSBzaWduZSBxdWFuIHBhc3NhIGEgbCdlc3F1ZXJyYS4gUXXDqCBxdWVkYSBhbWIgJHgkPyJdLCAiZXJyIjogWyJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIkpFUkFSUVVJQSIsICIiLCAiQUdSVVBBQ0lPX1RFUk1FU19NQUwiXSwgInJlcyI6IFsiJDYoeCsxMSk9NDArNih4KzIpIFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgNngrNjY9NDArNngrMTIkIiwgIiQ2eCs2Nj02eCs1MiQ6IGVscyB0ZXJtZXMgYW1iICR4JCBlcyBjYW5jZWzCt2xlbiBpIHF1ZWRhICQ2Nj01MiQsIHVuYSBpZ3VhbHRhdCBudW3DqHJpY2EgZmFsc2EuIiwgIkNvbSBxdWUgbm8gaGkgaGEgY2FwIHZhbG9yIGRlICR4JCBxdWUgZmFjaSBjZXJ0YSBhcXVlc3RhIGlndWFsdGF0LCBsJ2VxdWFjacOzIG5vIHTDqSBzb2x1Y2nDsy4iXX0="
  },
  {
   "id": "75b",
   "ex": 75,
   "ap": "b",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol.",
   "enunciat": "$2(x-17) = x - 3(12-2x)$",
   "opcions": [
    "$x=-\\dfrac{2}{5}$",
    "$x=\\dfrac{2}{5}$",
    "$x=14$",
    "$x=-\\dfrac{2}{7}$"
   ],
   "pistes": [
    "Distribueix els dos parèntesis: el de l'esquerra ($2$) i el de la dreta, on el $-3$ afecta els dos termes de dins.",
    "Un cop sense parèntesis, agrupa els termes amb $x$ a un costat i els números a l'altre."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJSZXZpc2EgZWxzIHNpZ25lczogZWxzIGRlbHMgdGVybWVzIHF1ZSBjYW52aWVuIGRlIGNvc3RhdCBpIGVsIGRlIGwnw7psdGltYSBkaXZpc2nDsy4iLCAiIiwgIkVsICQtMzQkIGRlIGwnZXNxdWVycmEgY2FudmlhIGRlIHNpZ25lIHF1YW4gcGFzc2EgYSBsYSBkcmV0YS4iLCAiRW4gZGlzdHJpYnVpciAkLTMoMTItMngpJCBlbCBzaWduZSAkLSQgaGEgZCdhZmVjdGFyIGVscyBET1MgdGVybWVzIGRlIGRpbnM6ICQtM1xcY2RvdDEyPS0zNiQgaSAkLTNcXGNkb3QoLTJ4KT0rNngkLiJdLCAiZXJyIjogWyJTSUdORV9GSU5BTCIsICIiLCAiU0lHTkVfVEVSTUVfSU5ERVBFTkRFTlQiLCAiTUVOWVNfUEFSRU5URVNJIl0sICJyZXMiOiBbIiQyKHgtMTcpPXgtMygxMi0yeCkgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAyeC0zND14LTM2KzZ4JCIsICIkMngtMzQ9N3gtMzYgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAyeC03eD0tMzYrMzQgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAtNXg9LTIkIiwgIiR4PVxcZGZyYWN7Mn17NX0kIl19"
  },
  {
   "id": "75c",
   "ex": 75,
   "ap": "c",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol.",
   "enunciat": "$x - 5(x-2) = 6$",
   "opcions": [
    "$x=1$",
    "$x=-1$",
    "$x=-4$",
    "$x=-2$"
   ],
   "pistes": [
    "Distribueix $-5(x-2)$: el signe $-$ afecta els dos termes de dins.",
    "Agrupa els termes amb $x$ a un costat i els números a l'altre."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiUmV2aXNhIGwnw7psdGltYSBkaXZpc2nDszogbWVueXMgZW50cmUgbWVueXMsIHF1w6ggZG9uYT8iLCAiRWwgJC01JCBoYSBkJ2FmZWN0YXIgZWxzIERPUyB0ZXJtZXMgZGUgZGlucyBkZWwgcGFyw6hudGVzaTogJC01XFxjZG90IHg9LTV4JCBpICQtNVxcY2RvdCgtMik9KzEwJCwgbm8gbm9tw6lzIGVsIHByaW1lci4iLCAiRWwgJC01JCBtdWx0aXBsaWNhIGVscyBkb3MgdGVybWVzIGRlbCBwYXLDqG50ZXNpOiAkLTVcXGNkb3QoLTIpPSsxMCQuIEVsICQtMiQgbm8gZXMgcG90IHF1ZWRhciBpZ3VhbC4iXSwgImVyciI6IFsiIiwgIlNJR05FX1FVT0NJRU5UIiwgIk1FTllTX1BBUkVOVEVTSSIsICJQQVJFTlRFU0lfTk9fRElTVFJJQlVJVCJdLCAicmVzIjogWyIkeC01KHgtMik9NiBcXDtcXExvbmdyaWdodGFycm93XFw7IHgtNXgrMTA9NiQiLCAiJC00eD02LTEwIFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgLTR4PS00JCIsICIkeD0xJCJdfQ=="
  },
  {
   "id": "75d",
   "ex": 75,
   "ap": "d",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol.",
   "enunciat": "$120 = 2x - (15-7x)$",
   "opcions": [
    "$x=-15$",
    "$x=\\dfrac{5}{3}$",
    "$x=15$",
    "$x=\\dfrac{35}{3}$"
   ],
   "pistes": [
    "El $-$ davant del parèntesi $(15-7x)$ afecta els dos termes de dins.",
    "Un cop distribuït, agrupa tots els termes amb $x$ a un costat."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJSZXZpc2EgZWxzIHNpZ25lczogZWxzIGRlbHMgdGVybWVzIHF1ZSBjYW52aWVuIGRlIGNvc3RhdCBpIGVsIGRlIGwnw7psdGltYSBkaXZpc2nDsy4iLCAiSGFzIHBlcmR1dCB1biBub21icmUgcGVsIGNhbcOtOiBvbiDDqXMgZWwgJDEyMCQ/IiwgIiIsICJFbCAkLTE1JCBjYW52aWEgZGUgc2lnbmUgcXVhbiBwYXNzYSBhIGwnYWx0cmUgY29zdGF0LiJdLCAiZXJyIjogWyJNRU5ZU19QQVJFTlRFU0kiLCAiQUlMTEFNRU5UX0lOQ09NUExFVCIsICIiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyJdLCAicmVzIjogWyIkMTIwPTJ4LSgxNS03eCkgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAxMjA9MngtMTUrN3gkIiwgIkdpcmEgbGEgaWd1YWx0YXQ6ICQ5eC0xNT0xMjAgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyA5eD0xMjArMTUgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyA5eD0xMzUkIiwgIiR4PTE1JCJdfQ=="
  },
  {
   "id": "75e",
   "ex": 75,
   "ap": "e",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol.",
   "enunciat": "$5(x+4) = 7(x-2)$",
   "opcions": [
    "$x=\\dfrac{17}{6}$",
    "$x=17$",
    "$x=-17$",
    "$x=3$"
   ],
   "pistes": [
    "Distribueix els dos parèntesis per separat.",
    "Agrupa els termes amb $x$ a un costat i els números a l'altre."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbCAkNXgkIGRlIGwnZXNxdWVycmEgY2FudmlhIGRlIHNpZ25lIHF1YW4gcGFzc2EgYSBsYSBkcmV0YS4iLCAiIiwgIlJldmlzYSBlbHMgc2lnbmVzOiBlbHMgZGVscyB0ZXJtZXMgcXVlIGNhbnZpZW4gZGUgY29zdGF0IGkgZWwgZGUgbCfDumx0aW1hIGRpdmlzacOzLiIsICJSZXZpc2EgcXVlIGhhcyBkaXN0cmlidcOvdCBiw6kgZWxzIERPUyBwYXLDqG50ZXNpcyBhYmFucyBkJ2FncnVwYXI6ICQ1KHgrNCk9NXgrMjAkIGkgJDcoeC0yKT03eC0xNCQuIl0sICJlcnIiOiBbIkFHUlVQQUNJT19URVJNRVNfTUFMIiwgIiIsICJTSUdORV9GSU5BTCIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIl0sICJyZXMiOiBbIiQ1KHgrNCk9Nyh4LTIpIFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgNXgrMjA9N3gtMTQkIiwgIiQ1eC03eD0tMTQtMjAgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAtMng9LTM0JCIsICIkeD0xNyQiXX0="
  },
  {
   "id": "75f",
   "ex": 75,
   "ap": "f",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol.",
   "enunciat": "$3(x+7) - 6 = 2(x+8)$",
   "opcions": [
    "$x=\\dfrac{1}{5}$",
    "$x=-1$",
    "$x=1$",
    "$x=31$"
   ],
   "pistes": [
    "Distribueix el parèntesi de l'esquerra ($3$) i el de la dreta ($2$).",
    "El $-6$ no forma part de cap parèntesi: es queda tal qual en agrupar."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCAkMngkIGRlIGxhIGRyZXRhIGNhbnZpYSBkZSBzaWduZSBxdWFuIHBhc3NhIGEgbCdlc3F1ZXJyYS4iLCAiUmV2aXNhIGVscyBzaWduZXM6IGVscyBkZWxzIHRlcm1lcyBxdWUgY2FudmllbiBkZSBjb3N0YXQgaSBlbCBkZSBsJ8O6bHRpbWEgZGl2aXNpw7MuIiwgIiIsICJFbCAkMTUkIGRlIGwnZXNxdWVycmEgY2FudmlhIGRlIHNpZ25lIHF1YW4gcGFzc2EgYSBsYSBkcmV0YS4iXSwgImVyciI6IFsiQUdSVVBBQ0lPX1RFUk1FU19NQUwiLCAiU0lHTkVfRklOQUwiLCAiIiwgIlNJR05FX1RFUk1FX0lOREVQRU5ERU5UIl0sICJyZXMiOiBbIiQzKHgrNyktNj0yKHgrOCkgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAzeCsyMS02PTJ4KzE2JCIsICIkM3grMTU9MngrMTYgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAzeC0yeD0xNi0xNSQiLCAiJHg9MSQiXX0="
  },
  {
   "id": "78a",
   "ex": 78,
   "ap": "a",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula el valor de $x$.",
   "enunciat": "$\\dfrac{3x}{5} + 7 = \\dfrac{2x}{6} + 9$",
   "opcions": [
    "$x=\\dfrac{15}{7}$",
    "$x=\\dfrac{15}{2}$",
    "$x=-\\dfrac{15}{2}$",
    "$x=\\dfrac{1}{4}$"
   ],
   "pistes": [
    "El m.c.m.$(5,6)=30$: multiplica tota l'equació per $30$.",
    "Un cop sense denominadors, agrupa termes amb $x$ i números."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbCAkMTB4JCBkZSBsYSBkcmV0YSBjYW52aWEgZGUgc2lnbmUgcXVhbiBwYXNzYSBhIGwnZXNxdWVycmEuIiwgIiIsICJSZXZpc2EgZWxzIHNpZ25lczogZWxzIGRlbHMgdGVybWVzIHF1ZSBjYW52aWVuIGRlIGNvc3RhdCBpIGVsIGRlIGwnw7psdGltYSBkaXZpc2nDsy4iLCAiRWwgJDckIGkgZWwgJDkkIHRhbWLDqSBlcyBtdWx0aXBsaXF1ZW4gcGVyICQzMCQuIl0sICJlcnIiOiBbIlNJTVBMSUZJQ0FDSU9fSU5DT01QTEVUQSIsICIiLCAiU0lHTkVfRklOQUwiLCAiTlVNRVJBRE9SU19TRU5TRV9BSlVTVEFSIl0sICJyZXMiOiBbIk0uYy5tLiQoNSw2KT0zMCQ6ICRcXGRmcmFjezN4fXs1fSs3PVxcZGZyYWN7Mnh9ezZ9KzkgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAxOHgrMjEwPTEweCsyNzAkIiwgIiQxOHgtMTB4PTI3MC0yMTAgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyA4eD02MCQiLCAiJHg9XFxkZnJhY3s2MH17OH09XFxkZnJhY3sxNX17Mn0kIl19"
  },
  {
   "id": "78b",
   "ex": 78,
   "ap": "b",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula el valor de $x$.",
   "enunciat": "$\\dfrac{x+2}{3} = 5x - 46$",
   "opcions": [
    "$x=\\dfrac{35}{4}$",
    "$x=\\dfrac{68}{7}$",
    "$x=10$",
    "$x=-10$"
   ],
   "pistes": [
    "Multiplica els dos costats per $3$ per eliminar el denominador.",
    "Agrupa tots els termes amb $x$ a un costat."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJSZXZpc2EgcXVhbnRzIHRlcm1lcyBhbWIgJHgkIHF1ZWRlbiBlbiB0b3RhbCBhIGxhIGRyZXRhOiAkMTV4LXg9MTR4JCwgbm8gJDE2eCQuIiwgIkVsICQyJCBkZSBsJ2VzcXVlcnJhIGNhbnZpYSBkZSBzaWduZSBxdWFuIHBhc3NhIGEgbGEgZHJldGEuIiwgIiIsICJSZXZpc2EgZWxzIHNpZ25lczogZWxzIGRlbHMgdGVybWVzIHF1ZSBjYW52aWVuIGRlIGNvc3RhdCBpIGVsIGRlIGwnw7psdGltYSBkaXZpc2nDsy4iXSwgImVyciI6IFsiR1JBVV9QUk9EVUNURV9NQUwiLCAiQVJJVE1FVElDQV9QQVNfSU5URVJNRURJIiwgIiIsICJTSUdORV9URVJNRV9JTkRFUEVOREVOVCJdLCAicmVzIjogWyIkXFxkZnJhY3t4KzJ9ezN9PTV4LTQ2IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgeCsyPTE1eC0xMzgkIiwgIiR4LTE1eD0tMTM4LTIgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAtMTR4PS0xNDAkIiwgIiR4PTEwJCJdfQ=="
  },
  {
   "id": "78c",
   "ex": 78,
   "ap": "c",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula el valor de $x$.",
   "enunciat": "$x - \\dfrac{x+4}{5} = 1 + \\dfrac{x}{2}$",
   "opcions": [
    "$x=3$",
    "$x=6$",
    "$x=-6$",
    "$x=\\dfrac{18}{13}$"
   ],
   "pistes": [
    "El m.c.m.$(5,2)=10$: multiplica tota l'equació per $10$.",
    "Compte amb el signe: $-\\frac{x+4}{5}$ multiplicat per $10$ dona $-2(x+4)$, i el parèntesi s'ha de distribuir sencer."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJMJyQxJCBkZSBsYSBkcmV0YSB0YW1iw6kgZXMgbXVsdGlwbGljYSBwZXIgJDEwJC4iLCAiIiwgIlJldmlzYSBlbHMgc2lnbmVzOiBlbHMgZGVscyB0ZXJtZXMgcXVlIGNhbnZpZW4gZGUgY29zdGF0IGkgZWwgZGUgbCfDumx0aW1hIGRpdmlzacOzLiIsICJSZXZpc2EgcXVlIGhhcyBhZ3J1cGF0IGLDqSBlbHMgdGVybWVzIGFtYiAkeCQ6ICQxMHgtMngtNXg9M3gkLCBubyB1biBhbHRyZSBjb2VmaWNpZW50LiJdLCAiZXJyIjogWyJOVU1FUkFET1JTX1NFTlNFX0FKVVNUQVIiLCAiIiwgIlNJR05FX0ZJTkFMIiwgIkFHUlVQQUNJT19URVJNRVNfTUFMIl0sICJyZXMiOiBbIk0uYy5tLiQoNSwyKT0xMCQ6ICR4LVxcZGZyYWN7eCs0fXs1fT0xK1xcZGZyYWN7eH17Mn0gXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAxMHgtMih4KzQpPTEwKzV4JCIsICIkMTB4LTJ4LTg9MTArNXggXFw7XFxMb25ncmlnaHRhcnJvd1xcOyA4eC01eD0xMCs4JCIsICIkM3g9MTggXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4PTYkIl19"
  },
  {
   "id": "78d",
   "ex": 78,
   "ap": "d",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula el valor de $x$.",
   "enunciat": "$\\dfrac{x+8}{2} - \\dfrac{x-4}{6} = 2$",
   "opcions": [
    "$x=8$",
    "$x=20$",
    "$x=-4$",
    "$x=-8$"
   ],
   "pistes": [
    "El m.c.m.$(2,6)=6$: multiplica tota l'equació per $6$.",
    "El $-\\frac{x-4}{6}$ es converteix en $-(x-4)$: distribueix el signe menys als dos termes."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJSZXZpc2EgZWxzIHNpZ25lczogZWxzIGRlbHMgdGVybWVzIHF1ZSBjYW52aWVuIGRlIGNvc3RhdCBpIGVsIGRlIGwnw7psdGltYSBkaXZpc2nDsy4iLCAiRWwgJDI4JCBkZSBsJ2VzcXVlcnJhIGNhbnZpYSBkZSBzaWduZSBxdWFuIHBhc3NhIGEgbGEgZHJldGEuIiwgIkVuIGRpc3RyaWJ1aXIgJC0oeC00KSQgKHF1ZSB2ZSBkZSAkLVxcZnJhY3t4LTR9ezZ9XFxjZG90NiQpLCBlbCBzaWduZSAkLSQgYWZlY3RhIGVscyBkb3MgdGVybWVzOiAkLXgrNCQsIG5vIG5vbcOpcyBlbCBwcmltZXIuIiwgIiJdLCAiZXJyIjogWyJTSUdORV9GSU5BTCIsICJTSUdORV9URVJNRV9JTkRFUEVOREVOVCIsICJNRU5ZU19QQVJFTlRFU0kiLCAiIl0sICJyZXMiOiBbIk0uYy5tLiQoMiw2KT02JDogJFxcZGZyYWN7eCs4fXsyfS1cXGRmcmFje3gtNH17Nn09MiBcXDtcXExvbmdyaWdodGFycm93XFw7IDMoeCs4KS0oeC00KT0xMiQiLCAiJDN4KzI0LXgrND0xMiBcXDtcXExvbmdyaWdodGFycm93XFw7IDJ4PTEyLTI4JCIsICIkMng9LTE2IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgeD0tOCQiXX0="
  },
  {
   "id": "78e",
   "ex": 78,
   "ap": "e",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula el valor de $x$.",
   "enunciat": "$\\dfrac{x-5}{5} + \\dfrac{8-x}{2} + \\dfrac{2x-10}{2} = 3$",
   "opcions": [
    "$x=\\dfrac{50}{7}$",
    "$x=\\dfrac{50}{17}$",
    "$x=\\dfrac{30}{7}$",
    "$x=-\\dfrac{50}{7}$"
   ],
   "pistes": [
    "El m.c.m.$(5,2,2)=10$: multiplica tota l'equació per $10$.",
    "Un cop sense denominadors, agrupa per separat els termes amb $x$ i els números."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiUmV2aXNhIGxhIHN1bWEgZGVscyBjb2VmaWNpZW50cyBkZSAkeCQ6ICQyeC01eCsxMHg9N3gkLCBubyB1biBhbHRyZSBjb2VmaWNpZW50LiIsICJFbiBhZ3J1cGFyIGVscyBuw7ptZXJvcyBkZSBsJ2VzcXVlcnJhIHJldmlzYSB1biBhIHVuOiAkLTEwKzQwLTUwPS0yMCQsIG5vIHVuIGFsdHJlIHZhbG9yLiIsICJSZXZpc2EgZWxzIHNpZ25lczogZWxzIGRlbHMgdGVybWVzIHF1ZSBjYW52aWVuIGRlIGNvc3RhdCBpIGVsIGRlIGwnw7psdGltYSBkaXZpc2nDsy4iXSwgImVyciI6IFsiIiwgIkdSQVVTX01BTF9BR1JVUEFUUyIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIlNJR05FX0ZJTkFMIl0sICJyZXMiOiBbIk0uYy5tLiQoNSwyLDIpPTEwJDogbXVsdGlwbGlxdWVtIGNhZGEgdGVybWUgcGVsIGZhY3RvciBxdWUgbGkgY29ycmVzcG9uOiAkMih4LTUpKzUoOC14KSs1KDJ4LTEwKT0zMCQiLCAiJDJ4LTEwKzQwLTV4KzEweC01MD0zMCBcXDtcXExvbmdyaWdodGFycm93XFw7IDd4LTIwPTMwJCIsICIkN3g9NTAgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4PVxcZGZyYWN7NTB9ezd9JCJdfQ=="
  },
  {
   "id": "78f",
   "ex": 78,
   "ap": "f",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula el valor de $x$.",
   "enunciat": "$\\dfrac{x-10}{2} - \\dfrac{x-20}{4} - \\dfrac{x-30}{3} = 5$",
   "opcions": [
    "$x=-180$",
    "$x=-300$",
    "$x=-60$",
    "$x=60$"
   ],
   "pistes": [
    "El m.c.m.$(2,4,3)=12$: multiplica tota l'equació per $12$.",
    "Compte amb els signes en distribuir cada parèntesi que resulta de multiplicar pel m.c.m."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbCAkMTIwJCBkZSBsJ2VzcXVlcnJhIGNhbnZpYSBkZSBzaWduZSBxdWFuIHBhc3NhIGEgbGEgZHJldGEuIiwgIlF1YW4gZGlzdHJpYnVlaXhlcyAkLTMoeC0yMCkkIGkgJC00KHgtMzApJCwgZWwgc2lnbmUgJC0kIGhhIGQnYWZlY3RhciBlbHMgZG9zIHRlcm1lcyBkZSBjYWRhIHBhcsOobnRlc2kuIiwgIlJldmlzYSBlbHMgc2lnbmVzOiBlbHMgZGVscyB0ZXJtZXMgcXVlIGNhbnZpZW4gZGUgY29zdGF0IGkgZWwgZGUgbCfDumx0aW1hIGRpdmlzacOzLiIsICIiXSwgImVyciI6IFsiU0lHTkVfVEVSTUVfSU5ERVBFTkRFTlQiLCAiTUVOWVNfUEFSRU5URVNJIiwgIlNJR05FX0ZJTkFMIiwgIiJdLCAicmVzIjogWyJNLmMubS4kKDIsNCwzKT0xMiQ6ICQ2KHgtMTApLTMoeC0yMCktNCh4LTMwKT02MCQiLCAiJDZ4LTYwLTN4KzYwLTR4KzEyMD02MCBcXDtcXExvbmdyaWdodGFycm93XFw7IC14KzEyMD02MCQiLCAiJC14PS02MCBcXDtcXExvbmdyaWdodGFycm93XFw7IHg9NjAkIl19"
  },
  {
   "id": "79a",
   "ex": 79,
   "ap": "a",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Busca la solució d'aquestes equacions.",
   "enunciat": "$\\dfrac{2x-10}{3} - \\dfrac{3(x-12)}{4} = -1$",
   "opcions": [
    "$x=-80$",
    "$x=-56$",
    "$x=80$",
    "$x=-16$"
   ],
   "pistes": [
    "El m.c.m.$(3,4)=12$: multiplica tota l'equació per $12$.",
    "Distribueix amb cura: el $-3(x-12)$ multiplicat per $3$ dona $-9(x-12)=-9x+108$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJSZXZpc2EgZWxzIHNpZ25lczogZWxzIGRlbHMgdGVybWVzIHF1ZSBjYW52aWVuIGRlIGNvc3RhdCBpIGVsIGRlIGwnw7psdGltYSBkaXZpc2nDsy4iLCAiRWwgJDY4JCBkZSBsJ2VzcXVlcnJhIGNhbnZpYSBkZSBzaWduZSBxdWFuIHBhc3NhIGEgbGEgZHJldGEuIiwgIiIsICJFbCAkOSQgbXVsdGlwbGljYSBlbHMgZG9zIHRlcm1lcyBkZWwgcGFyw6hudGVzaTogJC05KHgtMTIpPS05eCsxMDgkLiJdLCAiZXJyIjogWyJTSUdORV9GSU5BTCIsICJTSUdORV9URVJNRV9JTkRFUEVOREVOVCIsICIiLCAiRElTVFJJQlVDSU9fSU5DT01QTEVUQSJdLCAicmVzIjogWyJNLmMubS4kKDMsNCk9MTIkOiAkNCgyeC0xMCktM1xcY2RvdDMoeC0xMik9LTEyJCIsICIkOHgtNDAtOXgrMTA4PS0xMiBcXDtcXExvbmdyaWdodGFycm93XFw7IC14KzY4PS0xMiQiLCAiJC14PS04MCBcXDtcXExvbmdyaWdodGFycm93XFw7IHg9ODAkIl19"
  },
  {
   "id": "79b",
   "ex": 79,
   "ap": "b",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Busca la solució d'aquestes equacions.",
   "enunciat": "$\\dfrac{-3x-3}{5} = 3 - 4(x+2)$",
   "opcions": [
    "$x=\\dfrac{22}{17}$",
    "$x=-\\dfrac{22}{17}$",
    "$x=\\dfrac{58}{17}$",
    "$x=\\dfrac{22}{23}$"
   ],
   "pistes": [
    "Multiplica els dos costats per $5$ per eliminar el denominador.",
    "Distribueix $5\\cdot(3-4(x+2))$ amb cura: primer el $-4(x+2)$, després el $5$ per tot."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJSZXZpc2EgZWxzIHNpZ25lczogZWxzIGRlbHMgdGVybWVzIHF1ZSBjYW52aWVuIGRlIGNvc3RhdCBpIGVsIGRlIGwnw7psdGltYSBkaXZpc2nDsy4iLCAiIiwgIkVuIGRpc3RyaWJ1aXIgJC00KHgrMikkLCBlbCBzaWduZSAkLSQgYWZlY3RhIGVscyBkb3MgdGVybWVzOiAkLTR4LTgkLCBubyBub23DqXMgZWwgcHJpbWVyLiIsICJSZXZpc2EgbGEgc3VtYSBmaW5hbCBkZWxzIGNvZWZpY2llbnRzIGRlICR4JDogJC0zeCsyMHg9MTd4JCwgbm8gdW4gYWx0cmUgY29lZmljaWVudC4iXSwgImVyciI6IFsiU0lHTkVfRklOQUwiLCAiIiwgIk1FTllTX1BBUkVOVEVTSSIsICJHUkFVU19NQUxfQUdSVVBBVFMiXSwgInJlcyI6IFsiTXVsdGlwbGlxdWVtIHBlciAkNSQ6ICQtM3gtMz01KDMtNHgtOCkkIiwgIiQtM3gtMz0xNS0yMHgtNDAgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAtM3gtMz0tMjB4LTI1JCIsICIkLTN4KzIweD0tMjUrMyBcXDtcXExvbmdyaWdodGFycm93XFw7IDE3eD0tMjIgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4PS1cXGRmcmFjezIyfXsxN30kIl19"
  },
  {
   "id": "79c",
   "ex": 79,
   "ap": "c",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Busca la solució d'aquestes equacions.",
   "enunciat": "$\\dfrac{2x-5}{5} + \\dfrac{x+1}{4} = 20 - x$",
   "opcions": [
    "$x=\\dfrac{415}{13}$",
    "$x=\\dfrac{415}{33}$",
    "$x=\\dfrac{400}{33}$",
    "$x=-\\dfrac{415}{33}$"
   ],
   "pistes": [
    "El m.c.m.$(5,4)=20$: multiplica tota l'equació per $20$.",
    "Un cop sense denominadors, passa tots els termes amb $x$ a un costat i els números a l'altre."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgcGVyZHV0IHVuIHRlcm1lIGFtYiAkeCQ6IGEgbGEgZHJldGEgdGFtYsOpIG4naGkgaGEgdW4uIiwgIiIsICJSZXZpc2EgbGEgc3VtYSBkZWxzIG5vbWJyZXMgZGUgbCdlc3F1ZXJyYTogJC0yMCs1JC4iLCAiUmV2aXNhIGVscyBzaWduZXM6IGVscyBkZWxzIHRlcm1lcyBxdWUgY2FudmllbiBkZSBjb3N0YXQgaSBlbCBkZSBsJ8O6bHRpbWEgZGl2aXNpw7MuIl0sICJlcnIiOiBbIkdSQVVTX01BTF9BR1JVUEFUUyIsICIiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICJTSUdORV9GSU5BTCJdLCAicmVzIjogWyJNLmMubS4kKDUsNCk9MjAkOiAkNCgyeC01KSs1KHgrMSk9MjAoMjAteCkkIiwgIiQ4eC0yMCs1eCs1PTQwMC0yMHggXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAxM3gtMTU9NDAwLTIweCQiLCAiJDEzeCsyMHg9NDAwKzE1IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgMzN4PTQxNSBcXDtcXExvbmdyaWdodGFycm93XFw7IHg9XFxkZnJhY3s0MTV9ezMzfSQiXX0="
  },
  {
   "id": "79d",
   "ex": 79,
   "ap": "d",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Busca la solució d'aquestes equacions.",
   "enunciat": "$\\dfrac{3-x}{7} - x = \\dfrac{3+2(x-1)}{14}$",
   "opcions": [
    "$x=\\dfrac{5}{18}$",
    "$x=-\\dfrac{7}{18}$",
    "$x=\\dfrac{5}{14}$",
    "$x=-\\dfrac{5}{18}$"
   ],
   "pistes": [
    "El m.c.m.$(7,14)=14$: multiplica tota l'equació per $14$.",
    "El numerador de la dreta ja porta un parèntesi a dins, $3+2(x-1)$: distribueix-lo abans de simplificar."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWwgJDYkIGRlIGwnZXNxdWVycmEgY2FudmlhIGRlIHNpZ25lIHF1YW4gcGFzc2EgYSBsYSBkcmV0YS4iLCAiRWwgJDJ4JCBkZSBsYSBkcmV0YSBjYW52aWEgZGUgc2lnbmUgcXVhbiBwYXNzYSBhIGwnZXNxdWVycmEuIiwgIlJldmlzYSBlbHMgc2lnbmVzOiBlbHMgZGVscyB0ZXJtZXMgcXVlIGNhbnZpZW4gZGUgY29zdGF0IGkgZWwgZGUgbCfDumx0aW1hIGRpdmlzacOzLiJdLCAiZXJyIjogWyIiLCAiU0lHTkVfVEVSTUVfSU5ERVBFTkRFTlQiLCAiQUdSVVBBQ0lPX1RFUk1FU19NQUwiLCAiU0lHTkVfRklOQUwiXSwgInJlcyI6IFsiTS5jLm0uJCg3LDE0KT0xNCQ6ICQyKDMteCktMTR4PTMrMih4LTEpJCIsICIkNi0yeC0xNHg9MysyeC0yIFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgNi0xNng9MSsyeCQiLCAiJC0xNngtMng9MS02IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgLTE4eD0tNSBcXDtcXExvbmdyaWdodGFycm93XFw7IHg9XFxkZnJhY3s1fXsxOH0kIl19"
  },
  {
   "id": "79e",
   "ex": 79,
   "ap": "e",
   "bloc": "primer_grau",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Busca la solució d'aquestes equacions.",
   "enunciat": "$\\dfrac{4x-6}{10} + 2x = 21 - \\dfrac{3(x+1)}{12}$",
   "opcions": [
    "$x=\\dfrac{403}{53}$",
    "$x=-\\dfrac{427}{53}$",
    "$x=\\dfrac{427}{53}$",
    "$x=\\dfrac{427}{159}$"
   ],
   "pistes": [
    "El m.c.m.$(10,1,12)=60$: multiplica tota l'equació per $60$.",
    "Un cop sense denominadors, agrupa termes amb $x$ i números, i simplifica la fracció final al màxim."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCAkLTM2JCBkZSBsJ2VzcXVlcnJhIGNhbnZpYSBkZSBzaWduZSBxdWFuIHBhc3NhIGEgbGEgZHJldGEuIiwgIlJldmlzYSBlbHMgc2lnbmVzOiBlbHMgZGVscyB0ZXJtZXMgcXVlIGNhbnZpZW4gZGUgY29zdGF0IGkgZWwgZGUgbCfDumx0aW1hIGRpdmlzacOzLiIsICIiLCAiRW4gc2ltcGxpZmljYXIgdW5hIGZyYWNjacOzLCBlcyBkaXZpZGVpeGVuIGVsIG51bWVyYWRvciBpIGVsIGRlbm9taW5hZG9yLiJdLCAiZXJyIjogWyJTSUdORV9URVJNRV9JTkRFUEVOREVOVCIsICJTSUdORV9GSU5BTCIsICIiLCAiU0lNUExJRklDQUNJT19QQVJDSUFMIl0sICJyZXMiOiBbIk0uYy5tLiQoMTAsMSwxMik9NjAkOiAkNig0eC02KSsxMjB4PTEyNjAtMTUoeCsxKSQiLCAiJDI0eC0zNisxMjB4PTEyNjAtMTV4LTE1IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgMTQ0eC0zNj0xMjQ1LTE1eCQiLCAiJDE0NHgrMTV4PTEyNDUrMzYgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAxNTl4PTEyODEgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4PVxcZGZyYWN7MTI4MX17MTU5fT1cXGRmcmFjezQyN317NTN9JCJdfQ=="
  }
 ]
};
