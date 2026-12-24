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
  "ARREL_OBLIDADA": "T'has quedat amb el quadrat (o el cub) de la incògnita. De $x^2=k$ encara falta l'arrel per arribar a $x$: comprova sempre quina de les dues quantitats et demanen.",
  "DENOMINADOR_NO_ELIMINAT": "Has operat amb la fracció sense treure-li el denominador. Multiplica els dos membres pel denominador PRIMER, i només després aïlla la incògnita.",
  "DESPLACAMENT_INDEX": "Revisa a partir de quin valor de $n$ comences a substituir, o quin exponent li correspon: t'has desplaçat una posició.",
  "DISTRIBUCIO_INCOMPLETA": "En multiplicar un polinomi per un altre, cada terme del primer s'ha de multiplicar per TOTS els termes del segon, no només per un.",
  "DIVISIO_QUOCIENT_RESIDU_CANVIATS": "Has intercanviat el quocient i el residu: el quocient és el polinomi que queda a la fila de baix (llevat de l'últim terme), i el residu és l'últim número, una constant.",
  "ENTER_MULTIPLICA_DENOMINADOR": "En multiplicar un enter per una fracció, l'enter multiplica NOMÉS el numerador; el denominador no canvia.",
  "EXPONENT_MULTIPLICAT": "L'exponent que dona l'enunciat s'ha de fer servir tal qual, no multiplicat per un altre nombre.",
  "EXPONENT_SENSE_DESPLACAR": "T'has deixat pel camí una part de l'exponent: si l'enunciat diu $n+2$ (o similar), cal fer servir aquest exponent complet, no només la $n$.",
  "FACTOR_COMU_INCOMPLET": "No has tret tot el factor comú possible: revisa si encara hi ha algun nombre o alguna $x$ que es repeteixi a tots els termes.",
  "FACTOR_COMU_MAL_DIVIDIT": "En treure factor comú, cada terme s'ha de dividir pel factor comú: algun terme de dins del parèntesi no s'ha dividit correctament.",
  "FACTOR_OBLIDAT": "T'has deixat pel camí un dels factors en combinar els exponents.",
  "GRAUS_MAL_AGRUPATS": "Només es poden sumar o restar termes del MATEIX grau: $x^3$ amb $x^3$, $x^2$ amb $x^2$... Revisa que has agrupat els termes correctes.",
  "GRAU_PRODUCTE_MAL": "En multiplicar potències de $x$, els exponents se SUMEN: $x^a\\cdot x^b=x^{a+b}$. El grau del producte és la suma dels graus dels factors.",
  "IGUALTAT_NOTABLE_SIGNE": "Revisa el signe del terme del mig: $(a-b)^2=a^2-2ab+b^2$, amb el terme del mig NEGATIU, a diferència de $(a+b)^2$.",
  "INVERTIDA": "Has invertit la fracció. Simplificar no canvia quin terme és a dalt i quin a baix.",
  "JERARQUIA": "Primer les multiplicacions i divisions; després, les sumes i restes.",
  "MENYS_PARENTESI": "El signe $-$ davant d'un parèntesi canvia el signe de TOTS els termes de dins, no només del primer.",
  "NUMERADORS_SENSE_AJUSTAR": "Has posat el denominador comú correcte, però has copiat els numeradors tal qual. Cada numerador s'ha de multiplicar pel mateix nombre que el seu denominador.",
  "OPERACIO_INVERSA": "Has fet l'operació contrària a la que tocava per desfer el pas anterior.",
  "ORDRE_ARREL_DIVISIO": "Has fet l'arrel abans de dividir. De $ax^2=k$ cal aïllar primer $x^2$ dividint per $a$, i fer l'arrel al final.",
  "ORDRE_DIVISIONS": "El que hi ha entre claudàtors s'ha de resoldre primer: no es poden restar tots els exponents seguits com si no hi hagués claudàtor.",
  "ORDRE_MULTIPLICACIO_DIVISIO": "La divisió i la multiplicació tenen la mateixa prioritat i es fan d'esquerra a dreta: no es pot agrupar la multiplicació primer perquè \"queda més bé\".",
  "ORDRE_RESTA": "Has restat en l'ordre equivocat: revisa quin terme ha d'anar primer.",
  "PARENTESI_NO_DISTRIBUIT": "No has canviat cap signe en treure el parèntesi. Restar un parèntesi vol dir restar-ne tots els termes.",
  "PARITAT_EXPONENT": "Revisa la paritat de l'exponent: amb exponent parell, una base negativa dona resultat positiu; amb exponent senar, el resultat es queda negatiu.",
  "POTENCIA_COM_PRODUCTE": "$x^2$ no és $2x$: és $x\\cdot x$. Prova-ho amb $x=3$, que dona $9$ i no $6$.",
  "PRODUCTE_CREUAT": "Per multiplicar fraccions es fa numerador per numerador i denominador per denominador. Creuar-los és el que es fa per COMPARAR-les, no per multiplicar-les.",
  "PROGRESSIO_INVENTADA": "El terme s'ha de calcular seguint estrictament la regla que defineix la successió (el terme general o la relació de recurrència), no un patró aproximat o inventat.",
  "QUADRAT_INCOMPLET": "Per reconèixer un quadrat perfecte calen els TRES termes: el quadrat del primer, el doble producte, i el quadrat del segon. Revisa que hi són tots.",
  "SIGNE_ARRELS": "Les arrels tenen el signe canviat. Comprova-les substituint-les: han de fer que la funció valgui $0$.",
  "SIGNE_FINAL": "El resultat té el signe canviat. Revisa quin dels dos termes és més gran en valor absolut.",
  "SIGNE_PRODUCTE": "Revisa la regla dels signes del producte: signes diferents donen resultat negatiu.",
  "SIGNE_QUOCIENT": "Revisa la regla dels signes del quocient: signes diferents donen resultat negatiu.",
  "SIGNE_TERME_INDEPENDENT": "Revisa el signe del terme independent (el que no porta $x$): és fàcil perdre'l en sumar o restar.",
  "SIMPLIFICACIO_INCOMPLETA": "Encara es pot simplificar més: busca el m.c.d. del numerador i el denominador i divideix-los pel m.c.d. d'un sol cop.",
  "SUBSTITUCIO_MAL_FETA": "La primera part surt bé, però en substituir per trobar la segona hi ha un error. Comprova el resultat posant-lo a l'expressió original.",
  "SUMA_EN_LLOC_RESTA": "Sumar un nombre negatiu és restar-lo.",
  "TERME_OBLIDAT_OPERACIO": "T'has deixat algun terme pel camí en combinar els polinomis: revisa'ls tots un per un, grau a grau.",
  "VEREDICTE_INVERTIT": "El veredicte (cert/fals, o sí/no) que has triat és l'oposat del correcte: torna a comprovar la condició amb els valors concrets de l'enunciat."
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
  },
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
  },
  {
   "id": "352a",
   "ex": 352,
   "ap": "a",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Resol aquesta equació, que ja està factoritzada. Un producte val zero quan algun dels seus factors val zero.",
   "enunciat": "$x(x-4)=0$",
   "opcions": [
    "$x=-4$",
    "$x=4$",
    "$x=0,\\ 4$",
    "$x=0,\\ -4$"
   ],
   "pistes": [
    "Hi ha dos factors: $x$ i $(x-4)$.",
    "Iguala cada factor a zero: $x=0$, i $x-4=0$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJUJ2hhcyBkZWl4YXQgbGEgc29sdWNpw7MgJHg9MCQsIGkgZGUgJHgtND0wJCBzdXJ0ICR4PTQkLCBubyAkLTQkLiIsICJUJ2hhcyBkZWl4YXQgdW5hIHNvbHVjacOzOiBlbCBwcmltZXIgZmFjdG9yLCAkeCQsIHRhbWLDqSBwb3QgdmFsZXIgemVyby4gQ29tcHJvdmEtaG86ICQwXFxjZG90KDAtNCk9MCQuIiwgIiIsICJEZSAkeC00PTAkIHN1cnQgJHg9NCQsIG5vICQtNCQuIl0sICJlcnIiOiBbIlNJR05FX0FSUkVMUyIsICJBSUxMQU1FTlRfSU5DT01QTEVUIiwgIiIsICJTSUdORV9BUlJFTFMiXSwgInJlcyI6IFsiJHg9MCQgbyBiw6kgJHgtND0wXFxSaWdodGFycm93IHg9NCQiXX0="
  },
  {
   "id": "352b",
   "ex": 352,
   "ap": "b",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Resol aquesta equació, que ja està factoritzada. Un producte val zero quan algun dels seus factors val zero.",
   "enunciat": "$(x-3)(x+1)=0$",
   "opcions": [
    "$x=-3,\\ 1$",
    "$x=3,\\ -1$",
    "$x=3,\\ 1$",
    "$x=3$"
   ],
   "pistes": [
    "Hi ha dos factors: $(x-3)$ i $(x+1)$.",
    "Iguala cada factor a zero."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbHMgc2lnbmVzIHPDs24gYWwgcmV2w6lzOiBkZSAkeC0zPTAkIHN1cnQgJHg9MyQsIGkgZGUgJHgrMT0wJCBzdXJ0ICR4PS0xJC4iLCAiIiwgIkRlICR4KzE9MCQgc3VydCAkeD0tMSQsIG5vICQxJC4gQ29tcHJvdmEtaG86ICQxKzE9MlxcbmUwJC4iLCAiVCdoYXMgZGVpeGF0IHVuYSBzb2x1Y2nDszogZWwgc2Vnb24gZmFjdG9yIHRhbWLDqSBwb3QgdmFsZXIgemVybywgYW1iICR4PS0xJC4iXSwgImVyciI6IFsiU0lHTkVfQVJSRUxTIiwgIiIsICJTSUdORV9BUlJFTFMiLCAiQUlMTEFNRU5UX0lOQ09NUExFVCJdLCAicmVzIjogWyIkeC0zPTBcXFJpZ2h0YXJyb3cgeD0zJCBvIGLDqSAkeCsxPTBcXFJpZ2h0YXJyb3cgeD0tMSQiXX0="
  },
  {
   "id": "82a",
   "ex": 82,
   "ap": "a",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$x^2-7x=0$",
   "opcions": [
    "$x=7$",
    "$x=0,\\ 14$",
    "$x=-7,\\ 0$",
    "$x=0,\\ 7$"
   ],
   "pistes": [
    "Els dos termes, $x^2$ i $-7x$, porten $x$: treu-la factor comú.",
    "Et queda un producte igualat a zero: iguala cada factor a zero per separat. No t'oblidis de la solució que dona el factor $x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbiB0cmV1cmUgZmFjdG9yIGNvbcO6ICR4JCwgbCdlcXVhY2nDsyB0w6kgRFVFUyBzb2x1Y2lvbnMgKHVuYSDDqXMgc2VtcHJlICR4PTAkKTogbm8gbGEgZGVzY2FydGlzLiIsICLDiXMgZWwgZG9ibGUgZGUgbGEgc29sdWNpw7MgYm9uYS4gQSBsYSBmw7NybXVsYSBlcyBkaXZpZGVpeCBlbnRyZSAkMmEkLCBubyBlbnRyZSAkYSQuIiwgIlJldmlzYSBlbCBzaWduZSBkZSBsYSBzZWdvbmEgc29sdWNpw7M6IGlndWFsYSBjYWRhIGZhY3RvciBhIHplcm8gcGVyIHNlcGFyYXQgaSBhw69sbGEgJHgkIGFtYiBjdXJhLiIsICIiXSwgImVyciI6IFsiRkFDVE9SX0NPTVVfSU5DT01QTEVUIiwgIk9SRFJFX01VTFRJUExJQ0FDSU9fRElWSVNJTyIsICJTSUdORV9GSU5BTCIsICIiXSwgInJlcyI6IFsiJHheMi03eD14KHgtNyk9MCQiLCAiJHg9MCQgbyAkeC03PTAkIiwgIiR4PTAsXFwgNyQiXX0="
  },
  {
   "id": "82b",
   "ex": 82,
   "ap": "b",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$x^2+3x=0$",
   "opcions": [
    "$x=0,\\ -6$",
    "$x=-3$",
    "$x=0,\\ -3$",
    "$x=3,\\ 0$"
   ],
   "pistes": [
    "Els dos termes, $x^2$ i $3x$, porten $x$: treu-la factor comú.",
    "Et queda un producte igualat a zero: iguala cada factor a zero per separat. No t'oblidis de la solució que dona el factor $x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyLDiXMgZWwgZG9ibGUgZGUgbGEgc29sdWNpw7MgYm9uYS4gQSBsYSBmw7NybXVsYSBlcyBkaXZpZGVpeCBlbnRyZSAkMmEkLCBubyBlbnRyZSAkYSQuIiwgIkVuIHRyZXVyZSBmYWN0b3IgY29tw7ogJHgkLCBsJ2VxdWFjacOzIHTDqSBEVUVTIHNvbHVjaW9ucyAodW5hIMOpcyBzZW1wcmUgJHg9MCQpOiBubyBsYSBkZXNjYXJ0aXMuIiwgIiIsICJSZXZpc2EgZWwgc2lnbmUgZGUgbGEgc2Vnb25hIHNvbHVjacOzOiBpZ3VhbGEgY2FkYSBmYWN0b3IgYSB6ZXJvIHBlciBzZXBhcmF0IGkgYcOvbGxhICR4JCBhbWIgY3VyYS4iXSwgImVyciI6IFsiT1JEUkVfTVVMVElQTElDQUNJT19ESVZJU0lPIiwgIkZBQ1RPUl9DT01VX0lOQ09NUExFVCIsICIiLCAiU0lHTkVfRklOQUwiXSwgInJlcyI6IFsiJHheMiszeD14KHgrMyk9MCQiLCAiJHg9MCQgbyAkeCszPTAkIiwgIiR4PTAsXFwgLTMkIl19"
  },
  {
   "id": "82c",
   "ex": 82,
   "ap": "c",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$x^2-25x=0$",
   "opcions": [
    "$x=25$",
    "$x=-25,\\ 0$",
    "$x=0,\\ 50$",
    "$x=0,\\ 25$"
   ],
   "pistes": [
    "Els dos termes, $x^2$ i $-25x$, porten $x$: treu-la factor comú.",
    "Et queda un producte igualat a zero: iguala cada factor a zero per separat. No t'oblidis de la solució que dona el factor $x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbiB0cmV1cmUgZmFjdG9yIGNvbcO6ICR4JCwgbCdlcXVhY2nDsyB0w6kgRFVFUyBzb2x1Y2lvbnMgKHVuYSDDqXMgc2VtcHJlICR4PTAkKTogbm8gbGEgZGVzY2FydGlzLiIsICJSZXZpc2EgZWwgc2lnbmUgZGUgbGEgc2Vnb25hIHNvbHVjacOzOiBpZ3VhbGEgY2FkYSBmYWN0b3IgYSB6ZXJvIHBlciBzZXBhcmF0IGkgYcOvbGxhICR4JCBhbWIgY3VyYS4iLCAiw4lzIGVsIGRvYmxlIGRlIGxhIHNvbHVjacOzIGJvbmEuIEEgbGEgZsOzcm11bGEgZXMgZGl2aWRlaXggZW50cmUgJDJhJCwgbm8gZW50cmUgJGEkLiIsICIiXSwgImVyciI6IFsiRkFDVE9SX0NPTVVfSU5DT01QTEVUIiwgIlNJR05FX0ZJTkFMIiwgIk9SRFJFX01VTFRJUExJQ0FDSU9fRElWSVNJTyIsICIiXSwgInJlcyI6IFsiJHheMi0yNXg9eCh4LTI1KT0wJCIsICIkeD0wJCBvICR4LTI1PTAkIiwgIiR4PTAsXFwgMjUkIl19"
  },
  {
   "id": "82d",
   "ex": 82,
   "ap": "d",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$x^2-10x=0$",
   "opcions": [
    "$x=10$",
    "$x=0,\\ 20$",
    "$x=-10,\\ 0$",
    "$x=0,\\ 10$"
   ],
   "pistes": [
    "Els dos termes, $x^2$ i $-10x$, porten $x$: treu-la factor comú.",
    "Et queda un producte igualat a zero: iguala cada factor a zero per separat. No t'oblidis de la solució que dona el factor $x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbiB0cmV1cmUgZmFjdG9yIGNvbcO6ICR4JCwgbCdlcXVhY2nDsyB0w6kgRFVFUyBzb2x1Y2lvbnMgKHVuYSDDqXMgc2VtcHJlICR4PTAkKTogbm8gbGEgZGVzY2FydGlzLiIsICLDiXMgZWwgZG9ibGUgZGUgbGEgc29sdWNpw7MgYm9uYS4gQSBsYSBmw7NybXVsYSBlcyBkaXZpZGVpeCBlbnRyZSAkMmEkLCBubyBlbnRyZSAkYSQuIiwgIlJldmlzYSBlbCBzaWduZSBkZSBsYSBzZWdvbmEgc29sdWNpw7M6IGlndWFsYSBjYWRhIGZhY3RvciBhIHplcm8gcGVyIHNlcGFyYXQgaSBhw69sbGEgJHgkIGFtYiBjdXJhLiIsICIiXSwgImVyciI6IFsiRkFDVE9SX0NPTVVfSU5DT01QTEVUIiwgIk9SRFJFX01VTFRJUExJQ0FDSU9fRElWSVNJTyIsICJTSUdORV9GSU5BTCIsICIiXSwgInJlcyI6IFsiJHheMi0xMHg9eCh4LTEwKT0wJCIsICIkeD0wJCBvICR4LTEwPTAkIiwgIiR4PTAsXFwgMTAkIl19"
  },
  {
   "id": "82e",
   "ex": 82,
   "ap": "e",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$16x(x-5)=0$",
   "opcions": [
    "$x=5$",
    "$x=0,\\ 5$",
    "$x=0,\\ 10$",
    "$x=-5,\\ 0$"
   ],
   "pistes": [
    "Ja és un producte igualat a zero: no cal factoritzar res.",
    "Iguala a zero cada factor que porta $x$. El $16$ no hi canvia res: si $16x=0$, quant val $x$?"
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbiB0cmV1cmUgZmFjdG9yIGNvbcO6ICR4JCwgbCdlcXVhY2nDsyB0w6kgRFVFUyBzb2x1Y2lvbnMgKHVuYSDDqXMgc2VtcHJlICR4PTAkKTogbm8gbGEgZGVzY2FydGlzLiIsICIiLCAiw4lzIGVsIGRvYmxlIGRlIGxhIHNvbHVjacOzIGJvbmEuIEEgbGEgZsOzcm11bGEgZXMgZGl2aWRlaXggZW50cmUgJDJhJCwgbm8gZW50cmUgJGEkLiIsICJSZXZpc2EgZWwgc2lnbmUgZGUgbGEgc2Vnb25hIHNvbHVjacOzOiBpZ3VhbGEgY2FkYSBmYWN0b3IgYSB6ZXJvIHBlciBzZXBhcmF0IGkgYcOvbGxhICR4JCBhbWIgY3VyYS4iXSwgImVyciI6IFsiRkFDVE9SX0NPTVVfSU5DT01QTEVUIiwgIiIsICJPUkRSRV9NVUxUSVBMSUNBQ0lPX0RJVklTSU8iLCAiU0lHTkVfRklOQUwiXSwgInJlcyI6IFsiJDE2eCh4LTUpPTAkIGphIMOpcyB1biBwcm9kdWN0ZSBpZ3VhbGF0IGEgemVybyIsICIkMTZ4PTAkIG8gJHgtNT0wJCIsICIkeD0wLFxcIDUkIl19"
  },
  {
   "id": "82f",
   "ex": 82,
   "ap": "f",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$3x^2-12x=0$",
   "opcions": [
    "$x=-4,\\ 0$",
    "$x=4$",
    "$x=0,\\ 4$",
    "$x=0,\\ 8$"
   ],
   "pistes": [
    "Els dos termes, $3x^2$ i $-12x$, tenen en comú $3x$: treu-lo factor comú.",
    "Et queda un producte igualat a zero: iguala cada factor a zero per separat. No t'oblidis de la solució que dona el factor $3x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJSZXZpc2EgZWwgc2lnbmUgZGUgbGEgc2Vnb25hIHNvbHVjacOzOiBpZ3VhbGEgY2FkYSBmYWN0b3IgYSB6ZXJvIHBlciBzZXBhcmF0IGkgYcOvbGxhICR4JCBhbWIgY3VyYS4iLCAiRW4gdHJldXJlIGZhY3RvciBjb23DuiAkeCQsIGwnZXF1YWNpw7MgdMOpIERVRVMgc29sdWNpb25zICh1bmEgw6lzIHNlbXByZSAkeD0wJCk6IG5vIGxhIGRlc2NhcnRpcy4iLCAiIiwgIsOJcyBlbCBkb2JsZSBkZSBsYSBzb2x1Y2nDsyBib25hLiBBIGxhIGbDs3JtdWxhIGVzIGRpdmlkZWl4IGVudHJlICQyYSQsIG5vIGVudHJlICRhJC4iXSwgImVyciI6IFsiU0lHTkVfRklOQUwiLCAiRkFDVE9SX0NPTVVfSU5DT01QTEVUIiwgIiIsICJPUkRSRV9NVUxUSVBMSUNBQ0lPX0RJVklTSU8iXSwgInJlcyI6IFsiJDN4XjItMTJ4PTN4KHgtNCk9MCQiLCAiJDN4PTAkIG8gJHgtND0wJCIsICIkeD0wLFxcIDQkIl19"
  },
  {
   "id": "82g",
   "ex": 82,
   "ap": "g",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$3x = 4x^2-2x$",
   "opcions": [
    "$x=\\dfrac{5}{4}$",
    "$x=-\\dfrac{5}{4},\\ 0$",
    "$x=0,\\ \\dfrac{5}{4}$",
    "$x=0,\\ \\dfrac{5}{2}$"
   ],
   "pistes": [
    "Primer passa-ho tot a un costat i ajunta els termes en $x$: l'equació ha de quedar igualada a zero.",
    "Queda $4x^2-5x=0$: treu factor comú $x$ i iguala cada factor a zero."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbiB0cmV1cmUgZmFjdG9yIGNvbcO6ICR4JCwgbCdlcXVhY2nDsyB0w6kgRFVFUyBzb2x1Y2lvbnMgKHVuYSDDqXMgc2VtcHJlICR4PTAkKTogbm8gbGEgZGVzY2FydGlzLiIsICJSZXZpc2EgZWwgc2lnbmUgZGUgbGEgc2Vnb25hIHNvbHVjacOzOiBpZ3VhbGEgY2FkYSBmYWN0b3IgYSB6ZXJvIHBlciBzZXBhcmF0IGkgYcOvbGxhICR4JCBhbWIgY3VyYS4iLCAiIiwgIsOJcyBlbCBkb2JsZSBkZSBsYSBzb2x1Y2nDsyBib25hLiBBIGxhIGbDs3JtdWxhIGVzIGRpdmlkZWl4IGVudHJlICQyYSQsIG5vIGVudHJlICRhJC4iXSwgImVyciI6IFsiRkFDVE9SX0NPTVVfSU5DT01QTEVUIiwgIlNJR05FX0ZJTkFMIiwgIiIsICJPUkRSRV9NVUxUSVBMSUNBQ0lPX0RJVklTSU8iXSwgInJlcyI6IFsiJDN4PTR4XjItMnggXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAwPTR4XjItNXg9eCg0eC01KSQiLCAiJHg9MCQgbyAkNHgtNT0wJCIsICIkeD0wLFxcIFxcZGZyYWN7NX17NH0kIl19"
  },
  {
   "id": "82h",
   "ex": 82,
   "ap": "h",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$4x^2=5x$",
   "opcions": [
    "$x=-\\dfrac{5}{4},\\ 0$",
    "$x=0,\\ \\dfrac{5}{4}$",
    "$x=\\dfrac{5}{4}$",
    "$x=0,\\ \\dfrac{5}{2}$"
   ],
   "pistes": [
    "Passa-ho tot a un costat: $4x^2-5x=0$.",
    "Treu factor comú $x$ i iguala cada factor a zero. No divideixis els dos costats per $x$: perdries la solució $x=0$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJSZXZpc2EgZWwgc2lnbmUgZGUgbGEgc2Vnb25hIHNvbHVjacOzOiBpZ3VhbGEgY2FkYSBmYWN0b3IgYSB6ZXJvIHBlciBzZXBhcmF0IGkgYcOvbGxhICR4JCBhbWIgY3VyYS4iLCAiIiwgIkVuIHRyZXVyZSBmYWN0b3IgY29tw7ogJHgkLCBsJ2VxdWFjacOzIHTDqSBEVUVTIHNvbHVjaW9ucyAodW5hIMOpcyBzZW1wcmUgJHg9MCQpOiBubyBsYSBkZXNjYXJ0aXMuIiwgIsOJcyBlbCBkb2JsZSBkZSBsYSBzb2x1Y2nDsyBib25hLiBBIGxhIGbDs3JtdWxhIGVzIGRpdmlkZWl4IGVudHJlICQyYSQsIG5vIGVudHJlICRhJC4iXSwgImVyciI6IFsiU0lHTkVfRklOQUwiLCAiIiwgIkZBQ1RPUl9DT01VX0lOQ09NUExFVCIsICJPUkRSRV9NVUxUSVBMSUNBQ0lPX0RJVklTSU8iXSwgInJlcyI6IFsiJDR4XjI9NXggXFw7XFxMb25ncmlnaHRhcnJvd1xcOyA0eF4yLTV4PTAgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4KDR4LTUpPTAkIiwgIiR4PTAkIG8gJDR4LTU9MCQiLCAiJHg9MCxcXCBcXGRmcmFjezV9ezR9JCJdfQ=="
  },
  {
   "id": "82i",
   "ex": 82,
   "ap": "i",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol.",
   "enunciat": "$25x^2-100x=0$",
   "opcions": [
    "$x=0,\\ 8$",
    "$x=4$",
    "$x=-4,\\ 0$",
    "$x=0,\\ 4$"
   ],
   "pistes": [
    "Els dos termes, $25x^2$ i $-100x$, tenen en comú $25x$: treu-lo factor comú.",
    "Et queda un producte igualat a zero: iguala cada factor a zero per separat. No t'oblidis de la solució que dona el factor $25x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyLDiXMgZWwgZG9ibGUgZGUgbGEgc29sdWNpw7MgYm9uYS4gQSBsYSBmw7NybXVsYSBlcyBkaXZpZGVpeCBlbnRyZSAkMmEkLCBubyBlbnRyZSAkYSQuIiwgIkVuIHRyZXVyZSBmYWN0b3IgY29tw7ogJHgkLCBsJ2VxdWFjacOzIHTDqSBEVUVTIHNvbHVjaW9ucyAodW5hIMOpcyBzZW1wcmUgJHg9MCQpOiBubyBsYSBkZXNjYXJ0aXMuIiwgIlJldmlzYSBlbCBzaWduZSBkZSBsYSBzZWdvbmEgc29sdWNpw7M6IGlndWFsYSBjYWRhIGZhY3RvciBhIHplcm8gcGVyIHNlcGFyYXQgaSBhw69sbGEgJHgkIGFtYiBjdXJhLiIsICIiXSwgImVyciI6IFsiT1JEUkVfTVVMVElQTElDQUNJT19ESVZJU0lPIiwgIkZBQ1RPUl9DT01VX0lOQ09NUExFVCIsICJTSUdORV9GSU5BTCIsICIiXSwgInJlcyI6IFsiJDI1eF4yLTEwMHg9MjV4KHgtNCk9MCQiLCAiJDI1eD0wJCBvICR4LTQ9MCQiLCAiJHg9MCxcXCA0JCJdfQ=="
  },
  {
   "id": "83a",
   "ex": 83,
   "ap": "a",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula sense aplicar-hi la fórmula general.",
   "enunciat": "$(x+2)(x-2) = 0$",
   "opcions": [
    "$x=2$",
    "$x=-2,\\ 2$",
    "$x=4$",
    "$x=-2$"
   ],
   "pistes": [
    "Un producte val zero quan algun dels seus factors ho és.",
    "Iguala cada factor a zero per separat i aïlla $x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJVbiBwcm9kdWN0ZSBkZSBkb3MgZmFjdG9ycyBpZ3VhbGF0IGEgemVybyB0w6kgRFVFUyBzb2x1Y2lvbnMsIHVuYSBwZXIgY2FkYSBmYWN0b3I6IG5vIGVuIGRlc2NhcnRpcyBjYXAuIiwgIiIsICJEZSAkeF4yPTQkIGVuY2FyYSBmYWx0YSBmZXIgbCdhcnJlbC4gw4lzIG3DqXMgY3VydCBpZ3VhbGFyIGNhZGEgZmFjdG9yIGEgemVyby4iLCAiVW4gcHJvZHVjdGUgZGUgZG9zIGZhY3RvcnMgaWd1YWxhdCBhIHplcm8gdMOpIERVRVMgc29sdWNpb25zLCB1bmEgcGVyIGNhZGEgZmFjdG9yOiBubyBlbiBkZXNjYXJ0aXMgY2FwLiJdLCAiZXJyIjogWyJGQUNUT1JfQ09NVV9JTkNPTVBMRVQiLCAiIiwgIkFSUkVMX09CTElEQURBIiwgIkZBQ1RPUl9DT01VX0lOQ09NUExFVCJdLCAicmVzIjogWyIkKHgrMikoeC0yKT0wIFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgeCsyPTAkIG8gJHgtMj0wJCIsICIkeD0tMiQgbyAkeD0yJCJdfQ=="
  },
  {
   "id": "83b",
   "ex": 83,
   "ap": "b",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula sense aplicar-hi la fórmula general.",
   "enunciat": "$(x-3)(x+3) = 0$",
   "opcions": [
    "$x=-3$",
    "$x=3$",
    "$x=-3,\\ 3$",
    "$x=9$"
   ],
   "pistes": [
    "Un producte val zero quan algun dels seus factors ho és.",
    "Iguala cada factor a zero per separat."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJBcXVlc3QgcHJvZHVjdGUgdMOpIERVRVMgc29sdWNpb25zLCB1bmEgcGVyIGNhZGEgZmFjdG9yOiBubyBlbiBkZXNjYXJ0aXMgY2FwLiIsICJBcXVlc3QgcHJvZHVjdGUgdMOpIERVRVMgc29sdWNpb25zLCB1bmEgcGVyIGNhZGEgZmFjdG9yOiBubyBlbiBkZXNjYXJ0aXMgY2FwLiIsICIiLCAiRGUgJHheMj05JCBlbmNhcmEgZmFsdGEgZmVyIGwnYXJyZWwuIMOJcyBtw6lzIGN1cnQgaWd1YWxhciBjYWRhIGZhY3RvciBhIHplcm8uIl0sICJlcnIiOiBbIkZBQ1RPUl9DT01VX0lOQ09NUExFVCIsICJGQUNUT1JfQ09NVV9JTkNPTVBMRVQiLCAiIiwgIkFSUkVMX09CTElEQURBIl0sICJyZXMiOiBbIiQoeC0zKSh4KzMpPTAgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4LTM9MCQgbyAkeCszPTAkIiwgIiR4PTMkIG8gJHg9LTMkIl19"
  },
  {
   "id": "83c",
   "ex": 83,
   "ap": "c",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula sense aplicar-hi la fórmula general.",
   "enunciat": "$(x+3)(2x-5)\\left(5 - \\dfrac{x}{2}\\right) = 0$",
   "opcions": [
    "$x=-3,\\ \\dfrac{5}{2},\\ -10$",
    "$x=-3,\\ \\dfrac{5}{2},\\ 10$",
    "$x=3,\\ -\\dfrac{5}{2},\\ -10$",
    "$x=-3,\\ \\dfrac{5}{2}$"
   ],
   "pistes": [
    "Aquí hi ha tres factors: n'hi ha prou que un sigui zero.",
    "Iguala cadascun dels tres factors a zero per separat."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJSZXZpc2EgZWwgdGVyY2VyIGZhY3RvcjogJDUtXFxmcmFje3h9ezJ9PTAgXFxSaWdodGFycm93IFxcZnJhY3t4fXsyfT01IFxcUmlnaHRhcnJvdyB4PTEwJCwgYW1iIHNpZ25lIHBvc2l0aXUuIiwgIiIsICJSZXZpc2EgZWwgc2lnbmUgZGUgY2FkYSBzb2x1Y2nDsyBwZXIgc2VwYXJhdCBlbiBhw69sbGFyICR4JCBhIGNhZGEgZmFjdG9yLiIsICJIaSBoYSBUUkVTIGZhY3RvcnMgZW4gYXF1ZXN0IHByb2R1Y3RlLCBubyBkb3M6IGVsIHRlcmNlciwgJDUtXFxmcmFje3h9ezJ9JCwgdGFtYsOpIGFwb3J0YSBsYSBzZXZhIHNvbHVjacOzLiJdLCAiZXJyIjogWyJTSUdORV9RVU9DSUVOVCIsICIiLCAiU0lHTkVfRklOQUwiLCAiRkFDVE9SX0NPTVVfSU5DT01QTEVUIl0sICJyZXMiOiBbIiR4KzM9MCBcXFJpZ2h0YXJyb3cgeD0tMyQiLCAiJDJ4LTU9MCBcXFJpZ2h0YXJyb3cgeD1cXGRmcmFjezV9ezJ9JCIsICIkNS1cXGRmcmFje3h9ezJ9PTAgXFxSaWdodGFycm93IHg9MTAkIl19"
  },
  {
   "id": "83d",
   "ex": 83,
   "ap": "d",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula sense aplicar-hi la fórmula general.",
   "enunciat": "$(x-5)^2 = 0$",
   "opcions": [
    "$x=5$ (doble)",
    "$x=25$",
    "$x=-5$ (doble)",
    "$x=5,\\ -5$"
   ],
   "pistes": [
    "Un quadrat només val zero quan la base val zero.",
    "Iguala la base a zero: és una solució doble."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiTm8gY2FsIGRlc2Vudm9sdXBhciBlbCBxdWFkcmF0OiBjb20gcXVlIGphIHZlIGZhY3Rvcml0emF0LCBuJ2hpIGhhIHByb3UgZCdpZ3VhbGFyIGxhIGJhc2UgYSB6ZXJvLiIsICJSZXZpc2EgZWwgc2lnbmU6IGRlICR4LTU9MCQgcydhw69sbGEgJHg9NSQsIG5vICR4PS01JC4iLCAiVW4gcXVhZHJhdCAkKHgtNSleMiQgbm9tw6lzIHZhbCB6ZXJvIHF1YW4gbGEgYmFzZSB2YWwgemVybzogJHgtNT0wJCwgdW5hIMO6bmljYSBzb2x1Y2nDsyAoZG9ibGUpLCBubyBkdWVzIGRlIHNpZ25lIG9wb3NhdC4iXSwgImVyciI6IFsiIiwgIlFVQURSQVRfSU5DT01QTEVUIiwgIlNJR05FX0ZJTkFMIiwgIklHVUFMVEFUX05PVEFCTEVfU0lHTkUiXSwgInJlcyI6IFsiJCh4LTUpXjI9MCBcXDtcXExvbmdyaWdodGFycm93XFw7IHgtNT0wJCIsICIkeD01JCAoc29sdWNpw7MgZG9ibGUpIl19"
  },
  {
   "id": "83e",
   "ex": 83,
   "ap": "e",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula sense aplicar-hi la fórmula general.",
   "enunciat": "$(x-2)^2 + x = x$",
   "opcions": [
    "$x=2,\\ 0$",
    "$x=4$",
    "$x=-2$ (doble)",
    "$x=2$ (doble)"
   ],
   "pistes": [
    "Simplifica primer: la $x$ apareix als dos costats i es cancel·la.",
    "Un cop simplificat queda un quadrat igualat a zero."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJMYSAkeCQgZGVscyBkb3MgY29zdGF0cyBlcyBjYW5jZWzCt2xhIHByaW1lciAoJCt4PXgkKSwgZGVpeGFudCBub23DqXMgJCh4LTIpXjI9MCQ6IG5vIGhpIGhhIHVuYSBzZWdvbmEgc29sdWNpw7MgJHg9MCQuIiwgIk5vIGNhbCBkZXNlbnZvbHVwYXIgZWwgcXVhZHJhdDsgc2ltcGxpZmljYSBwcmltZXIgY2FuY2VswrdsYW50IGxhICR4JCBkZWxzIGRvcyBjb3N0YXRzIGkgaWd1YWxhIGxhIGJhc2UgYSB6ZXJvLiIsICJSZXZpc2EgZWwgc2lnbmU6IGRlICR4LTI9MCQgcydhw69sbGEgJHg9MiQsIG5vICR4PS0yJC4iLCAiIl0sICJlcnIiOiBbIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iLCAiUVVBRFJBVF9JTkNPTVBMRVQiLCAiU0lHTkVfRklOQUwiLCAiIl0sICJyZXMiOiBbIkxhICR4JCBkZWxzIGRvcyBjb3N0YXRzIGVzIGNhbmNlbMK3bGE6ICQoeC0yKV4yK3g9eCBcXDtcXExvbmdyaWdodGFycm93XFw7ICh4LTIpXjI9MCQiLCAiJHg9MiQgKHNvbHVjacOzIGRvYmxlKSJdfQ=="
  },
  {
   "id": "83f",
   "ex": 83,
   "ap": "f",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula sense aplicar-hi la fórmula general.",
   "enunciat": "$x\\left(\\dfrac{3x}{4} - \\dfrac{4}{5}\\right)^2 = 0$",
   "opcions": [
    "$x=0,\\ \\dfrac{16}{15}$",
    "$x=0,\\ -\\dfrac{16}{15}$",
    "$x=\\dfrac{16}{15}$",
    "$x=0,\\ \\dfrac{4}{5}$"
   ],
   "pistes": [
    "Un producte val zero quan algun dels seus factors ho és: aquí hi ha el factor $x$ i el factor al quadrat.",
    "El factor al quadrat compta com una única solució, no cal repetir-la."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiUmV2aXNhIGVsIHNpZ25lIGVuIGHDr2xsYXIgJHgkIGRpbnMgZGVsIHNlZ29uIGZhY3RvcjogJFxcZnJhY3szeH17NH09XFxmcmFjezR9ezV9IFxcUmlnaHRhcnJvdyB4PVxcZnJhY3sxNn17MTV9JCwgcG9zaXRpdS4iLCAiQXF1ZXN0IHByb2R1Y3RlIHTDqSBET1MgZmFjdG9ycyAoJHgkIGkgZWwgcXVhZHJhdCk6IGxhIHNvbHVjacOzICR4PTAkIGRlbCBwcmltZXIgZmFjdG9yIHRhbWLDqSBjb21wdGEsIG5vIG5vbcOpcyBsYSBkZSBkaW5zIGRlbCBxdWFkcmF0LiIsICJVbiBjb3AgYcOvbGxhZGEgJFxcZnJhY3szeH17NH09XFxmcmFjezR9ezV9JCwgZW5jYXJhIGZhbHRhIG11bHRpcGxpY2FyIHBlciAkXFxmcmFjezR9ezN9JCBwZXIgYWNhYmFyIGQnYcOvbGxhciAkeCQuIl0sICJlcnIiOiBbIiIsICJTSUdORV9GSU5BTCIsICJGQUNUT1JfQ09NVV9JTkNPTVBMRVQiLCAiQUlMTEFNRU5UX0lOQ09NUExFVCJdLCAicmVzIjogWyIkeD0wJCBvICRcXGxlZnQoXFxkZnJhY3szeH17NH0tXFxkZnJhY3s0fXs1fVxccmlnaHQpXjI9MCQiLCAiRGVsIHNlZ29uIGZhY3RvcjogJFxcZGZyYWN7M3h9ezR9PVxcZGZyYWN7NH17NX0gXFxSaWdodGFycm93IHg9XFxkZnJhY3sxNn17MTV9JCJdfQ=="
  },
  {
   "id": "84a",
   "ex": 84,
   "ap": "a",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol les equacions següents.",
   "enunciat": "$(x+1)(x-3) + 3 = 0$",
   "opcions": [
    "$x=-2,\\ 0$",
    "$x=0,\\ 4$",
    "$x=-1,\\ 3$",
    "$x=0,\\ 2$"
   ],
   "pistes": [
    "Desenvolupa el producte $(x+1)(x-3)$ i simplifica sumant-hi el $3$.",
    "Un cop simplificat, hauria de quedar una equació incompleta (sense terme independent)."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJSZXZpc2EgZWwgc2lnbmUgZGUgbGEgc2Vnb25hIHNvbHVjacOzOiBkZSAkeCh4LTIpPTAkIHN1cnQgJHg9MCQgbyAkeD0yJCwgbm8gJHg9LTIkLiIsICJFbCB0ZXJtZSBlbiAkeCQgc3VydCBkZSAkLTN4K3g9LTJ4JCwgbm8gZGUgJC0zeC14JC4iLCAiQXF1ZXN0cyBzZXJpZW4gZWxzIHZhbG9ycyBxdWUgYW51bMK3bGVuICQoeCsxKSQgaSAkKHgtMykkIHBlciBzZXBhcmF0LCBwZXLDsiBsJ2VxdWFjacOzIHTDqSB1biAkKzMkIGFkZGljaW9uYWwgcXVlIGNhbnZpYSBlbCByZXN1bHRhdDogcHJpbWVyIGNhbCBkZXNlbnZvbHVwYXIgaSBzaW1wbGlmaWNhci4iLCAiIl0sICJlcnIiOiBbIlNJR05FX0ZJTkFMIiwgIkFHUlVQQUNJT19URVJNRVNfTUFMIiwgIkZBQ1RPUl9DT01VX0lOQ09NUExFVCIsICIiXSwgInJlcyI6IFsiJCh4KzEpKHgtMykrMz0wIFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgeF4yLTN4K3gtMyszPTAkIiwgIiR4XjItMng9MCBcXDtcXExvbmdyaWdodGFycm93XFw7IHgoeC0yKT0wJCIsICIkeD0wJCBvICR4PTIkIl19"
  },
  {
   "id": "84b",
   "ex": 84,
   "ap": "b",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol les equacions següents.",
   "enunciat": "$(x+9)(x-9) = 3(x-27)$",
   "opcions": [
    "$x=-9,\\ 9$",
    "$x=-6,\\ 9$",
    "$x=0,\\ 3$",
    "$x=0,\\ -3$"
   ],
   "pistes": [
    "Desenvolupa $(x+9)(x-9)$ com a diferència de quadrats i el costat dret per separat.",
    "Passa tot a un costat: hauria de quedar una equació incompleta."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJBcXVlc3RzIHNlcmllbiBlbHMgdmFsb3JzIHF1ZSBhbnVswrdsZW4gZWwgY29zdGF0IGVzcXVlcnJlIHRvdCBzb2wsIHBlcsOyIGwnZXF1YWNpw7MgdMOpIHVuIGNvc3RhdCBkcmV0IHF1ZSBjYWwgZGVzZW52b2x1cGFyIGkgcGFzc2FyIGEgbCdlc3F1ZXJyYSBhYmFucyBkZSByZXNvbGRyZS4iLCAiRWwgJDMkIG11bHRpcGxpY2EgZWxzIGRvcyB0ZXJtZXMgZGVsIHBhcsOobnRlc2k6ICQzKHgtMjcpPTN4LTgxJC4iLCAiIiwgIlJldmlzYSBlbCBzaWduZTogZGUgJHgoeC0zKT0wJCBzdXJ0ICR4PTAkIG8gJHg9MyQsIG5vICR4PS0zJC4iXSwgImVyciI6IFsiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICJESVNUUklCVUNJT19JTkNPTVBMRVRBIiwgIiIsICJTSUdORV9GSU5BTCJdLCAicmVzIjogWyIkKHgrOSkoeC05KT0zKHgtMjcpIFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgeF4yLTgxPTN4LTgxJCIsICIkeF4yLTN4PTAgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4KHgtMyk9MCQiLCAiJHg9MCQgbyAkeD0zJCJdfQ=="
  },
  {
   "id": "84c",
   "ex": 84,
   "ap": "c",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol les equacions següents.",
   "enunciat": "$x(3x-2) = 65$",
   "opcions": [
    "$x=-\\dfrac{13}{3},\\ 5$",
    "$x=-\\dfrac{1}{3},\\ 1$",
    "$x=\\dfrac{13}{3},\\ -5$",
    "$x=\\dfrac{13}{3},\\ 5$"
   ],
   "pistes": [
    "Desenvolupa el producte per obtenir una equació de la forma $ax^2+bx+c=0$.",
    "Aplica la fórmula general amb $a=3,\\ b=-2,\\ c=-65$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiUmV2aXNhIGVsIGRpc2NyaW1pbmFudDogJFxcRGVsdGE9KC0yKV4yLTRcXGNkb3QzXFxjZG90KC02NSk9NCs3ODA9Nzg0JCwgaSAkXFxzcXJ0ezc4NH09MjgkLCBubyB1biB2YWxvciBtw6lzIHBldGl0LiIsICJSZXZpc2EgZWwgc2lnbmUgZGUgJC1iJCBhbCBudW1lcmFkb3IgZGUgbGEgZsOzcm11bGEgZ2VuZXJhbDogbCdlcXVhY2nDsyDDqXMgJDN4XjItMngtNjU9MCQsIGFtYiAkYj0tMiQuIiwgIlVuYSBkZSBsZXMgZHVlcyBzb2x1Y2lvbnMgw6lzIG5lZ2F0aXZhOiByZXZpc2EgZWxzIGRvcyBjYXNvcyBkZWwgJFxccG0kIHBlciBzZXBhcmF0LiJdLCAiZXJyIjogWyIiLCAiT1JEUkVfRElWSVNJT05TIiwgIlNJR05FX1FVT0NJRU5UIiwgIlNJR05FX0ZJTkFMIl0sICJyZXMiOiBbIiR4KDN4LTIpPTY1IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgM3heMi0yeC02NT0wJCIsICIkXFxEZWx0YT0oLTIpXjItNFxcY2RvdDNcXGNkb3QoLTY1KT00Kzc4MD03ODQkLCAkXFxzcXJ0ezc4NH09MjgkIiwgIiR4PVxcZGZyYWN7MlxccG0yOH17Nn0gXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4PTUkIG8gJHg9XFxkZnJhY3stMjZ9ezZ9PS1cXGRmcmFjezEzfXszfSQiXX0="
  },
  {
   "id": "84d",
   "ex": 84,
   "ap": "d",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol les equacions següents.",
   "enunciat": "$4x - (x^2-4) = 2x - 4$",
   "opcions": [
    "$x=2,\\ 4$",
    "$x=0,\\ 2$",
    "$x=-2,\\ 4$",
    "$x=2,\\ -4$"
   ],
   "pistes": [
    "Distribueix el $-(x^2-4)$ i passa tots els termes a un costat.",
    "Aplica la fórmula general amb $a=-1,\\ b=2,\\ c=8$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJSZXZpc2EgZWwgc2lnbmUgZGUgbGEgcHJpbWVyYSBzb2x1Y2nDszogJFxcZGZyYWN7LTIrNn17LTJ9PS0yJC4iLCAiUmV2aXNhIGVsIHNpZ25lIGVuIGRpc3RyaWJ1aXIgJC0oeF4yLTQpJDogZWwgJC0kIGFmZWN0YSBlbHMgZG9zIHRlcm1lcywgZG9uYW50ICQteF4yKzQkLCBubyBub23DqXMgZWwgcHJpbWVyLiIsICIiLCAiUmV2aXNhIGVsIHNpZ25lIGRlICQtYiQgYWwgbnVtZXJhZG9yOiBsJ2VxdWFjacOzIHJlb3JkZW5hZGEgw6lzICQteF4yKzJ4Kzg9MCQsIGFtYiAkYj0yJCwgYWl4w60gcXVlIGVsIG51bWVyYWRvciBwb3J0YSAkLTIkLiJdLCAiZXJyIjogWyJTSUdORV9GSU5BTCIsICJNRU5ZU19QQVJFTlRFU0kiLCAiIiwgIlNJR05FX1FVT0NJRU5UIl0sICJyZXMiOiBbIiQ0eC0oeF4yLTQpPTJ4LTQgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyA0eC14XjIrND0yeC00JCIsICIkLXheMis0eC0yeCs0KzQ9MCBcXDtcXExvbmdyaWdodGFycm93XFw7IC14XjIrMngrOD0wJCIsICIkXFxEZWx0YT0yXjItNFxcY2RvdCgtMSlcXGNkb3Q4PTQrMzI9MzYkLCAkXFxzcXJ0ezM2fT02JDogJHg9XFxkZnJhY3stMlxccG02fXstMn0gXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4PS0yJCBvICR4PTQkIl19"
  },
  {
   "id": "84e",
   "ex": 84,
   "ap": "e",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol les equacions següents.",
   "enunciat": "$(2x+3)(2x-3) = 135$",
   "opcions": [
    "$x=6$",
    "$x=-12,\\ 12$",
    "$x=-6,\\ 6$",
    "$x=-3,\\ 3$"
   ],
   "pistes": [
    "Desenvolupa el producte com a diferència de quadrats: $(2x+3)(2x-3)=4x^2-9$.",
    "Aïlla $x^2$ i fes l'arrel quadrada als dos costats (recorda el $\\pm$)."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJVbiBxdWFkcmF0ICR4XjI9MzYkIHTDqSBEVUVTIHNvbHVjaW9ucywgJHg9NiQgaSAkeD0tNiQ6IG5vIGVuIGRlc2NhcnRpcyBjYXAgYXJyYW4gZGUgbCdhcnJlbCBxdWFkcmFkYS4iLCAiVCdoYXMgZGVpeGF0IGVsICQ0JDogJCgyeCleMj00eF4yJCwgbm8gJHheMiQuIiwgIiIsICJIYXMgZmV0IGwnYXJyZWwgZGUgJDE0NCQgaSBoYXMgZGl2aWRpdCBlbCAkMTIkIGVudHJlICQ0JC4gUHJpbWVyIGVzIGRpdmlkZWl4OiAkeF4yPTE0NDo0PTM2JC4iXSwgImVyciI6IFsiRkFDVE9SX0NPTVVfSU5DT01QTEVUIiwgIlFVQURSQVRfSU5DT01QTEVUIiwgIiIsICJPUkRSRV9BUlJFTF9ESVZJU0lPIl0sICJyZXMiOiBbIiQoMngrMykoMngtMyk9MTM1IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgNHheMi05PTEzNSQiLCAiJDR4XjI9MTQ0IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgeF4yPTM2JCIsICIkeD1cXHBtNiQiXX0="
  },
  {
   "id": "84f",
   "ex": 84,
   "ap": "f",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol les equacions següents.",
   "enunciat": "$x^2 - \\dfrac{23}{4}x = 18$",
   "opcions": [
    "$x=-\\dfrac{9}{2},\\ 16$",
    "$x=-\\dfrac{9}{4},\\ 8$",
    "$x=\\dfrac{9}{4},\\ -8$",
    "$x=-\\dfrac{9}{8},\\ 4$"
   ],
   "pistes": [
    "Multiplica tota l'equació per $4$ per eliminar el denominador i obtenir una equació de segon grau amb coeficients enters.",
    "Aplica la fórmula general amb $a=4,\\ b=-23,\\ c=-72$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgZGl2aWRpdCBlbnRyZSAkYT00JC4gRWwgZGVub21pbmFkb3IgZGUgbGEgZsOzcm11bGEgw6lzICQyYT04JC4iLCAiIiwgIlJldmlzYSBlbCBzaWduZSBkZSAkLWIkIGFsIG51bWVyYWRvcjogYW1iICRiPS0yMyQsIGVsIG51bWVyYWRvciBwb3J0YSAkKzIzJC4iLCAiQWwgZmluYWwgY2FsIGRpdmlkaXIgZW50cmUgJDJhPTgkLCBubyBlbnRyZSB1biBhbHRyZSB2YWxvcjogcmV2aXNhIGVsIGRlbm9taW5hZG9yIGRlIGxlcyBkdWVzIHNvbHVjaW9ucy4iXSwgImVyciI6IFsiT1JEUkVfTVVMVElQTElDQUNJT19ESVZJU0lPIiwgIiIsICJTSUdORV9RVU9DSUVOVCIsICJPUkRSRV9ESVZJU0lPTlMiXSwgInJlcyI6IFsiTXVsdGlwbGlxdWVtIHBlciAkNCQ6ICQ0eF4yLTIzeD03MiBcXDtcXExvbmdyaWdodGFycm93XFw7IDR4XjItMjN4LTcyPTAkIiwgIiRcXERlbHRhPSgtMjMpXjItNFxcY2RvdDRcXGNkb3QoLTcyKT01MjkrMTE1Mj0xNjgxJCwgJFxcc3FydHsxNjgxfT00MSQiLCAiJHg9XFxkZnJhY3syM1xccG00MX17OH0gXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4PTgkIG8gJHg9XFxkZnJhY3stMTh9ezh9PS1cXGRmcmFjezl9ezR9JCJdfQ=="
  },
  {
   "id": "84g",
   "ex": 84,
   "ap": "g",
   "bloc": "factoritzacio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol les equacions següents.",
   "enunciat": "$x^2 - 7x + \\dfrac{13}{4} = 0$",
   "opcions": [
    "$x=\\dfrac{1}{2},\\ \\dfrac{13}{2}$",
    "$x=-\\dfrac{1}{2},\\ -\\dfrac{13}{2}$",
    "$x=\\dfrac{1}{4},\\ \\dfrac{13}{4}$",
    "$x=\\dfrac{1}{2},\\ 6$"
   ],
   "pistes": [
    "El terme independent ja és una fracció: pots deixar l'equació tal qual i aplicar la fórmula directament amb $c=\\frac{13}{4}$.",
    "Aplica la fórmula general amb $a=1,\\ b=-7,\\ c=\\frac{13}{4}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiUmV2aXNhIGVsIHNpZ25lIGRlICQtYiQgYWwgbnVtZXJhZG9yOiBhbWIgJGI9LTckLCBlbCBudW1lcmFkb3IgcG9ydGEgJCs3JCwgaSBlbCByZXN1bHRhdCBmaW5hbCDDqXMgcG9zaXRpdS4iLCAiQWwgZmluYWwgY2FsIGRpdmlkaXIgZW50cmUgJDJhPTIkIChwZXJxdcOoICRhPTEkKSwgbm8gZW50cmUgJDQkOiByZXZpc2EgZWwgZGVub21pbmFkb3IgZGUgbGVzIGR1ZXMgc29sdWNpb25zLiIsICJSZXZpc2EgbGEgc2Vnb25hIHNvbHVjacOzOiAkXFxkZnJhY3sxM317Mn0kIG5vIGVzIHNpbXBsaWZpY2EgYSAkNiQ7IGNvbXByb3ZhIGxhIGRpdmlzacOzICRcXGRmcmFjezcrNn17Mn0kLiJdLCAiZXJyIjogWyIiLCAiU0lHTkVfUVVPQ0lFTlQiLCAiT1JEUkVfRElWSVNJT05TIiwgIkFSSVRNRVRJQ0FfUEFTX0lOVEVSTUVESSJdLCAicmVzIjogWyIkYT0xLFxcIGI9LTcsXFwgYz1cXGRmcmFjezEzfXs0fSQ6ICRcXERlbHRhPSgtNyleMi00XFxjZG90MVxcY2RvdFxcZGZyYWN7MTN9ezR9PTQ5LTEzPTM2JCIsICIkXFxzcXJ0ezM2fT02JDogJHg9XFxkZnJhY3s3XFxwbTZ9ezJ9JCIsICIkeD1cXGRmcmFjezEzfXsyfSQgbyAkeD1cXGRmcmFjezF9ezJ9JCJdfQ=="
  },
  {
   "id": "353a",
   "ex": 353,
   "ap": "a",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Comprova si el parell de valors donat és solució d'aquest sistema substituint-lo a les dues equacions.",
   "enunciat": "$\\left.\\begin{array}{r}x+y=5\\\\ x-y=1\\end{array}\\right\\}\\qquad x=3,\\ y=2$",
   "opcions": [
    "No: només compleix la primera",
    "No: no en compleix cap",
    "Sí: compleix les dues equacions",
    "No: només compleix la segona"
   ],
   "pistes": [
    "Posa $x=3$ i $y=2$ a la primera equació. Dona $5$?",
    "Fes el mateix a la segona. Dona $1$?"
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJUb3JuYSBhIGZlciBsYSBzZWdvbmE6ICQzLTI9MSQuIFRhbWLDqSBlcyBjb21wbGVpeC4iLCAiJDMrMj01JCBpICQzLTI9MSQ6IGVzIGNvbXBsZWl4ZW4gdG90ZXMgZHVlcy4iLCAiIiwgIlRvcm5hIGEgZmVyIGxhIHByaW1lcmE6ICQzKzI9NSQuIFRhbWLDqSBlcyBjb21wbGVpeC4iXSwgImVyciI6IFsiU1VCU1RJVFVDSU9fTUFMX0ZFVEEiLCAiVkVSRURJQ1RFX0lOVkVSVElUIiwgIiIsICJTVUJTVElUVUNJT19NQUxfRkVUQSJdLCAicmVzIjogWyJQcmltZXJhOiAkMysyPTUkIOKckyIsICJTZWdvbmE6ICQzLTI9MSQg4pyTIiwgIkNvbXBsZWl4IHRvdGVzIGR1ZXM6IMOpcyBzb2x1Y2nDsy4iXX0="
  },
  {
   "id": "353b",
   "ex": 353,
   "ap": "b",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Comprova si el parell de valors donat és solució d'aquest sistema substituint-lo a les dues equacions.",
   "enunciat": "$\\left.\\begin{array}{r}x+y=6\\\\ 2x-y=1\\end{array}\\right\\}\\qquad x=4,\\ y=2$",
   "opcions": [
    "No: compleix la segona però no la primera",
    "No: no en compleix cap",
    "No: compleix la primera però no la segona",
    "Sí: compleix les dues equacions"
   ],
   "pistes": [
    "Posa $x=4$ i $y=2$ a la primera equació. Dona $6$?",
    "Fes el mateix a la segona: $2\\cdot4-2$. Dona $1$?"
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyLDiXMgYWwgcmV2w6lzOiAkNCsyPTYkIGVzIGNvbXBsZWl4LCBpICQyXFxjZG90NC0yPTZcXG5lMSQgbm8uIiwgIlRvcm5hIGEgZmVyIGxhIHByaW1lcmE6ICQ0KzI9NiQuIEFxdWVzdGEgc8OtIHF1ZSBlcyBjb21wbGVpeC4iLCAiIiwgIkhhcyBjb21wcm92YXQgbm9tw6lzIGxhIHByaW1lcmEuIEEgbGEgc2Vnb25hLCAkMlxcY2RvdDQtMj02JCwgaSBubyAkMSQuIFBlciBzZXIgc29sdWNpw7MgaGEgZGUgY29tcGxpciBUT1RFUyBkdWVzIGVxdWFjaW9ucy4iXSwgImVyciI6IFsiU1VCU1RJVFVDSU9fTUFMX0ZFVEEiLCAiU1VCU1RJVFVDSU9fTUFMX0ZFVEEiLCAiIiwgIlZFUkVESUNURV9JTlZFUlRJVCJdLCAicmVzIjogWyJQcmltZXJhOiAkNCsyPTYkIOKckyIsICJTZWdvbmE6ICQyXFxjZG90NC0yPTZcXG5lMSQg4pyXIiwgIk5vIGNvbXBsZWl4IGxhIHNlZ29uYTogbm8gw6lzIHNvbHVjacOzIGRlbCBzaXN0ZW1hLiJdfQ=="
  },
  {
   "id": "85a",
   "ex": 85,
   "ap": "a",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol pel mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}x+y=2\\\\ x-y=6\\end{array}\\right\\}$",
   "opcions": [
    "$x=4,\\ y=-2$",
    "$x=-2,\\ y=4$",
    "$x=8,\\ y=-6$",
    "$x=4,\\ y=2$"
   ],
   "pistes": [
    "Suma les dues equacions directament: els termes en $y$ són oposats i s'anul·len (mètode de reducció).",
    "Un cop trobada $x$, substitueix-la a qualsevol de les dues equacions per trobar $y$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIGludGVyY2FudmlhdCBlbHMgdmFsb3JzIGRlICR4JCBpICR5JDogdG9ybmEgYSBzdWJzdGl0dWlyIGVsIHZhbG9yIHRyb2JhdCBhIHVuYSBkZSBsZXMgZXF1YWNpb25zIG9yaWdpbmFscyBwZXIgY29tcHJvdmFyIHF1aW4gw6lzIHF1aW4uIiwgIkRlc3Byw6lzIGRlIHN1bWFyIGxlcyBkdWVzIGVxdWFjaW9ucyB0J2hhIGRlIHF1ZWRhciAkMng9OCQ6IGVuY2FyYSBmYWx0YSBkaXZpZGlyIGVudHJlICQyJCBwZXIgYcOvbGxhciAkeCQuIiwgIlVuIGNvcCB0cm9iYXQgJHg9NCQsIHN1YnN0aXR1ZWl4LWxvIGEgJHgreT0yJCBhbWIgY3VyYSBhbWIgZWxzIHNpZ25lczogJDQreT0yIFxcUmlnaHRhcnJvdyB5PS0yJC4iXSwgImVyciI6IFsiIiwgIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIiwgIkZBQ1RPUl9DT01VX01BTF9ESVZJRElUIiwgIlNJR05FX0ZJTkFMIl0sICJyZXMiOiBbIlN1bWFudCBsZXMgZHVlcyBlcXVhY2lvbnMsIGxhICR5JCBzJ2VsaW1pbmE6ICRcXGJlZ2lue2FycmF5fXtyfXgreT0yXFxcXHgteT02XFxcXFxcaGxpbmUgMng9OFxcZW5ke2FycmF5fSQiLCAiJHg9NCQiLCAiJHk9Mi00PS0yJCJdfQ=="
  },
  {
   "id": "85b",
   "ex": 85,
   "ap": "b",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol pel mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}2x+3y=4\\\\ 2x-3y=4\\end{array}\\right\\}$",
   "opcions": [
    "$x=2,\\ y=0$",
    "$x=0,\\ y=2$",
    "$x=2,\\ y=\\dfrac{4}{3}$",
    "$x=4,\\ y=0$"
   ],
   "pistes": [
    "Els coeficients de $y$ ja són oposats: suma les dues equacions directament (reducció).",
    "Un cop trobada $x$, substitueix per trobar $y$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIGludGVyY2FudmlhdCBlbHMgdmFsb3JzIGRlICR4JCBpICR5JDogdG9ybmEgYSBzdWJzdGl0dWlyIGEgdW5hIGVxdWFjacOzIG9yaWdpbmFsIHBlciBjb25maXJtYXIgcXVpbiB2YWxvciDDqXMgZGUgcXVpbmEgaW5jw7Jnbml0YS4iLCAiVW4gY29wICR4PTIkLCBzdWJzdGl0dWVpeCBhICQyeCszeT00JDogJDQrM3k9NCBcXFJpZ2h0YXJyb3cgM3k9MCBcXFJpZ2h0YXJyb3cgeT0wJC4iLCAiRGVzcHLDqXMgZGUgc3VtYXIgbGVzIGVxdWFjaW9ucyB0J2hhIGRlIHF1ZWRhciAkNHg9OCQ6IGVuY2FyYSBmYWx0YSBkaXZpZGlyIGVudHJlICQ0JCBwZXIgYcOvbGxhciAkeCQuIl0sICJlcnIiOiBbIiIsICJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyIsICJTSUdORV9GSU5BTCIsICJGQUNUT1JfQ09NVV9NQUxfRElWSURJVCJdLCAicmVzIjogWyJTdW1hbnQgbGVzIGVxdWFjaW9ucywgbGEgJHkkIHMnZWxpbWluYTogJFxcYmVnaW57YXJyYXl9e3J9MngrM3k9NFxcXFwyeC0zeT00XFxcXFxcaGxpbmUgNHg9OFxcZW5ke2FycmF5fSQiLCAiJHg9MiQiLCAiJDN5PTQtMlxcY2RvdDI9MCBcXFJpZ2h0YXJyb3cgeT0wJCJdfQ=="
  },
  {
   "id": "85c",
   "ex": 85,
   "ap": "c",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol pel mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}x+2y=5\\\\ 2x+5y=11\\end{array}\\right\\}$",
   "opcions": [
    "$x=3,\\ y=1$",
    "$x=1,\\ y=3$",
    "$x=-27,\\ y=16$",
    "$x=3,\\ y=-1$"
   ],
   "pistes": [
    "Multiplica la primera equació per $-2$ perquè els coeficients de $x$ es cancel·lin en sumar (reducció).",
    "Un cop trobada $y$, substitueix a qualsevol equació original per trobar $x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIGludGVyY2FudmlhdCAkeCQgaSAkeSQ6IHN1YnN0aXR1ZWl4IGEgbCdlcXVhY2nDsyBvcmlnaW5hbCBwZXIgY29tcHJvdmFyIHF1aW4gdmFsb3IgY29ycmVzcG9uIGEgcXVpbmEgaW5jw7Jnbml0YS4iLCAiRW4gbXVsdGlwbGljYXIgbGEgcHJpbWVyYSBlcXVhY2nDsyBwZXIgJC0yJCwgVE9UUyBlbHMgc2V1cyB0ZXJtZXMgZXMgbXVsdGlwbGlxdWVuLCBpbmNsb2VudC1oaSBlbCAkNSQgZGUgbGEgZHJldGEuIiwgIlN1YnN0aXR1ZWl4ICR4PTMkIGEgJHgrMnk9NSQ6IHN1cnQgJHk9MSQsIHBvc2l0aXUuIl0sICJlcnIiOiBbIiIsICJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyIsICJFTlRFUl9NVUxUSVBMSUNBX0RFTk9NSU5BRE9SIiwgIlNJR05FX0ZJTkFMIl0sICJyZXMiOiBbIk11bHRpcGxpcXVlbSBsYSBwcmltZXJhIHBlciAkLTIkOiAkXFxiZWdpbnthcnJheX17cn0tMngtNHk9LTEwXFxcXDJ4KzV5PTExXFxcXFxcaGxpbmUgeT0xXFxlbmR7YXJyYXl9JCIsICJBbWIgJHk9MSQ6ICR4KzJcXGNkb3QxPTUgXFxSaWdodGFycm93IHg9MyQiXX0="
  },
  {
   "id": "85d",
   "ex": 85,
   "ap": "d",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol pel mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}2x+3y=8\\\\ x+2y=3\\end{array}\\right\\}$",
   "opcions": [
    "$x=7,\\ y=2$",
    "$x=7,\\ y=-2$",
    "$x=25,\\ y=-11$",
    "$x=-2,\\ y=7$"
   ],
   "pistes": [
    "Multiplica la segona equació per $-2$ perquè els coeficients de $x$ es cancel·lin en sumar.",
    "Un cop trobada $y$, substitueix a qualsevol equació original."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJVbiBjb3AgJHg9NyQsIHN1YnN0aXR1ZWl4IGEgJHgrMnk9MyQ6ICQ3KzJ5PTMgXFxSaWdodGFycm93IHk9LTIkLCBhbWIgc2lnbmUgbmVnYXRpdS4iLCAiIiwgIkVuIG11bHRpcGxpY2FyIGxhIHNlZ29uYSBlcXVhY2nDsyBwZXIgJC0yJCwgVE9UUyBlbHMgc2V1cyB0ZXJtZXMgZXMgbXVsdGlwbGlxdWVuLCBpbmNsb2VudC1oaSBlbCAkMyQgZGUgbGEgZHJldGEuIiwgIkhhcyBpbnRlcmNhbnZpYXQgJHgkIGkgJHkkOiBjb21wcm92YS1obyBzdWJzdGl0dWludCBhIGwnZXF1YWNpw7Mgb3JpZ2luYWwuIl0sICJlcnIiOiBbIlNJR05FX0ZJTkFMIiwgIiIsICJFTlRFUl9NVUxUSVBMSUNBX0RFTk9NSU5BRE9SIiwgIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIl0sICJyZXMiOiBbIk11bHRpcGxpcXVlbSBsYSBzZWdvbmEgcGVyICQtMiQ6ICRcXGJlZ2lue2FycmF5fXtyfTJ4KzN5PThcXFxcLTJ4LTR5PS02XFxcXFxcaGxpbmUgLXk9MlxcZW5ke2FycmF5fSQiLCAiJHk9LTIkOyBzdWJzdGl0dWludDogJHgrMlxcY2RvdCgtMik9MyBcXFJpZ2h0YXJyb3cgeD03JCJdfQ=="
  },
  {
   "id": "85e",
   "ex": 85,
   "ap": "e",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol pel mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}x+y=9\\\\ 20x-3y=-4\\end{array}\\right\\}$",
   "opcions": [
    "$x=1,\\ y=-8$",
    "$x=8,\\ y=1$",
    "$x=17,\\ y=-8$",
    "$x=1,\\ y=8$"
   ],
   "pistes": [
    "Aïlla $x=9-y$ de la primera equació (substitució).",
    "Substitueix aquesta expressió a la segona equació i resol per $y$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJTdWJzdGl0dWVpeCAkeD0xJCBhICR4K3k9OSQ6IHN1cnQgJHk9OCQsIHBvc2l0aXUuIiwgIkhhcyBpbnRlcmNhbnZpYXQgJHgkIGkgJHkkOiBzdWJzdGl0dWVpeCBhIGwnZXF1YWNpw7Mgb3JpZ2luYWwgcGVyIGNvbXByb3Zhci1oby4iLCAiUmV2aXNhIGVsIHNpZ25lIGRlIGwnw7psdGltYSBkaXZpc2nDszogJC0yM3k9LTE4NCQgZG9uYSAkeT04JCwgcG9zaXRpdS4iLCAiIl0sICJlcnIiOiBbIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iLCAiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiLCAiU0lHTkVfRklOQUwiLCAiIl0sICJyZXMiOiBbIkHDr2xsZW0gJHg9OS15JCBpIGhvIHBvc2VtIGEgbGEgc2Vnb25hOiAkMjAoOS15KS0zeT0tNCBcXDtcXExvbmdyaWdodGFycm93XFw7IDE4MC0yMHktM3k9LTQkIiwgIiQtMjN5PS0xODQgXFxSaWdodGFycm93IHk9OCQiLCAiJHg9OS04PTEkIl19"
  },
  {
   "id": "85f",
   "ex": 85,
   "ap": "f",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol pel mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}2x-3y=-25\\\\ 12x-3y=75\\end{array}\\right\\}$",
   "opcions": [
    "$x=10,\\ y=-15$",
    "$x=-10,\\ y=15$",
    "$x=10,\\ y=15$",
    "$x=15,\\ y=10$"
   ],
   "pistes": [
    "Resta la segona equació de la primera: el coeficient de $y$ coincideix i s'anul·la (reducció).",
    "Un cop trobada $x$, substitueix a qualsevol equació original."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJVbiBjb3AgJHg9MTAkLCBzdWJzdGl0dWVpeCBhICQyeC0zeT0tMjUkOiAkMjAtM3k9LTI1IFxcUmlnaHRhcnJvdyB5PTE1JCwgYW1iIHNpZ25lIHBvc2l0aXUuIiwgIlJldmlzYSBlbCBzaWduZSBlbiBhw69sbGFyICR4JDogJC0xMHg9LTEwMCBcXFJpZ2h0YXJyb3cgeD0xMCQsIHBvc2l0aXUuIiwgIiIsICJIYXMgaW50ZXJjYW52aWF0ICR4JCBpICR5JDogY29tcHJvdmEtaG8gc3Vic3RpdHVpbnQgYSBsJ2VxdWFjacOzIG9yaWdpbmFsLiJdLCAiZXJyIjogWyJTSUdORV9GSU5BTCIsICJTSUdORV9GSU5BTCIsICIiLCAiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiXSwgInJlcyI6IFsiUmVzdGFudCwgbGEgJHkkIHMnZWxpbWluYTogJFxcYmVnaW57YXJyYXl9e3J9MngtM3k9LTI1XFxcXDEyeC0zeT03NVxcXFxcXGhsaW5lIC0xMHg9LTEwMFxcZW5ke2FycmF5fSQiLCAiJHg9MTAkOyBzdWJzdGl0dWludDogJDIwLTN5PS0yNSBcXFJpZ2h0YXJyb3cgeT0xNSQiXX0="
  },
  {
   "id": "85g",
   "ex": 85,
   "ap": "g",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol pel mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}x+2y=5\\\\ 2x+y=7\\end{array}\\right\\}$",
   "opcions": [
    "$x=1,\\ y=3$",
    "$x=3,\\ y=1$",
    "$x=3,\\ y=-1$",
    "$x=-4,\\ y=\\dfrac{9}{2}$"
   ],
   "pistes": [
    "Multiplica la segona equació per $-2$ perquè els coeficients de $x$ es cancel·lin en sumar.",
    "Un cop trobada $x$, substitueix a qualsevol equació original."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgaW50ZXJjYW52aWF0ICR4JCBpICR5JDogY29tcHJvdmEtaG8gc3Vic3RpdHVpbnQgYSBsJ2VxdWFjacOzIG9yaWdpbmFsLiIsICIiLCAiVW4gY29wICR4PTMkLCBzdWJzdGl0dWVpeCBhICR4KzJ5PTUkOiAkMysyeT01IFxcUmlnaHRhcnJvdyB5PTEkLCBwb3NpdGl1LiIsICJFbiBtdWx0aXBsaWNhciBsYSBzZWdvbmEgZXF1YWNpw7MgcGVyICQtMiQsIFRPVFMgZWxzIHNldXMgdGVybWVzIGVzIG11bHRpcGxpcXVlbiwgaW5jbG9lbnQtaGkgZWwgJDckIGRlIGxhIGRyZXRhLiJdLCAiZXJyIjogWyJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyIsICIiLCAiU0lHTkVfRklOQUwiLCAiRU5URVJfTVVMVElQTElDQV9ERU5PTUlOQURPUiJdLCAicmVzIjogWyJNdWx0aXBsaXF1ZW0gbGEgc2Vnb25hIHBlciAkLTIkOiAkXFxiZWdpbnthcnJheX17cn14KzJ5PTVcXFxcLTR4LTJ5PS0xNFxcXFxcXGhsaW5lIC0zeD0tOVxcZW5ke2FycmF5fSQiLCAiJHg9MyQ7IHN1YnN0aXR1aW50OiAkMysyeT01IFxcUmlnaHRhcnJvdyB5PTEkIl19"
  },
  {
   "id": "85h",
   "ex": 85,
   "ap": "h",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Resol pel mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}5x-y=23\\\\ -9x+5y=13\\end{array}\\right\\}$",
   "opcions": [
    "$x=8,\\ y=17$",
    "$x=17,\\ y=8$",
    "$x=-8,\\ y=-17$",
    "$x=8,\\ y=-17$"
   ],
   "pistes": [
    "Aïlla $y=5x-23$ de la primera equació (substitució).",
    "Substitueix aquesta expressió a la segona equació."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIGludGVyY2FudmlhdCAkeCQgaSAkeSQ6IGNvbXByb3ZhLWhvIHN1YnN0aXR1aW50IGEgbCdlcXVhY2nDsyBvcmlnaW5hbC4iLCAiUmV2aXNhIGVsIHNpZ25lIGVuIGHDr2xsYXIgJHgkOiAkMTZ4PTEyOCBcXFJpZ2h0YXJyb3cgeD04JCwgcG9zaXRpdS4iLCAiVW4gY29wICR4PTgkLCBzdWJzdGl0dWVpeCBhICR5PTV4LTIzJDogJHk9NVxcY2RvdDgtMjM9MTckLCBhbWIgc2lnbmUgcG9zaXRpdS4iXSwgImVyciI6IFsiIiwgIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIiwgIlNJR05FX0ZJTkFMIiwgIlNJR05FX0ZJTkFMIl0sICJyZXMiOiBbIkHDr2xsZW0gJHk9NXgtMjMkIGkgaG8gcG9zZW0gYSBsYSBzZWdvbmE6ICQtOXgrNSg1eC0yMyk9MTMgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAtOXgrMjV4LTExNT0xMyQiLCAiJDE2eD0xMjggXFxSaWdodGFycm93IHg9OCQiLCAiJHk9NVxcY2RvdDgtMjM9MTckIl19"
  },
  {
   "id": "86a",
   "ex": 86,
   "ap": "a",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol amb el mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}x-3y=4\\\\ 2x-5y=8\\end{array}\\right\\}$",
   "opcions": [
    "$x=0,\\ y=4$",
    "$x=40,\\ y=12$",
    "$x=-4,\\ y=0$",
    "$x=4,\\ y=0$"
   ],
   "pistes": [
    "Multiplica la primera equació per $-2$ perquè els coeficients de $x$ es cancel·lin (reducció).",
    "Un cop trobada $y$, substitueix a qualsevol equació original."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgaW50ZXJjYW52aWF0ICR4JCBpICR5JDogY29tcHJvdmEtaG8gc3Vic3RpdHVpbnQgYSBsJ2VxdWFjacOzIG9yaWdpbmFsLiIsICJFbiBtdWx0aXBsaWNhciBsYSBwcmltZXJhIGVxdWFjacOzIHBlciAkLTIkLCB0YW1iw6kgZXMgbXVsdGlwbGljYSBlbCAkNCQgZGUgbGEgZHJldGEuIiwgIlVuIGNvcCAkeT0wJCwgc3Vic3RpdHVlaXggYSAkeC0zeT00JDogJHgtMD00IFxcUmlnaHRhcnJvdyB4PTQkLCBwb3NpdGl1LiIsICIiXSwgImVyciI6IFsiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiLCAiRU5URVJfTVVMVElQTElDQV9ERU5PTUlOQURPUiIsICJTSUdORV9GSU5BTCIsICIiXSwgInJlcyI6IFsiTXVsdGlwbGlxdWVtIGxhIHByaW1lcmEgcGVyICQtMiQ6ICRcXGJlZ2lue2FycmF5fXtyfS0yeCs2eT0tOFxcXFwyeC01eT04XFxcXFxcaGxpbmUgeT0wXFxlbmR7YXJyYXl9JCIsICJBbWIgJHk9MCQ6ICR4LTNcXGNkb3QwPTQgXFxSaWdodGFycm93IHg9NCQiXX0="
  },
  {
   "id": "86b",
   "ex": 86,
   "ap": "b",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol amb el mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}3x+y=3\\\\ 6x-y=0\\end{array}\\right\\}$",
   "opcions": [
    "$x=2,\\ y=\\dfrac{1}{3}$",
    "$x=-\\dfrac{1}{3},\\ y=2$",
    "$x=\\dfrac{1}{3},\\ y=2$",
    "$x=\\dfrac{1}{3},\\ y=-2$"
   ],
   "pistes": [
    "Aïlla $y=3-3x$ de la primera equació (substitució).",
    "Substitueix aquesta expressió a la segona equació."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgaW50ZXJjYW52aWF0ICR4JCBpICR5JDogY29tcHJvdmEtaG8gc3Vic3RpdHVpbnQgYSBsJ2VxdWFjacOzIG9yaWdpbmFsLiIsICJSZXZpc2EgZWwgc2lnbmUgZW4gcmVzb2xkcmUgJDl4PTMkOiAkeD1cXGZyYWMxMyQsIHBvc2l0aXUuIiwgIiIsICJVbiBjb3AgJHg9XFxmcmFjMTMkLCBzdWJzdGl0dWVpeCBhICR5PTMtM3gkOiAkeT0zLTNcXGNkb3RcXGZyYWMxMz0yJCwgYW1iIHNpZ25lIHBvc2l0aXUuIl0sICJlcnIiOiBbIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIiwgIlNJR05FX0ZJTkFMIiwgIiIsICJTSUdORV9GSU5BTCJdLCAicmVzIjogWyJBw69sbGVtICR5PTMtM3gkIGkgaG8gcG9zZW0gYSBsYSBzZWdvbmE6ICQ2eC0oMy0zeCk9MCBcXDtcXExvbmdyaWdodGFycm93XFw7IDZ4LTMrM3g9MCQiLCAiJDl4PTMgXFxSaWdodGFycm93IHg9XFxkZnJhY3sxfXszfSQiLCAiJHk9My0zXFxjZG90XFxkZnJhYzEzPTIkIl19"
  },
  {
   "id": "86c",
   "ex": 86,
   "ap": "c",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol amb el mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}4x-5y=10\\\\ 2x+7y=-4\\end{array}\\right\\}$",
   "opcions": [
    "$x=\\dfrac{25}{19},\\ y=-\\dfrac{18}{19}$",
    "$x=-\\dfrac{18}{19},\\ y=\\dfrac{25}{19}$",
    "$x=\\dfrac{25}{19},\\ y=\\dfrac{18}{19}$",
    "$x=\\dfrac{25}{19},\\ y=-\\dfrac{126}{19}$"
   ],
   "pistes": [
    "Multiplica la primera equació per $7$ i la segona per $5$ per igualar el coeficient de $y$ (reducció).",
    "Un cop trobada $x$, substitueix a qualsevol equació original i aïlla $y$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIGludGVyY2FudmlhdCAkeCQgaSAkeSQ6IGNvbXByb3ZhLWhvIHN1YnN0aXR1aW50IGEgbCdlcXVhY2nDsyBvcmlnaW5hbC4iLCAiUmV2aXNhIGVsIHNpZ25lIGZpbmFsIGRlICR5JDogc3Vic3RpdHVpbnQgYSAkMngrN3k9LTQkIHN1cnQgdW4gdmFsb3IgbmVnYXRpdS4iLCAiVCdoYXMgcXVlZGF0IGEgbWlnIGHDr2xsYXIgbGEgJHkkOiBkZSAkN3k9LVxcZnJhY3sxMjZ9ezE5fSQgZW5jYXJhIGNhbCBkaXZpZGlyIGVudHJlICQ3JCwgaSBxdWVkYSAkeT0tXFxmcmFjezE4fXsxOX0kLiJdLCAiZXJyIjogWyIiLCAiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiLCAiU0lHTkVfRklOQUwiLCAiRkFDVE9SX09CTElEQVQiXSwgInJlcyI6IFsiTXVsdGlwbGlxdWVtIHBlciAkNyQgaSBwZXIgJDUkOiAkXFxiZWdpbnthcnJheX17cn0yOHgtMzV5PTcwXFxcXDEweCszNXk9LTIwXFxcXFxcaGxpbmUgMzh4PTUwXFxlbmR7YXJyYXl9JCIsICIkeD1cXGRmcmFjezUwfXszOH09XFxkZnJhY3syNX17MTl9JCIsICJTdWJzdGl0dWludCBhICQyeCs3eT0tNCQ6ICQ3eT0tNC1cXGRmcmFjezUwfXsxOX09XFxkZnJhY3stMTI2fXsxOX0gXFxSaWdodGFycm93IHk9LVxcZGZyYWN7MTh9ezE5fSQiXX0="
  },
  {
   "id": "86d",
   "ex": 86,
   "ap": "d",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol amb el mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}x-3y=13\\\\ 5x-2y=26\\end{array}\\right\\}$",
   "opcions": [
    "$x=-3,\\ y=4$",
    "$x=4,\\ y=-3$",
    "$x=4,\\ y=3$",
    "$x=-4,\\ y=-3$"
   ],
   "pistes": [
    "Multiplica la primera equació per $-5$ perquè els coeficients de $x$ es cancel·lin (reducció).",
    "Un cop trobada $y$, substitueix a qualsevol equació original."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgaW50ZXJjYW52aWF0ICR4JCBpICR5JDogY29tcHJvdmEtaG8gc3Vic3RpdHVpbnQgYSBsJ2VxdWFjacOzIG9yaWdpbmFsLiIsICIiLCAiUmV2aXNhIGVsIHNpZ25lIGRlICR5JDogJDEzeT0tMzkgXFxSaWdodGFycm93IHk9LTMkLCBuZWdhdGl1LiIsICJVbiBjb3AgJHk9LTMkLCBzdWJzdGl0dWVpeCBhICR4LTN5PTEzJDogJHgrOT0xMyBcXFJpZ2h0YXJyb3cgeD00JCwgcG9zaXRpdS4iXSwgImVyciI6IFsiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiLCAiIiwgIlNJR05FX0ZJTkFMIiwgIlNJR05FX0ZJTkFMIl0sICJyZXMiOiBbIk11bHRpcGxpcXVlbSBsYSBwcmltZXJhIHBlciAkLTUkOiAkXFxiZWdpbnthcnJheX17cn0tNXgrMTV5PS02NVxcXFw1eC0yeT0yNlxcXFxcXGhsaW5lIDEzeT0tMzlcXGVuZHthcnJheX0kIiwgIiR5PS0zJDsgc3Vic3RpdHVpbnQ6ICR4LTNcXGNkb3QoLTMpPTEzIFxcUmlnaHRhcnJvdyB4PTQkIl19"
  },
  {
   "id": "86e",
   "ex": 86,
   "ap": "e",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol amb el mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}8x+14y=-6\\\\ x+y=0\\end{array}\\right\\}$",
   "opcions": [
    "$x=-1,\\ y=-1$",
    "$x=1,\\ y=1$",
    "$x=1,\\ y=-1$",
    "$x=-1,\\ y=1$"
   ],
   "pistes": [
    "Aïlla $x=-y$ de la segona equació (substitució).",
    "Substitueix aquesta expressió a la primera equació."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJVbiBjb3AgJHk9LTEkLCBzdWJzdGl0dWVpeCBhICR4PS15JDogJHg9LSgtMSk9MSQsIHBvc2l0aXUuIiwgIlJldmlzYSBlbCBzaWduZSBkZSAkeSQ6IGRlICQ2eT0tNiQgc3VydCAkeT0tMSQsIG5lZ2F0aXUuIiwgIiIsICJIYXMgaW50ZXJjYW52aWF0ICR4JCBpICR5JDogY29tcHJvdmEtaG8gc3Vic3RpdHVpbnQgYSBsJ2VxdWFjacOzIG9yaWdpbmFsLiJdLCAiZXJyIjogWyJTSUdORV9GSU5BTCIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIiIsICJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyJdLCAicmVzIjogWyJBw69sbGVtICR4PS15JCBpIGhvIHBvc2VtIGEgbGEgcHJpbWVyYTogJDgoLXkpKzE0eT0tNiBcXDtcXExvbmdyaWdodGFycm93XFw7IDZ5PS02JCIsICIkeT0tMSQiLCAiJHg9LSgtMSk9MSQiXX0="
  },
  {
   "id": "86f",
   "ex": 86,
   "ap": "f",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol amb el mètode més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}3x-\\dfrac{4}{5}y=13\\\\[4pt] \\dfrac{8}{3}x-y=-4\\end{array}\\right\\}$",
   "opcions": [
    "$x=-\\dfrac{243}{13},\\ y=\\dfrac{700}{13}$",
    "$x=\\dfrac{243}{13},\\ y=\\dfrac{648}{13}$",
    "$x=\\dfrac{700}{13},\\ y=\\dfrac{243}{13}$",
    "$x=\\dfrac{243}{13},\\ y=\\dfrac{700}{13}$"
   ],
   "pistes": [
    "Multiplica cada equació pel denominador del seu terme fraccionari (m.c.m.$(5,1)=5$ i m.c.m.$(3,1)=3$) per treure denominadors.",
    "Un cop sense fraccions, multiplica per igualar un dels coeficients i aplica reducció."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJSZXZpc2EgZWwgc2lnbmUgZGUgJHgkOiAkNjV4PTEyMTUkIGRvbmEgdW4gdmFsb3IgcG9zaXRpdS4iLCAiVCdoYXMgZGVpeGF0IGVsICQrNCQ6IGRlIGxhIHNlZ29uYSBlcXVhY2nDsyBzdXJ0ICR5PVxcZGZyYWN7OH17M314KzQkLiIsICJIYXMgaW50ZXJjYW52aWF0ICR4JCBpICR5JDogY29tcHJvdmEtaG8gc3Vic3RpdHVpbnQgYSBsJ2VxdWFjacOzIG9yaWdpbmFsLiIsICIiXSwgImVyciI6IFsiU0lHTkVfRklOQUwiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyIsICIiXSwgInJlcyI6IFsiTXVsdGlwbGljYW50IHBlciB0cmV1cmUgZGVub21pbmFkb3JzOiAkNDV4LTEyeT0xOTUkIGkgJDQweC0xNXk9LTYwJCIsICJNdWx0aXBsaXF1ZW0gbGEgcHJpbWVyYSBwZXIgJDUkIGkgbGEgc2Vnb25hIHBlciAkNCQ6ICRcXGJlZ2lue2FycmF5fXtyfTIyNXgtNjB5PTk3NVxcXFwxNjB4LTYweT0tMjQwXFxcXFxcaGxpbmUgNjV4PTEyMTVcXGVuZHthcnJheX0kIiwgIiR4PVxcZGZyYWN7MTIxNX17NjV9PVxcZGZyYWN7MjQzfXsxM30kOyBzdWJzdGl0dWludDogJDEyeT00NVxcY2RvdFxcZGZyYWN7MjQzfXsxM30tMTk1PVxcZGZyYWN7ODQwMH17MTN9IFxcUmlnaHRhcnJvdyB5PVxcZGZyYWN7NzAwfXsxM30kIl19"
  },
  {
   "id": "88a",
   "ex": 88,
   "ap": "a",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol aquests sistemes.",
   "enunciat": "$\\left.\\begin{array}{r}2x+3y=5+x+2y\\\\ x-2y-3=3-4y\\end{array}\\right\\}$",
   "opcions": [
    "$x=4,\\ y=1$",
    "$x=5,\\ y=0$",
    "$x=1,\\ y=4$",
    "$x=4,\\ y=-1$"
   ],
   "pistes": [
    "Simplifica cada equació agrupant termes amb $x$/$y$ a l'esquerra i números a la dreta.",
    "Un cop simplificades, resta-les per eliminar la $x$ (reducció)."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiQ29tcGxlaXggbGEgcHJpbWVyYSBlcXVhY2nDsywgcGVyw7Igbm8gbGEgc2Vnb25hOiAkNS0wLTM9MiQsIGkgJDMtNFxcY2RvdDA9MyQuIiwgIkhhcyBpbnRlcmNhbnZpYXQgJHgkIGkgJHkkOiBjb21wcm92YS1obyBzdWJzdGl0dWludCBhIHVuYSBlcXVhY2nDsyBvcmlnaW5hbC4iLCAiU3Vic3RpdHVlaXggJHg9NCQgYSAkeCt5PTUkOiBzdXJ0ICR5PTEkLCBwb3NpdGl1LiJdLCAiZXJyIjogWyIiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyIsICJTSUdORV9GSU5BTCJdLCAicmVzIjogWyJTaW1wbGlmaWNhbnQ6ICR4K3k9NSQgaSAkeCsyeT02JCIsICJSZXN0YW50IGxhIHByaW1lcmEgZGUgbGEgc2Vnb25hOiAkeT0xJCIsICJTdWJzdGl0dWludDogJHgrMT01IFxcUmlnaHRhcnJvdyB4PTQkIl19"
  },
  {
   "id": "88b",
   "ex": 88,
   "ap": "b",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol aquests sistemes.",
   "enunciat": "$\\left.\\begin{array}{r}2y-x-1=4-y-2x\\\\ 2x-y=1+x\\end{array}\\right\\}$",
   "opcions": [
    "$x=\\dfrac{3}{2},\\ y=\\dfrac{1}{2}$",
    "$x=2,\\ y=-1$",
    "$x=2,\\ y=1$",
    "$x=1,\\ y=2$"
   ],
   "pistes": [
    "Simplifica cada equació: agrupa termes amb $x$/$y$ a l'esquerra.",
    "Un cop simplificades ($x+3y=5$ i $x-y=1$), resta-les per eliminar la $x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCAkLTEkIGRlIGxhIHByaW1lcmEgZXF1YWNpw7MgY2FudmlhIGRlIHNpZ25lIHF1YW4gcGFzc2EgYSBsYSBkcmV0YS4gUXVlZGEgJHgrM3k9NSQuIiwgIlN1YnN0aXR1ZWl4ICR4PTIkIGEgJHgteT0xJDogc3VydCAkeT0xJCwgcG9zaXRpdS4iLCAiIiwgIkhhcyBpbnRlcmNhbnZpYXQgJHgkIGkgJHkkOiBjb21wcm92YS1obyBzdWJzdGl0dWludCBhIHVuYSBlcXVhY2nDsyBvcmlnaW5hbC4iXSwgImVyciI6IFsiU0lHTkVfVEVSTUVfSU5ERVBFTkRFTlQiLCAiU0lHTkVfRklOQUwiLCAiIiwgIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIl0sICJyZXMiOiBbIlNpbXBsaWZpY2FudDogJHgrM3k9NSQgaSAkeC15PTEkIiwgIlJlc3RhbnQ6ICQoeCszeSktKHgteSk9NS0xIFxcUmlnaHRhcnJvdyA0eT00IFxcUmlnaHRhcnJvdyB5PTEkIiwgIlN1YnN0aXR1aW50OiAkeC0xPTEgXFxSaWdodGFycm93IHg9MiQiXX0="
  },
  {
   "id": "88c",
   "ex": 88,
   "ap": "c",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol aquests sistemes.",
   "enunciat": "$\\left.\\begin{array}{r}3y-2=x-2(x+y)\\\\ (x+4)+2\\cdot(y-2)=18-x-y\\end{array}\\right\\}$",
   "opcions": [
    "$x=12,\\ y=2$",
    "$x=-2,\\ y=12$",
    "$x=-12,\\ y=-2$",
    "$x=12,\\ y=-2$"
   ],
   "pistes": [
    "Simplifica cada equació distribuint els parèntesis.",
    "Un cop simplificades ($x+5y=2$ i $2x+3y=18$), aplica reducció."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJSZXZpc2EgZWwgc2lnbmUgZGUgJHkkOiAkLTd5PTE0IFxcUmlnaHRhcnJvdyB5PS0yJCwgbmVnYXRpdS4iLCAiSGFzIGludGVyY2FudmlhdCAkeCQgaSAkeSQ6IGNvbXByb3ZhLWhvIHN1YnN0aXR1aW50IGEgdW5hIGVxdWFjacOzIG9yaWdpbmFsLiIsICJVbiBjb3AgJHk9LTIkLCBzdWJzdGl0dWVpeCBhICR4KzV5PTIkOiAkeC0xMD0yIFxcUmlnaHRhcnJvdyB4PTEyJCwgcG9zaXRpdS4iLCAiIl0sICJlcnIiOiBbIlNJR05FX0ZJTkFMIiwgIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIiwgIlNJR05FX0ZJTkFMIiwgIiJdLCAicmVzIjogWyJTaW1wbGlmaWNhbnQ6ICR4KzV5PTIkIGkgJDJ4KzN5PTE4JCIsICJNdWx0aXBsaXF1ZW0gbGEgcHJpbWVyYSBwZXIgJC0yJDogJFxcYmVnaW57YXJyYXl9e3J9LTJ4LTEweT0tNFxcXFwyeCszeT0xOFxcXFxcXGhsaW5lIC03eT0xNFxcZW5ke2FycmF5fSQiLCAiJHk9LTIkOyBzdWJzdGl0dWludDogJHgtMTA9MiBcXFJpZ2h0YXJyb3cgeD0xMiQiXX0="
  },
  {
   "id": "88d",
   "ex": 88,
   "ap": "d",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol aquests sistemes.",
   "enunciat": "$\\left.\\begin{array}{r}3x-2(y-1)=y-x+1\\\\ 2x-y=x+y-9\\end{array}\\right\\}$",
   "opcions": [
    "$x=5,\\ y=7$",
    "$x=7,\\ y=5$",
    "$x=5,\\ y=-7$",
    "$x=\\dfrac{33}{5},\\ y=\\dfrac{39}{5}$"
   ],
   "pistes": [
    "Simplifica cada equació distribuint el parèntesi i agrupant termes.",
    "Un cop simplificades ($4x-3y=-1$ i $x-2y=-9$), aplica reducció."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIGludGVyY2FudmlhdCAkeCQgaSAkeSQ6IGNvbXByb3ZhLWhvIHN1YnN0aXR1aW50IGEgdW5hIGVxdWFjacOzIG9yaWdpbmFsLiIsICJTdWJzdGl0dWVpeCAkeD01JCBhICR4LTJ5PS05JDogc3VydCAkeT03JCwgcG9zaXRpdS4iLCAiUmV2aXNhIGVsIHNpZ25lIGRlbCBwYXLDqG50ZXNpOiAkLTIoeS0xKT0tMnkrMiQuIl0sICJlcnIiOiBbIiIsICJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyIsICJTSUdORV9GSU5BTCIsICJNRU5ZU19QQVJFTlRFU0kiXSwgInJlcyI6IFsiU2ltcGxpZmljYW50OiAkNHgtM3k9LTEkIGkgJHgtMnk9LTkkIiwgIk11bHRpcGxpcXVlbSBsYSBzZWdvbmEgcGVyICQtNCQ6ICRcXGJlZ2lue2FycmF5fXtyfTR4LTN5PS0xXFxcXC00eCs4eT0zNlxcXFxcXGhsaW5lIDV5PTM1XFxlbmR7YXJyYXl9JCIsICIkeT03JDsgc3Vic3RpdHVpbnQgYSAkeC0yeT0tOSQ6ICR4LTE0PS05IFxcUmlnaHRhcnJvdyB4PTUkIl19"
  },
  {
   "id": "88e",
   "ex": 88,
   "ap": "e",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol aquests sistemes.",
   "enunciat": "$\\left.\\begin{array}{r}\\dfrac{x}{2}-\\dfrac{y}{5}=\\dfrac{11}{5}\\\\[4pt] \\dfrac{4x-5y}{2}=2\\end{array}\\right\\}$",
   "opcions": [
    "$x=4,\\ y=6$",
    "$x=6,\\ y=-4$",
    "$x=6,\\ y=4$",
    "$x=-6,\\ y=4$"
   ],
   "pistes": [
    "Multiplica cada equació pel seu denominador per treure fraccions.",
    "Un cop en forma $ax+by=c$, iguala un dels coeficients i aplica reducció."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgaW50ZXJjYW52aWF0ICR4JCBpICR5JDogY29tcHJvdmEtaG8gc3Vic3RpdHVpbnQgYSB1bmEgZXF1YWNpw7Mgb3JpZ2luYWwuIiwgIlVuIGNvcCAkeD02JCwgc3Vic3RpdHVlaXggYSAkNXgtMnk9MjIkOiAkMzAtMnk9MjIgXFxSaWdodGFycm93IHk9NCQsIHBvc2l0aXUuIiwgIiIsICJSZXZpc2EgZWwgc2lnbmUgZGUgJHgkOiAkMTd4PTEwMiBcXFJpZ2h0YXJyb3cgeD02JCwgcG9zaXRpdS4iXSwgImVyciI6IFsiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiLCAiU0lHTkVfRklOQUwiLCAiIiwgIlNJR05FX0ZJTkFMIl0sICJyZXMiOiBbIlRyYWllbnQgZGVub21pbmFkb3JzOiAkNXgtMnk9MjIkIGkgJDR4LTV5PTQkIiwgIk11bHRpcGxpcXVlbSBsYSBwcmltZXJhIHBlciAkNSQgaSBsYSBzZWdvbmEgcGVyICQtMiQ6ICRcXGJlZ2lue2FycmF5fXtyfTI1eC0xMHk9MTEwXFxcXC04eCsxMHk9LThcXFxcXFxobGluZSAxN3g9MTAyXFxlbmR7YXJyYXl9JCIsICIkeD02JDsgc3Vic3RpdHVpbnQ6ICQzMC0yeT0yMiBcXFJpZ2h0YXJyb3cgeT00JCJdfQ=="
  },
  {
   "id": "88f",
   "ex": 88,
   "ap": "f",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol aquests sistemes.",
   "enunciat": "$\\left.\\begin{array}{r}\\dfrac{x+4y}{3}+\\dfrac{x-y}{5}=\\dfrac{2}{3}\\\\[4pt] -x+5y=13\\end{array}\\right\\}$",
   "opcions": [
    "$x=2,\\ y=-3$",
    "$x=-3,\\ y=-2$",
    "$x=-3,\\ y=2$",
    "$x=3,\\ y=2$"
   ],
   "pistes": [
    "Multiplica la primera equació pel m.c.m. dels seus denominadors ($15$) per eliminar-los.",
    "Un cop simplificada, iguala el coeficient de $x$ amb la segona equació i aplica reducció."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgaW50ZXJjYW52aWF0ICR4JCBpICR5JDogY29tcHJvdmEtaG8gc3Vic3RpdHVpbnQgYSB1bmEgZXF1YWNpw7Mgb3JpZ2luYWwuIiwgIlJldmlzYSBlbCBzaWduZSBkZSAkeSQ6ICQ1N3k9MTE0IFxcUmlnaHRhcnJvdyB5PTIkLCBwb3NpdGl1LiIsICIiLCAiUmV2aXNhIGVsIHNpZ25lIGRlICR4JDogc3Vic3RpdHVpbnQgYSAkLXgrNXk9MTMkIGFtYiAkeT0yJCBzdXJ0ICR4PS0zJCwgbmVnYXRpdS4iXSwgImVyciI6IFsiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiLCAiU0lHTkVfRklOQUwiLCAiIiwgIlNJR05FX0ZJTkFMIl0sICJyZXMiOiBbIk11bHRpcGxpY2FudCBsYSBwcmltZXJhIHBlciAkMTUkOiAkOHgrMTd5PTEwJCIsICJNdWx0aXBsaXF1ZW0gbGEgc2Vnb25hIHBlciAkOCQ6ICRcXGJlZ2lue2FycmF5fXtyfTh4KzE3eT0xMFxcXFwtOHgrNDB5PTEwNFxcXFxcXGhsaW5lIDU3eT0xMTRcXGVuZHthcnJheX0kIiwgIiR5PTIkOyBzdWJzdGl0dWludCBhICQteCs1eT0xMyQ6ICQteCsxMD0xMyBcXFJpZ2h0YXJyb3cgeD0tMyQiXX0="
  },
  {
   "id": "89a",
   "ex": 89,
   "ap": "a",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol amb el mètode que consideris més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}-2(x-2)=y-4\\\\ 3y-2x=0\\end{array}\\right\\}$",
   "opcions": [
    "$x=-3,\\ y=2$",
    "$x=3,\\ y=2$",
    "$x=3,\\ y=-2$",
    "$x=2,\\ y=3$"
   ],
   "pistes": [
    "Distribueix el parèntesi de la primera equació.",
    "Un cop en forma $2x+y=8$ i $-2x+3y=0$, suma-les (reducció)."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJVbiBjb3AgJHk9MiQsIHN1YnN0aXR1ZWl4IGEgJDJ4K3k9OCQ6ICQyeCsyPTggXFxSaWdodGFycm93IHg9MyQsIHBvc2l0aXUuIiwgIiIsICJSZXZpc2EgZWwgc2lnbmUgZGUgJHkkOiAkNHk9OCBcXFJpZ2h0YXJyb3cgeT0yJCwgcG9zaXRpdS4iLCAiSGFzIGludGVyY2FudmlhdCAkeCQgaSAkeSQ6IGNvbXByb3ZhLWhvIHN1YnN0aXR1aW50IGEgdW5hIGVxdWFjacOzIG9yaWdpbmFsLiJdLCAiZXJyIjogWyJTSUdORV9GSU5BTCIsICIiLCAiU0lHTkVfRklOQUwiLCAiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiXSwgInJlcyI6IFsiU2ltcGxpZmljYW50IGxhIHByaW1lcmE6ICQtMih4LTIpPXktNCBcXDtcXExvbmdyaWdodGFycm93XFw7IDJ4K3k9OCQiLCAiU3VtYW50IGFtYiAkLTJ4KzN5PTAkOiAkXFxiZWdpbnthcnJheX17cn0yeCt5PThcXFxcLTJ4KzN5PTBcXFxcXFxobGluZSA0eT04XFxlbmR7YXJyYXl9JCIsICIkeT0yJDsgc3Vic3RpdHVpbnQ6ICQyeCsyPTggXFxSaWdodGFycm93IHg9MyQiXX0="
  },
  {
   "id": "89b",
   "ex": 89,
   "ap": "b",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol amb el mètode que consideris més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}-5(y-2)=x-2\\\\ x-3y=-4\\end{array}\\right\\}$",
   "opcions": [
    "$x=-\\dfrac{11}{2},\\ y=-\\dfrac{1}{2}$",
    "$x=2,\\ y=2$",
    "$x=-2,\\ y=2$",
    "$x=2,\\ y=-2$"
   ],
   "pistes": [
    "Distribueix el parèntesi de la primera equació.",
    "Un cop en forma $x+5y=12$ i $x-3y=-4$, resta-les (reducció)."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJSZXZpc2EgZWwgc2lnbmUgZGVsIHBhcsOobnRlc2k6ICQtNSh5LTIpPS01eSsxMCQuIiwgIiIsICJSZXZpc2EgZWwgc2lnbmUgZGUgJHgkOiAkeC0zXFxjZG90Mj0tNCBcXFJpZ2h0YXJyb3cgeD0yJCwgcG9zaXRpdS4iLCAiUmV2aXNhIGVsIHNpZ25lIGRlICR5JDogJDh5PTE2IFxcUmlnaHRhcnJvdyB5PTIkLCBwb3NpdGl1LiJdLCAiZXJyIjogWyJNRU5ZU19QQVJFTlRFU0kiLCAiIiwgIlNJR05FX0ZJTkFMIiwgIlNJR05FX0ZJTkFMIl0sICJyZXMiOiBbIlNpbXBsaWZpY2FudCBsYSBwcmltZXJhOiAkLTUoeS0yKT14LTIgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4KzV5PTEyJCIsICJSZXN0YW50IGFtYiAkeC0zeT0tNCQ6ICRcXGJlZ2lue2FycmF5fXtyfXgrNXk9MTJcXFxceC0zeT0tNFxcXFxcXGhsaW5lIDh5PTE2XFxlbmR7YXJyYXl9JCIsICIkeT0yJDsgc3Vic3RpdHVpbnQ6ICR4LTNcXGNkb3QyPS00IFxcUmlnaHRhcnJvdyB4PTIkIl19"
  },
  {
   "id": "89c",
   "ex": 89,
   "ap": "c",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol amb el mètode que consideris més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}3(x+y)-x+2y=15\\\\ 2x-(y+8)=-11\\end{array}\\right\\}$",
   "opcions": [
    "$x=-3,\\ y=3$",
    "$x=3,\\ y=0$",
    "$x=0,\\ y=3$",
    "$x=0,\\ y=-3$"
   ],
   "pistes": [
    "Simplifica cada equació distribuint parèntesis.",
    "Un cop en forma $2x+5y=15$ i $2x-y=-3$, resta-les (reducció, ja que el coeficient de $x$ coincideix)."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJVbiBjb3AgJHk9MyQsIHN1YnN0aXR1ZWl4IGEgJDJ4LXk9LTMkOiAkMngtMz0tMyBcXFJpZ2h0YXJyb3cgeD0wJC4iLCAiSGFzIGludGVyY2FudmlhdCAkeCQgaSAkeSQ6IGNvbXByb3ZhLWhvIHN1YnN0aXR1aW50IGEgdW5hIGVxdWFjacOzIG9yaWdpbmFsLiIsICIiLCAiUmV2aXNhIGVsIHNpZ25lIGRlICR5JDogJDZ5PTE4IFxcUmlnaHRhcnJvdyB5PTMkLCBwb3NpdGl1LiJdLCAiZXJyIjogWyJTSUdORV9GSU5BTCIsICJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyIsICIiLCAiU0lHTkVfRklOQUwiXSwgInJlcyI6IFsiU2ltcGxpZmljYW50OiAkMngrNXk9MTUkIGkgJDJ4LXk9LTMkIiwgIlJlc3RhbnQ6ICRcXGJlZ2lue2FycmF5fXtyfTJ4KzV5PTE1XFxcXDJ4LXk9LTNcXFxcXFxobGluZSA2eT0xOFxcZW5ke2FycmF5fSQiLCAiJHk9MyQ7IHN1YnN0aXR1aW50OiAkMngtMz0tMyBcXFJpZ2h0YXJyb3cgeD0wJCJdfQ=="
  },
  {
   "id": "89d",
   "ex": 89,
   "ap": "d",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Resol amb el mètode que consideris més adequat.",
   "enunciat": "$\\left.\\begin{array}{r}3(x+2)-7(x+y)=5\\\\ 5(x+1)-y=14\\end{array}\\right\\}$",
   "opcions": [
    "$x=-\\dfrac{64}{39},\\ y=\\dfrac{31}{39}$",
    "$x=\\dfrac{64}{39},\\ y=\\dfrac{31}{39}$",
    "$x=\\dfrac{64}{39},\\ y=-\\dfrac{31}{39}$",
    "$x=-\\dfrac{31}{39},\\ y=\\dfrac{64}{39}$"
   ],
   "pistes": [
    "Distribueix els parèntesis de les dues equacions per deixar-les en forma $ax+by=c$.",
    "Un cop simplificades ($-4x-7y=-1$ i $5x-y=9$), aïlla $y$ de la segona i substitueix a la primera."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJSZXZpc2EgZWwgc2lnbmUgZGUgJHgkOiAkLTM5eD0tNjQgXFxSaWdodGFycm93IHg9XFxmcmFjezY0fXszOX0kLCBwb3NpdGl1LiIsICJVbiBjb3AgJHg9XFxmcmFjezY0fXszOX0kLCBzdWJzdGl0dWVpeCBhICR5PTV4LTkkOiBlbCByZXN1bHRhdCBzdXJ0IG5lZ2F0aXUgcGVycXXDqCAkNXg8OSQuIiwgIiIsICJIYXMgaW50ZXJjYW52aWF0ICR4JCBpICR5JDogY29tcHJvdmEtaG8gc3Vic3RpdHVpbnQgYSB1bmEgZXF1YWNpw7Mgb3JpZ2luYWwuIl0sICJlcnIiOiBbIlNJR05FX0ZJTkFMIiwgIlNJR05FX0ZJTkFMIiwgIiIsICJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyJdLCAicmVzIjogWyJTaW1wbGlmaWNhbnQ6ICQtNHgtN3k9LTEkIGkgJDV4LXk9OSQiLCAiQcOvbGxlbSAkeT01eC05JCBkZSBsYSBzZWdvbmEgaSBobyBwb3NlbSBhIGxhIHByaW1lcmE6ICQtNHgtNyg1eC05KT0tMSBcXDtcXExvbmdyaWdodGFycm93XFw7IC00eC0zNXgrNjM9LTEkIiwgIiQtMzl4PS02NCBcXFJpZ2h0YXJyb3cgeD1cXGRmcmFjezY0fXszOX0kOyAkeT01XFxjZG90XFxkZnJhY3s2NH17Mzl9LTk9XFxkZnJhY3szMjAtMzUxfXszOX09LVxcZGZyYWN7MzF9ezM5fSQiXX0="
  },
  {
   "id": "87",
   "ex": 87,
   "ap": "",
   "bloc": "sistemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Resol:",
   "enunciat": "$\\left.\\begin{array}{r}2(x-2)-3(y+1)+6=17\\\\[4pt] 4(x-y)-\\dfrac{x}{3}+\\dfrac{y}{2}=25\\end{array}\\right\\}$",
   "opcions": [
    "$x=3,\\ y=4$",
    "$x=-3,\\ y=4$",
    "$x=-4,\\ y=3$",
    "$x=3,\\ y=-4$"
   ],
   "pistes": [
    "Simplifica cada equació per separat (distribueix parèntesis, treu denominadors) fins deixar-les en la forma $ax+by=c$.",
    "Un cop simplificades, resol el sistema per reducció."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJVbiBjb3AgJHg9MyQsIHN1YnN0aXR1ZWl4IGEgJDJ4LTN5PTE4JDogJDYtM3k9MTggXFxSaWdodGFycm93IHk9LTQkLCBhbWIgc2lnbmUgbmVnYXRpdS4iLCAiUmV2aXNhIGVsIHNpZ25lIGVuIHJlc29sZHJlICQ4eD0yNCQ6ICR4PTMkLCBwb3NpdGl1LiIsICJIYXMgaW50ZXJjYW52aWF0ICR4JCBpICR5JDogY29tcHJvdmEtaG8gc3Vic3RpdHVpbnQgYSB1bmEgZGUgbGVzIGVxdWFjaW9ucyBvcmlnaW5hbHMuIiwgIiJdLCAiZXJyIjogWyJTSUdORV9GSU5BTCIsICJTSUdORV9GSU5BTCIsICJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyIsICIiXSwgInJlcyI6IFsiU2ltcGxpZmljYW50IGxhIHByaW1lcmE6ICQyKHgtMiktMyh5KzEpKzY9MTcgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAyeC0zeT0xOCQiLCAiU2ltcGxpZmljYW50IGxhIHNlZ29uYSAobXVsdGlwbGljYW50IHBlciAkNiQpOiAkMjJ4LTIxeT0xNTAkIiwgIk11bHRpcGxpcXVlbSBsYSBwcmltZXJhIHBlciAkLTckOiAkXFxiZWdpbnthcnJheX17cn0tMTR4KzIxeT0tMTI2XFxcXDIyeC0yMXk9MTUwXFxcXFxcaGxpbmUgOHg9MjRcXGVuZHthcnJheX0kIiwgIiR4PTMkOyBzdWJzdGl0dWludDogJDYtM3k9MTggXFxSaWdodGFycm93IHk9LTQkIl19"
  },
  {
   "id": "90",
   "ex": 90,
   "ap": "",
   "bloc": "problemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "Troba dos nombres consecutius, sabent que la diferència dels seus quadrats és 567.",
   "opcions": [
    "$282$ i $283$",
    "$283$ i $284$",
    "$283$ i $285$",
    "$567$ i $568$"
   ],
   "pistes": [
    "Anomena $x$ el primer nombre; el consecutiu és $x+1$.",
    "Planteja l'equació $(x+1)^2-x^2=567$ i observa que el terme $x^2$ es cancel·la en desenvolupar-la."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJDb21wcm92YS1obzogJDI4M14yLTI4Ml4yPTgwXFwsMDg5LTc5XFwsNTI0PTU2NSQsIGkgaGEgZGUgZG9uYXIgJDU2NyQuIFRvcm5hIGEgcmVzb2xkcmUgJCh4KzEpXjIteF4yPTU2NyQuIiwgIiIsICLCq0NvbnNlY3V0aXVzwrsgdm9sIGRpciBxdWUgZGlmZXJlaXhlbiBlbiAkMSQsIG5vIGVuICQyJDogc2kgdW4gw6lzICR4JCwgbCdhbHRyZSDDqXMgJHgrMSQuIiwgIkVsICQ1NjckIMOpcyBsYSBkaWZlcsOobmNpYSBkZSBxdWFkcmF0cyBxdWUgZG9uYSBsJ2VudW5jaWF0LCBubyB1biBkZWxzIGRvcyBub21icmVzIHF1ZSBidXNxdWVzLiJdLCAiZXJyIjogWyJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIiIsICJERVNQTEFDQU1FTlRfSU5ERVgiLCAiUFJPR1JFU1NJT19JTlZFTlRBREEiXSwgInJlcyI6IFsiJCh4KzEpXjIteF4yPTU2NyBcXDtcXExvbmdyaWdodGFycm93XFw7IHheMisyeCsxLXheMj01NjckIiwgIiQyeCsxPTU2NyBcXDtcXExvbmdyaWdodGFycm93XFw7IDJ4PTU2NiBcXDtcXExvbmdyaWdodGFycm93XFw7IHg9MjgzJCIsICJFbHMgZG9zIG5vbWJyZXMgY29uc2VjdXRpdXMgc8OzbiAkMjgzJCBpICQyODQkLiJdfQ=="
  },
  {
   "id": "91",
   "ex": 91,
   "ap": "",
   "bloc": "problemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "El preu d'un anell i el seu estoig és de $10\\,200$ €, i l'anell val $10\\,000$ € més que l'estoig. Quin és el preu de cada article?",
   "opcions": [
    "L'anell val $10\\,100$ € i l'estoig, $10\\,000$ €",
    "L'anell val $10\\,100$ € i l'estoig, $100$ €",
    "L'anell val $5\\,100$ € i l'estoig, $5\\,100$ €",
    "L'anell val $10\\,000$ € i l'estoig, $200$ €"
   ],
   "pistes": [
    "Anomena $x$ el preu de l'estoig. L'anell val $10\\,000$ € més: $x+10\\,000$.",
    "Entre tots dos valen $10\\,200$ €: planteja l'equació $(x+10\\,000)+x=10\\,200$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJMYSBzdW1hIGRlbHMgZG9zIHByZXVzIGhhIGRlIGRvbmFyIGV4YWN0YW1lbnQgJDEwXFwsMjAwJCDigqw6IGNvbXByb3ZhLWhvIGFtYiBhcXVlc3RzIGRvcyB2YWxvcnMuIiwgIiIsICJMJ2VudW5jaWF0IGRpdSBxdWUgbCdhbmVsbCB2YWwgTcOJUyBxdWUgbCdlc3RvaWcgKHBlciAkMTBcXCwwMDAkIOKCrCksIG5vIHF1ZSB2YWxndWluIGVsIG1hdGVpeC4iLCAiQ29tcHJvdmEtaG8gYW1iIGxlcyBkdWVzIGNvbmRpY2lvbnM6ICQxMFxcLDAwMCsyMDA9MTBcXCwyMDAkIChoaSBxdWFkcmEpLCBwZXLDsiAkMTBcXCwwMDAtMjAwPTlcXCw4MDBcXG5lMTBcXCwwMDAkIChsYSBkaWZlcsOobmNpYSBubyDDqXMgbGEgcXVlIGRlbWFuYSBsJ2VudW5jaWF0KS4iXSwgImVyciI6IFsiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiLCAiVkVSRURJQ1RFX0lOVkVSVElUIiwgIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iXSwgInJlcyI6IFsiJCh4KzEwXFwsMDAwKSt4PTEwXFwsMjAwIFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgMngrMTBcXCwwMDA9MTBcXCwyMDAkIiwgIiQyeD0yMDAgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4PTEwMCQiLCAiTCdlc3RvaWcgdmFsICQxMDAkIOKCrCBpIGwnYW5lbGwsICQxMDArMTBcXCwwMDA9MTBcXCwxMDAkIOKCrC4iXX0="
  },
  {
   "id": "92",
   "ex": 92,
   "ap": "",
   "bloc": "problemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "Una bodega va exportar al gener la meitat dels seus barrils i, al cap de dos mesos, un terç dels que li quedaven. Quants barrils tenia al començament si ara hi ha $40\\,000$ barrils?",
   "opcions": [
    "$60\\,000$ barrils",
    "$120\\,000$ barrils",
    "$240\\,000$ barrils",
    "$40\\,000$ barrils"
   ],
   "pistes": [
    "Anomena $B$ el nombre inicial de barrils. Després del gener en queden $\\frac{B}{2}$.",
    "Al cap de dos mesos n'exporta un terç DELS QUE LI QUEDAVEN: li'n queden els altres dos terços d'aquesta meitat."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJBcXVlc3Qgc2VyaWEgZWwgcmVzdWx0YXQgZGUgY29uc2lkZXJhciBub23DqXMgVU5BIGRlIGxlcyBkdWVzIGV4cG9ydGFjaW9uczsgbCdlbnVuY2lhdCBlbiBkZXNjcml1IGR1ZXMgc2VndWlkZXMuIiwgIiIsICJIYXMgY29tcHRhdCBxdWUgZW4gcXVlZGEgdW4gdGVyw6cgZGUgbGEgbWVpdGF0LiBTaSBuJ2V4cG9ydGEgdW4gdGVyw6csIGVuIHF1ZWRlbiBkb3MgdGVyw6dvcy4iLCAiJDQwXFwsMDAwJCDDqXMgZWwgbm9tYnJlIGRlIGJhcnJpbHMgQVJBLCBkZXNwcsOpcyBkZSBsZXMgZHVlcyBleHBvcnRhY2lvbnMsIG5vIGVsIG5vbWJyZSBpbmljaWFsIHF1ZSBlcyBkZW1hbmEuIl0sICJlcnIiOiBbIkVYUE9ORU5UX1NFTlNFX0RFU1BMQUNBUiIsICIiLCAiT1JEUkVfTVVMVElQTElDQUNJT19ESVZJU0lPIiwgIlBST0dSRVNTSU9fSU5WRU5UQURBIl0sICJyZXMiOiBbIkxpIHF1ZWRlbiAkXFxkZnJhY3tCfXsyfVxcY2RvdFxcZGZyYWN7Mn17M309XFxkZnJhY3tCfXszfSQiLCAiQ29tIHF1ZSBhcmEgaGkgaGEgJDQwXFwsMDAwJDogJFxcZGZyYWN7Qn17M309NDBcXCwwMDAkIiwgIiRCPTEyMFxcLDAwMCQgYmFycmlscyJdfQ=="
  },
  {
   "id": "93",
   "ex": 93,
   "ap": "",
   "bloc": "problemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "En Miquel té 4 anys més que el seu cosí Ignasi i, al cap de 3 anys, entre els dos sumaran 20 anys. Quants anys té cadascú?",
   "opcions": [
    "En Miquel té $10$ anys i l'Ignasi, $6$ anys",
    "En Miquel té $12$ anys i l'Ignasi, $8$ anys",
    "En Miquel té $8$ anys i l'Ignasi, $4$ anys",
    "En Miquel té $9$ anys i l'Ignasi, $5$ anys"
   ],
   "pistes": [
    "Anomena $x$ l'edat de l'Ignasi. En Miquel té $4$ anys més: $x+4$.",
    "D'aquí a $3$ anys, l'Ignasi tindrà $x+3$ anys i en Miquel, $x+7$. Entre tots dos han de sumar $20$: $(x+3)+(x+7)=20$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJDb21wcm92YS1obzogZCdhcXXDrSBhIDMgYW55cyBzdW1hcmllbiAkMTMrOT0yMiQsIG5vICQyMCQ7IHJldmlzYSBsJ2VxdWFjacOzIHF1ZSBleHByZXNzYSDCq2QnYXF1w60gYSAzIGFueXPCuy4iLCAiQ29tcHJvdmEgbGEgcHJpbWVyYSBjb25kaWNpw7M6ICQxMi04PTQkIChoaSBxdWFkcmEpLCBwZXLDsiByZXZpc2EgbGEgc2Vnb25hOiBkJ2FxdcOtIGEgMyBhbnlzIHN1bWFyaWVuICQxNSsxMT0yNiQsIG5vICQyMCQuIiwgIkNvbXByb3ZhLWhvOiBkJ2FxdcOtIGEgMyBhbnlzIHN1bWFyaWVuICQxMSs3PTE4JCwgbm8gJDIwJC4iLCAiIl0sICJlcnIiOiBbIkRFU1BMQUNBTUVOVF9JTkRFWCIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIlNJR05FX0ZJTkFMIiwgIiJdLCAicmVzIjogWyIkKHgrMykrKHgrNyk9MjAgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAyeCsxMD0yMCQiLCAiJDJ4PTEwIFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgeD01JCIsICJMJ0lnbmFzaSB0w6kgJDUkIGFueXMgaSBlbiBNaXF1ZWwsICQ1KzQ9OSQgYW55cy4iXX0="
  },
  {
   "id": "94",
   "ex": 94,
   "ap": "",
   "bloc": "problemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "Quina edat tinc ara si al cap de 12 anys tindré el triple de l'edat que tenia fa 6 anys?",
   "opcions": [
    "$9$ anys",
    "$15$ anys",
    "$21$ anys",
    "$30$ anys"
   ],
   "pistes": [
    "Anomena $e$ l'edat actual. \"Fa 6 anys\" és $e-6$; \"al cap de 12 anys\" és $e+12$.",
    "Planteja l'equació: $e+12=3(e-6)$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJDb21wcm92YS1obzogZCdhcXXDrSBhIDEyIGFueXMgdGluZHJpYSAkMjEkLCBpIGZhIDYgYW55cyB0ZW5pYSAkMyQ7IGVsIHRyaXBsZSBkZSAkMyQgw6lzICQ5JCwgbm8gJDIxJC4iLCAiIiwgIkNvbXByb3ZhLWhvOiBkJ2FxdcOtIGEgMTIgYW55cyBlbiB0aW5kcmllcyAkMzMkLCBpIGZhIDYgYW55cyBlbiB0ZW5pZXMgJDE1JC4gJDMzJCBubyDDqXMgZWwgdHJpcGxlIGRlICQxNSQuIiwgIkNvbXByb3ZhLWhvOiBkJ2FxdcOtIGEgMTIgYW55cyB0aW5kcmlhICQ0MiQsIGkgZmEgNiBhbnlzIHRlbmlhICQyNCQ7IGVsIHRyaXBsZSBkZSAkMjQkIG5vIMOpcyAkNDIkLiJdLCAiZXJyIjogWyJERVNQTEFDQU1FTlRfSU5ERVgiLCAiIiwgIkVYUE9ORU5UX01VTFRJUExJQ0FUIiwgIk9SRFJFX1JFU1RBIl0sICJyZXMiOiBbIiRlKzEyPTMoZS02KSBcXDtcXExvbmdyaWdodGFycm93XFw7IGUrMTI9M2UtMTgkIiwgIiRlLTNlPS0xOC0xMiBcXDtcXExvbmdyaWdodGFycm93XFw7IC0yZT0tMzAkIiwgIiRlPTE1JCBhbnlzIl19"
  },
  {
   "id": "95",
   "ex": 95,
   "ap": "",
   "bloc": "problemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "En un triangle rectangle de 24 m de perímetre, la longitud d'un catet és igual als tres quarts de la longitud de l'altre. Troba'n les dimensions.",
   "opcions": [
    "Catets de $8$ m i $6$ m, i hipotenusa de $10$ m",
    "Catets de $10$ m i $7{,}5$ m, i hipotenusa de $6{,}5$ m",
    "Catets de $9$ m i $12$ m, i hipotenusa de $3$ m",
    "Catets de $8$ m i $6$ m, i hipotenusa de $16$ m"
   ],
   "pistes": [
    "Anomena $a$ el catet més llarg; l'altre val $\\frac{3}{4}a$. La hipotenusa és $\\sqrt{a^2+\\left(\\frac34a\\right)^2}$.",
    "Com que el perímetre és $24$, planteja $a+\\frac34a+\\sqrt{a^2+\\frac{9}{16}a^2}=24$ i simplifica l'arrel abans de resoldre."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiTGEgc3VtYSBkb25hICQyNCQgbSwgcGVyw7IgZWxzIGNvc3RhdHMgbm8gY29tcGxlaXhlbiBQaXTDoGdvcmVzOiAkMTBeMis3eyx9NV4yXFxuZTZ7LH01XjIkLiIsICJMYSBoaXBvdGVudXNhIGhhIGRlIHNlciBlbCBjb3N0YXQgTcOJUyBMTEFSRyBkZWwgdHJpYW5nbGUgcmVjdGFuZ2xlLCBtYWkgZWwgbcOpcyBjdXJ0OiByZXZpc2EgcXVpbiBkZWxzIHRyZXMgdmFsb3JzIHN1cnQgZGUgbCdhcnJlbCBxdWFkcmFkYS4iLCAiQ29tcHJvdmEgcGVyIFBpdMOgZ29yZXM6ICQ4XjIrNl4yPTY0KzM2PTEwMD0xMF4yJCwgbm8gJDE2XjIkOyByZXZpc2EgZWwgY8OgbGN1bCBkZSBsJ2FycmVsIHF1YWRyYWRhIGZpbmFsLiJdLCAiZXJyIjogWyIiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICJWRVJFRElDVEVfSU5WRVJUSVQiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyJdLCAicmVzIjogWyJEaW5zIGwnYXJyZWw6ICRhXjIrXFxkZnJhY3s5fXsxNn1hXjI9XFxkZnJhY3syNX17MTZ9YV4yJCwgaSBjb20gcXVlICRhPjAkOiAkXFxzcXJ0e1xcZGZyYWN7MjV9ezE2fWFeMn09XFxkZnJhY3s1fXs0fWEkIiwgIkwnZXF1YWNpw7MgcXVlZGEgJGErXFxkZnJhYzM0YStcXGRmcmFjNTRhPTI0IFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgM2E9MjQgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyBhPTgkIiwgIkNhdGV0IGN1cnQ6ICRcXGRmcmFjMzRcXGNkb3Q4PTYkIG07IGhpcG90ZW51c2E6ICRcXGRmcmFjNTRcXGNkb3Q4PTEwJCBtIl19"
  },
  {
   "id": "96",
   "ex": 96,
   "ap": "",
   "bloc": "problemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "Per enrajolar una sala de 8 m de llarg per 6 m d'ample s'han fet servir 300 rajoles quadrades. Quant mesura el costat de les rajoles?",
   "opcions": [
    "$4$ m de costat",
    "$0{,}16$ m de costat",
    "$2{,}5$ m de costat",
    "$0{,}4$ m (és a dir, $40$ cm) de costat"
   ],
   "pistes": [
    "La superfície de la sala és $8\\cdot6=48$ m$^2$. Si $L$ és el costat d'una rajola, la seva àrea és $L^2$.",
    "Com que se n'han fet servir $300$ per cobrir tota la sala: $300\\cdot L^2=48$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJBbWIgJDQkIG0gZGUgY29zdGF0LCB1bmEgcmFqb2xhIGZhcmlhICQxNiQgbSReMiQsIGkgYW1iIHRyZXMgamEgcydvbXBsaXJpYSBsYSBzYWxhLiBTZSBuJ2hhbiBmZXQgc2VydmlyICQzMDAkLiIsICJBcXVlc3Qgc2VyaWEgZWwgdmFsb3IgZGUgJExeMiQgKGwnw6ByZWEgZCd1bmEgcmFqb2xhKSwgbm8gZGUgJEwkIChlbCBjb3N0YXQpOiBlbmNhcmEgZmFsdGEgZmVyIGwnYXJyZWwgcXVhZHJhZGEuIiwgIkFxdWVzdCB2YWxvciBzdXJ0IGRlIGRpdmlkaXIgJDMwMCQgZW50cmUgJDQ4JCBlbiBsbG9jIGRlICQ0OCQgZW50cmUgJDMwMCQgZGlucyBkZSBsJ2VxdWFjacOzICQzMDBcXGNkb3QgTF4yPTQ4JC4iLCAiIl0sICJlcnIiOiBbIk9SRFJFX01VTFRJUExJQ0FDSU9fRElWSVNJTyIsICJBUlJFTF9PQkxJREFEQSIsICJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyIsICIiXSwgInJlcyI6IFsiJDMwMFxcY2RvdCBMXjI9NDggXFw7XFxMb25ncmlnaHRhcnJvd1xcOyBMXjI9XFxkZnJhY3s0OH17MzAwfT1cXGRmcmFjezR9ezI1fSQiLCAiJEw9XFxzcXJ0e1xcZGZyYWN7NH17MjV9fT1cXGRmcmFjezJ9ezV9PTB7LH00JCBtIl19"
  },
  {
   "id": "97",
   "ex": 97,
   "ap": "",
   "bloc": "problemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "En Pau té 8 anys i la seva germana, 2 anys. Al cap de quants anys l'edat d'en Pau serà el doble que la de la seva germana?",
   "opcions": [
    "D'aquí a $4$ anys",
    "D'aquí a $6$ anys",
    "Ara mateix (0 anys)",
    "D'aquí a $2$ anys"
   ],
   "pistes": [
    "Anomena $x$ els anys que han de passar. En Pau tindrà $8+x$ anys, i la germana, $2+x$.",
    "Planteja l'equació \"el doble\": $8+x=2(2+x)$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiQ29tcHJvdmEtaG86IGQnYXF1w60gYSA2IGFueXMgZW4gUGF1IHRpbmRyaWEgJDE0JCBpIGxhIGdlcm1hbmEgJDgkOyAkMTQkIG5vIMOpcyBlbCBkb2JsZSBkZSAkOCQuIiwgIkFyYSBlbiBQYXUgdMOpICQ4JCBpIGxhIGdlcm1hbmEgJDIkOiAkOCQgw6lzIGVsIHF1w6BkcnVwbGUgZGUgJDIkLCBubyBlbCBkb2JsZTsgY2FsIHF1ZSBwYXNzaSB0ZW1wcyBwZXJxdcOoIGxhIHByb3BvcmNpw7MgY2FudmnDryBjYXAgYWwgZG9ibGUuIiwgIkNvbXByb3ZhLWhvOiBkJ2FxdcOtIGEgMiBhbnlzIGVuIFBhdSB0aW5kcmlhICQxMCQgaSBsYSBnZXJtYW5hICQ0JDsgJDEwJCBubyDDqXMgZWwgZG9ibGUgZGUgJDQkLiJdLCAiZXJyIjogWyIiLCAiT1JEUkVfUkVTVEEiLCAiVkVSRURJQ1RFX0lOVkVSVElUIiwgIlBST0dSRVNTSU9fSU5WRU5UQURBIl0sICJyZXMiOiBbIiQ4K3g9MigyK3gpIFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgOCt4PTQrMngkIiwgIiR4LTJ4PTQtOCBcXDtcXExvbmdyaWdodGFycm93XFw7IC14PS00JCIsICIkeD00JCBhbnlzIl19"
  },
  {
   "id": "98",
   "ex": 98,
   "ap": "",
   "bloc": "problemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "En Tomàs és 5 anys més gran que l'Elena i, fa 10 anys, l'edat d'en Tomàs era el doble de l'edat de l'Elena. Quina edat té en Tomàs?",
   "opcions": [
    "L'edat d'en Tomàs no es pot determinar amb aquestes dades",
    "En Tomàs té $25$ anys (i l'Elena, $20$)",
    "En Tomàs té $20$ anys (i l'Elena, $15$)",
    "En Tomàs té $15$ anys (i l'Elena, $10$)"
   ],
   "pistes": [
    "Anomena $x$ l'edat de l'Elena. En Tomàs té $5$ anys més: $x+5$.",
    "Fa $10$ anys, l'Elena tenia $x-10$ anys i en Tomàs, $x+5-10=x-5$. L'edat d'en Tomàs era el doble: $x-5=2(x-10)$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJBbWIgbGVzIGR1ZXMgY29uZGljaW9ucyBzdXJ0IHVuYSBlcXVhY2nDsywgaSBhcXVlbGxhIGVxdWFjacOzIHTDqSB1bmEgc29sYSBzb2x1Y2nDsy4iLCAiQ29tcHJvdmEgbGEgc2Vnb25hIGNvbmRpY2nDszogZmEgMTAgYW55cyBlbiBUb23DoHMgdGVuaWEgJDE1JCBpIGwnRWxlbmEgJDEwJDsgJDE1JCBubyDDqXMgZWwgZG9ibGUgZGUgJDEwJC4iLCAiIiwgIkNvbXByb3ZhIGxhIHNlZ29uYSBjb25kaWNpw7M6IGZhIDEwIGFueXMgZW4gVG9tw6BzIHRlbmlhICQ1JCBpIGwnRWxlbmEgJDAkOyAkNSQgbm8gw6lzIGVsIGRvYmxlIGRlICQwJC4iXSwgImVyciI6IFsiUFJPR1JFU1NJT19JTlZFTlRBREEiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiLCAiREVTUExBQ0FNRU5UX0lOREVYIl0sICJyZXMiOiBbIiR4LTU9Mih4LTEwKSBcXDtcXExvbmdyaWdodGFycm93XFw7IHgtNT0yeC0yMCQiLCAiJHgtMng9LTIwKzUgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyAteD0tMTUgXFw7XFxMb25ncmlnaHRhcnJvd1xcOyB4PTE1JCIsICJMJ0VsZW5hIHTDqSAkMTUkIGFueXMgaSBlbiBUb23DoHMsICQxNSs1PTIwJCBhbnlzLiJdfQ=="
  },
  {
   "id": "99",
   "ex": 99,
   "ap": "",
   "bloc": "problemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "Canviem el valor de diverses monedes d'1 cèntim d'euro per monedes de 5 cèntims, amb la qual cosa obtenim 60 monedes menys. Quantes monedes hi ha de cada classe?",
   "opcions": [
    "$60$ monedes d'1 cèntim, que es canvien per $12$ monedes de $5$ cèntims",
    "$100$ monedes d'1 cèntim, que es canvien per $20$ monedes de $5$ cèntims",
    "$75$ monedes d'1 cèntim, que es canvien per $15$ monedes de $5$ cèntims",
    "$300$ monedes d'1 cèntim, que es canvien per $60$ monedes de $5$ cèntims"
   ],
   "pistes": [
    "Anomena $n$ el nombre de monedes d'1 cèntim. Cada $5$ monedes originals es converteixen en $1$ moneda nova, així que en queden $\\frac{n}{5}$.",
    "La diferència de nombre de monedes és $60$: $n-\\frac{n}{5}=60$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJDb21wcm92YS1obzogJDYwLTEyPTQ4JCwgbm8gJDYwJDsgYXF1ZXN0YSBwYXJlbGxhIG5vIGNvbXBsZWl4IGxhIGNvbmRpY2nDsyBkZSDCqzYwIG1vbmVkZXMgbWVueXPCuy4iLCAiQ29tcHJvdmEtaG86ICQxMDAtMjA9ODAkLCBubyAkNjAkOyBhcXVlc3RhIHBhcmVsbGEgbm8gY29tcGxlaXggbGEgY29uZGljacOzIGV4YWN0YSBkZSBsJ2VudW5jaWF0LiIsICIiLCAiQ29tcHJvdmEtaG86ICQzMDAtNjA9MjQwJCwgbm8gJDYwJDsgcmV2aXNhIGwnZXF1YWNpw7MgJG4tXFxmcmFje259ezV9PTYwJC4iXSwgImVyciI6IFsiUFJPR1JFU1NJT19JTlZFTlRBREEiLCAiUFJPR1JFU1NJT19JTlZFTlRBREEiLCAiIiwgIlNJR05FX1FVT0NJRU5UIl0sICJyZXMiOiBbIiRuLVxcZGZyYWN7bn17NX09NjAkOyBtdWx0aXBsaXF1ZW0gcGVyICQ1JDogJDVuLW49MzAwIFxcO1xcTG9uZ3JpZ2h0YXJyb3dcXDsgNG49MzAwJCIsICIkbj03NSQgbW9uZWRlcyBkJzEgY8OobnRpbSIsICJFcyBjb252ZXJ0ZWl4ZW4gZW4gJFxcZGZyYWN7NzV9ezV9PTE1JCBtb25lZGVzIGRlICQ1JCBjw6hudGltcyJdfQ=="
  },
  {
   "id": "100",
   "ex": 100,
   "ap": "",
   "bloc": "problemes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "Un matrimoni i els seus tres fills viatgen en tren. Si el bitllet d'adult costa el doble que el de nen i el cost total dels bitllets és de 8,75 €, quant ha costat cada bitllet?",
   "opcions": [
    "Bitllet de nen: $2{,}92$ €; bitllet d'adult: $5{,}83$ €",
    "Bitllet de nen: $2{,}5$ €; bitllet d'adult: $1{,}25$ €",
    "Bitllet de nen: $1{,}75$ €; bitllet d'adult: $3{,}5$ €",
    "Bitllet de nen: $1{,}25$ €; bitllet d'adult: $2{,}5$ €"
   ],
   "pistes": [
    "Anomena $n$ el preu del bitllet de nen; el d'adult val $2n$. Hi ha $2$ adults i $3$ nens.",
    "Planteja el cost total: $2\\cdot(2n)+3\\cdot n=8{,}75$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgY29tcHRhdCB1biBzb2wgYWR1bHQgaSB1biBzb2wgbmVuLiBWaWF0Z2VuICQyJCBhZHVsdHMgaSAkMyQgbmVucy4iLCAiTCdlbnVuY2lhdCBkaXUgcXVlIGVsIGJpdGxsZXQgZCdBRFVMVCBjb3N0YSBlbCBkb2JsZSBxdWUgZWwgZGUgTkVOLCBubyBhbCByZXbDqXM6IHJldmlzYSBxdWluIGRlbHMgZG9zIHZhbG9ycyDDqXMgbcOpcyBncmFuLiIsICJDb21wcm92YS1obzogJDJcXGNkb3QoMlxcY2RvdDF7LH03NSkrM1xcY2RvdDF7LH03NT03KzV7LH0yNT0xMnssfTI1JCDigqwsIG5vICQ4eyx9NzUkIOKCrC4iLCAiIl0sICJlcnIiOiBbIkZBQ1RPUl9DT01VX0lOQ09NUExFVCIsICJWRVJFRElDVEVfSU5WRVJUSVQiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiXSwgInJlcyI6IFsiJDJcXGNkb3QoMm4pKzNuPTh7LH03NSBcXDtcXExvbmdyaWdodGFycm93XFw7IDRuKzNuPTh7LH03NSQiLCAiJDduPTh7LH03NSBcXDtcXExvbmdyaWdodGFycm93XFw7IG49MXssfTI1JCIsICJFbCBiaXRsbGV0IGQnYWR1bHQgdmFsIGVsIGRvYmxlOiAkMlxcY2RvdDF7LH0yNT0yeyx9NSQg4oKsIl19"
  }
 ]
};
