/* Generat per tools/build.py — no editeu aquest fitxer a mà. */
window.FULL = {
 "full": 4,
 "titol": "Full 4 — Polinomis",
 "subtitol": "Operacions, divisió i regla de Ruffini, igualtats notables i factorització de polinomis.",
 "blocs": [
  {
   "id": "operacions",
   "titol": "Operacions amb polinomis",
   "descripcio": "Suma, resta i producte de polinomis.",
   "items": [
    "327a",
    "327b",
    "327c",
    "327d",
    "328a",
    "328b",
    "62a",
    "62b",
    "62c",
    "62d",
    "63a",
    "63b",
    "63c",
    "63d",
    "63e",
    "63f",
    "64a",
    "64b",
    "64c",
    "64d"
   ]
  },
  {
   "id": "divisio",
   "titol": "Divisió de polinomis i regla de Ruffini",
   "descripcio": "Divisió llarga, Ruffini i taules de Ruffini a completar.",
   "items": [
    "329a",
    "329b",
    "330a",
    "330b",
    "330c",
    "331a",
    "65a",
    "65b",
    "66a",
    "66b",
    "66c",
    "66d",
    "66e",
    "68a",
    "68b",
    "68c",
    "68d",
    "67a",
    "67b",
    "67c",
    "67d",
    "67e",
    "67f",
    "69a",
    "69b",
    "69c",
    "69d"
   ]
  },
  {
   "id": "notables",
   "titol": "Igualtats notables",
   "descripcio": "Completar i reconèixer quadrats de binomis i sumes per diferències.",
   "items": [
    "348a",
    "348b",
    "71a",
    "71b",
    "71c",
    "71d",
    "71e",
    "71f",
    "70a",
    "70b",
    "70c",
    "70d",
    "72a",
    "72b"
   ]
  },
  {
   "id": "factor_comu",
   "titol": "Factor comú i simplificació",
   "descripcio": "Factor comú i combinació amb igualtats notables.",
   "items": [
    "349a",
    "349b",
    "73a",
    "73b",
    "73c",
    "73d",
    "74a",
    "74b",
    "74c",
    "74d",
    "74e",
    "74f",
    "74g",
    "74h"
   ]
  }
 ],
 "errors": {
  "COEFICIENT_MAL_TRIAT": "El coeficient principal no es tria: es troba imposant que la corba passi pel punt que et donen.",
  "CONDICIO_ENUNCIAT_IGNORADA": "El càlcul pot donar més d'una solució, però l'enunciat en demana una que compleixi una condició concreta. Abans de respondre, comprova que la teva compleix TOTES les condicions de l'enunciat.",
  "DIFERENCIA_QUADRATS_MAL": "Una diferència de quadrats $a^2-b^2$ es factoritza com $(a-b)(a+b)$: revisa que els dos factors tinguin signes diferents.",
  "DISTRIBUCIO_INCOMPLETA": "En multiplicar un polinomi per un altre, cada terme del primer s'ha de multiplicar per TOTS els termes del segon, no només per un.",
  "DIVISIO_QUOCIENT_RESIDU_CANVIATS": "Has intercanviat el quocient i el residu: el quocient és el polinomi que queda a la fila de baix (llevat de l'últim terme), i el residu és l'últim número, una constant.",
  "EXPONENTS_SUMATS_QUOCIENT": "En dividir potències de la mateixa base, els exponents es RESTEN, no se sumen: $a^m:a^n=a^{m-n}$.",
  "EXPONENT_SENSE_DESPLACAR": "T'has deixat pel camí una part de l'exponent: si l'enunciat diu $n+2$ (o similar), cal fer servir aquest exponent complet, no només la $n$.",
  "FACTORITZACIO_DESFETA": "Has desenvolupat el producte: és el mateix polinomi, però no en la forma que es demana. Factoritzar és deixar-lo com a producte de factors tan simples com es pugui, no tornar-lo a convertir en una suma.",
  "FACTOR_COMU_INCOMPLET": "No has tret tot el factor comú possible: revisa si encara hi ha algun nombre o alguna $x$ que es repeteixi a tots els termes.",
  "FACTOR_COMU_MAL_DIVIDIT": "En treure factor comú, cada terme s'ha de dividir pel factor comú: algun terme de dins del parèntesi no s'ha dividit correctament.",
  "FACTOR_COMU_SIGNE": "Revisa el signe del factor comú: si tots els termes són negatius, sol convenir treure'l amb signe $-$ perquè el que quedi dins comenci en positiu.",
  "GRAUS_MAL_AGRUPATS": "Només es poden sumar o restar termes del MATEIX grau: $x^3$ amb $x^3$, $x^2$ amb $x^2$... Revisa que has agrupat els termes correctes.",
  "GRAU_PRODUCTE_MAL": "En multiplicar potències de $x$, els exponents se SUMEN: $x^a\\cdot x^b=x^{a+b}$. El grau del producte és la suma dels graus dels factors.",
  "IGUALTAT_NOTABLE_DOBLE_OBLIDAT": "Al quadrat d'una suma o d'una resta, el terme del mig és el DOBLE producte, $2ab$, no només $ab$.",
  "IGUALTAT_NOTABLE_SIGNE": "Revisa el signe del terme del mig: $(a-b)^2=a^2-2ab+b^2$, amb el terme del mig NEGATIU, a diferència de $(a+b)^2$.",
  "ORDRE_RESTA": "Has restat en l'ordre equivocat: revisa quin terme ha d'anar primer.",
  "PARENTESI_NO_DISTRIBUIT_POLI": "Restar un polinomi és restar-ne TOTS els termes, no només el primer. Revisa el signe de cada terme del polinomi que restes.",
  "QUADRAT_INCOMPLET": "Per reconèixer un quadrat perfecte calen els TRES termes: el quadrat del primer, el doble producte, i el quadrat del segon. Revisa que hi són tots.",
  "RUFFINI_DIVISOR_NO_MONIC": "El divisor no és de la forma $x-a$ (el coeficient de $x$ no és $1$): cal treure'n el factor comú abans d'aplicar Ruffini directament, i dividir el quocient pel mateix factor al final.",
  "RUFFINI_PAS_MAL": "A cada columna: multiplica el número de baix per l'arrel, i suma aquest producte al coeficient de la columna, no el restis.",
  "RUFFINI_QUOCIENT_GRAU": "El quocient d'una divisió de Ruffini té un grau menys que el dividend, no el mateix grau.",
  "RUFFINI_RESIDU_COM_QUOCIENT": "Has confós el residu amb un terme del quocient: el residu és el darrer número de la fila, i és una constant, no un polinomi en $x$.",
  "RUFFINI_SIGNE_ARREL": "A la regla de Ruffini es fa servir l'oposat del terme independent del divisor: si el divisor és $x-a$, es baixa multiplicant per $a$, no per $-a$.",
  "SIGNE_FINAL": "El resultat té el signe canviat. Revisa quin dels dos termes és més gran en valor absolut.",
  "SIGNE_PRODUCTE": "Revisa la regla dels signes del producte: signes diferents donen resultat negatiu.",
  "SIGNE_SUMA": "Revisa el signe del terme que se suma: sumar un negatiu fa disminuir.",
  "SIGNE_TERME_INDEPENDENT": "Revisa el signe del terme independent (el que no porta $x$): és fàcil perdre'l en sumar o restar.",
  "SUMA_PER_DIFERENCIA_MAL": "$(a+b)(a-b)=a^2-b^2$: el terme del mig s'anul·la sempre. No hi ha terme en $ab$ al resultat.",
  "TERMES_NO_REDUITS": "Falta reduir els termes semblants abans de treure conclusions: l'expressió encara es pot simplificar.",
  "TERME_INDEPENDENT_IGNORAT": "T'has deixat el terme independent. Encara que vagi sol, forma part de la funció.",
  "TERME_OBLIDAT_OPERACIO": "T'has deixat algun terme pel camí en combinar els polinomis: revisa'ls tots un per un, grau a grau."
 },
 "items": [
  {
   "id": "327a",
   "ex": 327,
   "ap": "a",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Fes les operacions amb aquests polinomis i simplifica el resultat.",
   "enunciat": "$(3x+2)+(x-5)$",
   "opcions": [
    "$4x+7$",
    "$3x-3$",
    "$4x-3$",
    "$4x^2-3$"
   ],
   "pistes": [
    "Ajunta les $x$ amb les $x$ i els números amb els números.",
    "$3x+x=4x$ i $2-5=-3$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgc3VtYXQgZWwgJDUkIGVuIGxsb2MgZGUgcmVzdGFyLWxvOiBlbCBzZWdvbiBwYXLDqG50ZXNpIHBvcnRhICQtNSQsIGkgJDIrKC01KT0tMyQuIiwgIlQnaGFzIGRlaXhhdCBsYSAkeCQgZGVsIHNlZ29uIHBhcsOobnRlc2kuIFVuYSAkeCQgc29sYSB2YWwgJDF4JDogJDN4KzF4PTR4JC4iLCAiIiwgIkVuIHN1bWFyIHRlcm1lcyBzZW1ibGFudHMsIGVscyBleHBvbmVudHMgTk8gc2Ugc3VtZW46ICQzeCt4PTR4JCwgbm8gJDR4XjIkLiBTZSBzdW1lbiBlbHMgY29lZmljaWVudHMuIl0sICJlcnIiOiBbIlNJR05FX1NVTUEiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiLCAiR1JBVVNfTUFMX0FHUlVQQVRTIl0sICJyZXMiOiBbIiQoM3grMikrKHgtNSk9M3greCsyLTU9NHgtMyQiXX0="
  },
  {
   "id": "327b",
   "ex": 327,
   "ap": "b",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Fes les operacions amb aquests polinomis i simplifica el resultat.",
   "enunciat": "$(x^2+4x)+(2x^2-x)$",
   "opcions": [
    "$3x^4+3x^2$",
    "$3x^2+5x$",
    "$3x^2+3x$",
    "$6x^3$"
   ],
   "pistes": [
    "Només se sumen els termes del MATEIX grau.",
    "Els de grau 2 entre ells ($x^2+2x^2$) i els de grau 1 entre ells ($4x-x$)."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbHMgZXhwb25lbnRzIG5vIHNlIHN1bWVuIGVuIHN1bWFyOiAkeF4yKzJ4XjI9M3heMiQsIGkgbCdleHBvbmVudCBlcyBxdWVkYSBlbiAkMiQuIiwgIkhhcyBzdW1hdCBsYSAkeCQgZGVsIHNlZ29uIHBhcsOobnRlc2kgZW4gbGxvYyBkZSByZXN0YXItbGE6ICQ0eC14PTN4JC4iLCAiIiwgIkhhcyBhanVudGF0IHRlcm1lcyBxdWUgbm8gc8OzbiBzZW1ibGFudHMuICR4XjIkIGkgJHgkIHPDs24gZ3JhdXMgZGlmZXJlbnRzIGkgbm8gZXMgcG9kZW4gc3VtYXIgZW50cmUgZWxscy4iXSwgImVyciI6IFsiRVhQT05FTlRTX1NVTUFUU19RVU9DSUVOVCIsICJTSUdORV9TVU1BIiwgIiIsICJURVJNRVNfTk9fUkVEVUlUUyJdLCAicmVzIjogWyIkKHheMis0eCkrKDJ4XjIteCk9KHheMisyeF4yKSsoNHgteCk9M3heMiszeCQiXX0="
  },
  {
   "id": "327c",
   "ex": 327,
   "ap": "c",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Fes les operacions amb aquests polinomis i simplifica el resultat.",
   "enunciat": "$(5x-1)-(2x+3)$",
   "opcions": [
    "$3x+2$",
    "$7x-4$",
    "$3x-4$",
    "$3x-2$"
   ],
   "pistes": [
    "Un menys davant d'un parèntesi canvia el signe de tot el que hi ha a dins.",
    "$-(2x+3)=-2x-3$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCBtZW55cyBkZSBkYXZhbnQgZGVsIHBhcsOobnRlc2kgYWZlY3RhIFRPVFMgZG9zIHRlcm1lczogJC0oMngrMyk9LTJ4LTMkLCBkZSBtYW5lcmEgcXVlICQtMS0zPS00JC4iLCAiSGFzIHN1bWF0IGxlcyAkeCQgZW4gbGxvYyBkZSByZXN0YXItbGVzOiAkNXgtMng9M3gkLiIsICIiLCAiUmV2aXNhIGVscyB0ZXJtZXMgc2Vuc2UgJHgkOiDDqXMgJC0xLTMkLCBxdWUgZmEgJC00JC4iXSwgImVyciI6IFsiUEFSRU5URVNJX05PX0RJU1RSSUJVSVRfUE9MSSIsICJTSUdORV9TVU1BIiwgIiIsICJPUkRSRV9SRVNUQSJdLCAicmVzIjogWyIkKDV4LTEpLSgyeCszKT01eC0xLTJ4LTM9M3gtNCQiXX0="
  },
  {
   "id": "327d",
   "ex": 327,
   "ap": "d",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Fes les operacions amb aquests polinomis i simplifica el resultat.",
   "enunciat": "$(x^2-2)-(x^2+6)$",
   "opcions": [
    "$2x^2-8$",
    "$-4$",
    "$-8$",
    "$4$"
   ],
   "pistes": [
    "Compte: els dos $x^2$ es cancel·len.",
    "$x^2-x^2=0$; només queden els números."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgc3VtYXQgZWxzICR4XjIkIGVuIGxsb2MgZGUgcmVzdGFyLWxvcy4gJHheMi14XjI9MCQsIGkgZWwgdGVybWUgZGVzYXBhcmVpeC4iLCAiUmV2aXNhIGxhIHJlc3RhIGRlbHMgbsO6bWVyb3M6ICQtMi02PS04JC4iLCAiIiwgIkVsICQrNiQgZXMgY29udmVydGVpeCBlbiAkLTYkIGVuIHRyZXVyZSBlbCBwYXLDqG50ZXNpOiAkLTItNj0tOCQuIl0sICJlcnIiOiBbIlNJR05FX1NVTUEiLCAiT1JEUkVfUkVTVEEiLCAiIiwgIlBBUkVOVEVTSV9OT19ESVNUUklCVUlUX1BPTEkiXSwgInJlcyI6IFsiJCh4XjItMiktKHheMis2KT14XjItMi14XjItNj0tOCQiXSwgImNvbSI6ICJTw60sIGxhIHJlc3Bvc3RhIHBvdCBubyB0ZW5pciAkeCQ6IHF1YW4gZWxzIHRlcm1lcyBkJ3VuIGdyYXUgZXMgY2FuY2VswrdsZW4sIGFxdWVsbCBncmF1IGRlc2FwYXJlaXggZGVsIHJlc3VsdGF0LiJ9"
  },
  {
   "id": "328a",
   "ex": 328,
   "ap": "a",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Aplica la propietat distributiva i simplifica.",
   "enunciat": "$2x(x+3)$",
   "opcions": [
    "$2x^2+3$",
    "$2x^2+6x$",
    "$2x+6x$",
    "$2x^2+6$"
   ],
   "pistes": [
    "El $2x$ multiplica cada terme de dins del parèntesi.",
    "$2x\\cdot x=2x^2$ i $2x\\cdot 3=6x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbCAkMngkIGhhIGRlIG11bHRpcGxpY2FyIGVscyBET1MgdGVybWVzIGRlIGRpbnM6IHRhbWLDqSBlbCAkMyQuIiwgIiIsICIkMnhcXGNkb3QgeD0yeF4yJDogZW4gbXVsdGlwbGljYXIgZHVlcyAkeCQsIGVscyBleHBvbmVudHMgc2Ugc3VtZW4gaSBlbCBncmF1IHB1amEuIiwgIkhhcyBtdWx0aXBsaWNhdCBiw6kgZWxzIG7Dum1lcm9zICgkMlxcY2RvdCAzPTYkKSBwZXLDsiBoaSBoYXMgcGVyZHV0IGxhICR4JDogJDJ4XFxjZG90IDM9NngkLiJdLCAiZXJyIjogWyJESVNUUklCVUNJT19JTkNPTVBMRVRBIiwgIiIsICJHUkFVX1BST0RVQ1RFX01BTCIsICJESVNUUklCVUNJT19JTkNPTVBMRVRBIl0sICJyZXMiOiBbIiQyeCh4KzMpPTJ4XFxjZG90IHgrMnhcXGNkb3QgMz0yeF4yKzZ4JCJdfQ=="
  },
  {
   "id": "328b",
   "ex": 328,
   "ap": "b",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Aplica la propietat distributiva i simplifica.",
   "enunciat": "$-3(x^2-2x)$",
   "opcions": [
    "$3x^2-6x$",
    "$-3x^2-6x$",
    "$-3x^2+6x$",
    "$-3x^2+2x$"
   ],
   "pistes": [
    "El $-3$ multiplica els dos termes, amb el seu signe.",
    "$-3\\cdot x^2=-3x^2$ i $-3\\cdot(-2x)=+6x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgY2FudmlhdCBkZSBzaWduZSB0b3QgZWwgcmVzdWx0YXQuIEVsIHByaW1lciB0ZXJtZSDDqXMgJC0zXFxjZG90IHheMj0tM3heMiQsIG5lZ2F0aXUuIiwgIk1lbnlzIHBlciBtZW55cyBmYSBtw6lzOiAkLTNcXGNkb3QoLTJ4KT0rNngkLiIsICIiLCAiQWwgc2Vnb24gdGVybWUgdCdoYSBmYWx0YXQgbXVsdGlwbGljYXIgcGVsICQzJDogJC0zXFxjZG90KC0yeCk9NngkLiJdLCAiZXJyIjogWyJTSUdORV9GSU5BTCIsICJTSUdORV9QUk9EVUNURSIsICIiLCAiRElTVFJJQlVDSU9fSU5DT01QTEVUQSJdLCAicmVzIjogWyIkLTMoeF4yLTJ4KT0tM3heMis2eCQiXX0="
  },
  {
   "id": "62a",
   "ex": 62,
   "ap": "a",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Donats els polinomis $P(x)=2x^5-3x^4+7x^3-2x^2+3x-6$, $Q(x)=3x^4-2x^3+5x^2-7x-1$, $R(x)=3x^2-x+1$ i $S(x)=2x+3$, calcula.",
   "enunciat": "$P(x)+Q(x)+R(x)+S(x)$",
   "opcions": [
    "$2x^{5}+5x^{3}-x-5$",
    "$2x^{5}+5x^{3}+6x^{2}-7x-9$",
    "$2x^{5}-6x^{4}+9x^{3}-4x^{2}+11x-1$",
    "$2x^{5}+5x^{3}+6x^{2}-3x-3$"
   ],
   "pistes": [
    "Suma els quatre polinomis grau a grau: primer els termes de $x^5$, després els de $x^4$, i així successivament.",
    "Vigila els polinomis que no tenen tots els graus: $R(x)$ no té terme en $x^5$ ni $x^4$ ni $x^3$, i $S(x)$ només té fins a grau $1$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgcmVzdGF0ICRSKHgpJCBlbiBsbG9jIGRlIHN1bWFyLWxvLiIsICJIYXMgcmVzdGF0ICRTKHgpJCBlbiBsbG9jIGRlIHN1bWFyLWxvLiIsICJIYXMgcmVzdGF0ICRRKHgpJCBlbiBsbG9jIGRlIHN1bWFyLWxvOiByZXZpc2EgbCdlbnVuY2lhdCwgZWxzIHF1YXRyZSBwb2xpbm9taXMgc2Ugc3VtZW4uIiwgIiJdLCAiZXJyIjogWyJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iLCAiU0lHTkVfVEVSTUVfSU5ERVBFTkRFTlQiLCAiIl0sICJyZXMiOiBbIiRQKHgpK1EoeCkrUih4KStTKHgpPTJ4Xns1fSs1eF57M30rNnheezJ9LTN4LTMkIl19"
  },
  {
   "id": "62b",
   "ex": 62,
   "ap": "b",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Donats els polinomis $P(x)=2x^5-3x^4+7x^3-2x^2+3x-6$, $Q(x)=3x^4-2x^3+5x^2-7x-1$, $R(x)=3x^2-x+1$ i $S(x)=2x+3$, calcula.",
   "enunciat": "$P(x)-R(x)+S(x)-Q(x)$",
   "opcions": [
    "$2x^{5}+5x^{3}-x-5$",
    "$2x^{5}-6x^{4}+9x^{3}-10x^{2}+9x-9$",
    "$2x^{5}-6x^{4}+9x^{3}-10x^{2}+13x-3$",
    "$2x^{5}-6x^{4}+9x^{3}-4x^{2}+11x-1$"
   ],
   "pistes": [
    "Vigila l'ordre dels signes: $P(x)$ i $S(x)$ sumen, $R(x)$ i $Q(x)$ resten.",
    "Resta $R(x)$ de $P(x)$ primer, suma-hi $S(x)$, i finalment resta'n $Q(x)$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgc3VtYXQgJFEoeCkkIGVuIGxsb2MgZGUgcmVzdGFyLWxvOiByZXZpc2EgbCfDumx0aW0gc2lnbmUgZGUgbCdlbnVuY2lhdC4iLCAiSGFzIHJlc3RhdCAkUyh4KSQgZW4gbGxvYyBkZSBzdW1hci1sby4iLCAiIiwgIkhhcyBzdW1hdCAkUih4KSQgZW4gbGxvYyBkZSByZXN0YXItbG8uIl0sICJlcnIiOiBbIlBBUkVOVEVTSV9OT19ESVNUUklCVUlUX1BPTEkiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiLCAiUEFSRU5URVNJX05PX0RJU1RSSUJVSVRfUE9MSSJdLCAicmVzIjogWyIkUCh4KS1SKHgpK1MoeCktUSh4KT0yeF57NX0tNnheezR9Kzl4XnszfS0xMHheezJ9KzEzeC0zJCJdfQ=="
  },
  {
   "id": "62c",
   "ex": 62,
   "ap": "c",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Donats els polinomis $P(x)=2x^5-3x^4+7x^3-2x^2+3x-6$, $Q(x)=3x^4-2x^3+5x^2-7x-1$, $R(x)=3x^2-x+1$ i $S(x)=2x+3$, calcula.",
   "enunciat": "$[P(x)+Q(x)]-[R(x)+Q(x)]$",
   "opcions": [
    "$2x^{5}-3x^{4}+7x^{3}-5x^{2}+4x-7$",
    "$2x^{5}-9x^{4}+11x^{3}-15x^{2}+18x-5$",
    "$2x^{5}+3x^{4}+3x^{3}+11x^{2}-12x-7$",
    "$2x^{5}+3x^{4}+3x^{3}+5x^{2}-10x-9$"
   ],
   "pistes": [
    "El $Q(x)$ apareix als dos claudàtors: en restar-los, es cancel·la. El resultat és, en realitat, $P(x)-R(x)$.",
    "$[P(x)+Q(x)]-[R(x)+Q(x)]=P(x)+Q(x)-R(x)-Q(x)=P(x)-R(x)$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRW4gcmVzdGFyIGVsIHNlZ29uIGNsYXVkw6B0b3IsIGhhcyBjYW52aWF0IGVsIHNpZ25lIG5vbcOpcyBkJ3VuIGRlbHMgZG9zIHRlcm1lczogJC1bUih4KStRKHgpXT0tUih4KS1RKHgpJCwgZWxzIGRvcyBhbWIgc2lnbmUgbWVueXMuIiwgIkhhcyBzdW1hdCBlbHMgZG9zIGNsYXVkw6B0b3JzIGVuIGxsb2MgZGUgcmVzdGFyLWxvcy4iLCAiQWwgc2Vnb24gY2xhdWTDoHRvciBoaSBoYSAkUih4KStRKHgpJCwgbm8gJFIoeCktUSh4KSQ6IHJldmlzYSBsJ2VudW5jaWF0LiJdLCAiZXJyIjogWyIiLCAiUEFSRU5URVNJX05PX0RJU1RSSUJVSVRfUE9MSSIsICJQQVJFTlRFU0lfTk9fRElTVFJJQlVJVF9QT0xJIiwgIkdSQVVTX01BTF9BR1JVUEFUUyJdLCAicmVzIjogWyIkW1AoeCkrUSh4KV0tW1IoeCkrUSh4KV09UCh4KS1SKHgpPTJ4Xns1fS0zeF57NH0rN3heezN9LTV4XnsyfSs0eC03JCJdfQ=="
  },
  {
   "id": "62d",
   "ex": 62,
   "ap": "d",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Donats els polinomis $P(x)=2x^5-3x^4+7x^3-2x^2+3x-6$, $Q(x)=3x^4-2x^3+5x^2-7x-1$, $R(x)=3x^2-x+1$ i $S(x)=2x+3$, calcula.",
   "enunciat": "$[P(x)-Q(x)]-[R(x)-Q(x)]$",
   "opcions": [
    "$2x^{5}-6x^{4}+9x^{3}-10x^{2}+11x-6$",
    "$2x^{5}-9x^{4}+11x^{3}-9x^{2}+16x-3$",
    "$2x^{5}-3x^{4}+7x^{3}-5x^{2}+4x-7$",
    "$2x^{5}-9x^{4}+11x^{3}-15x^{2}+18x-5$"
   ],
   "pistes": [
    "El $Q(x)$ apareix (amb el mateix signe) als dos claudàtors: en restar-los, es cancel·la igualment.",
    "$[P(x)-Q(x)]-[R(x)-Q(x)]=P(x)-Q(x)-R(x)+Q(x)=P(x)-R(x)$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJUJ2hhcyBkZWl4YXQgcGVsIGNhbcOtIGVsICQrUSh4KSQgZmluYWw6IGVsIHNlZ29uIGNsYXVkw6B0b3Igw6lzICQtW1IoeCktUSh4KV09LVIoeCkrUSh4KSQsIG5vIG5vbcOpcyAkLVIoeCkkLiIsICJIYXMgc3VtYXQgZWxzIGRvcyBjbGF1ZMOgdG9ycyBlbiBsbG9jIGRlIHJlc3Rhci1sb3MuIiwgIiIsICJFbiByZXN0YXIgZWwgc2Vnb24gY2xhdWTDoHRvciwgbm8gaGFzIGNhbnZpYXQgZWwgc2lnbmUgZGVsICQtUSh4KSQgZGUgZGluczogJC1bUih4KS1RKHgpXT0tUih4KStRKHgpJC4iXSwgImVyciI6IFsiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICJQQVJFTlRFU0lfTk9fRElTVFJJQlVJVF9QT0xJIiwgIiIsICJQQVJFTlRFU0lfTk9fRElTVFJJQlVJVF9QT0xJIl0sICJyZXMiOiBbIiRbUCh4KS1RKHgpXS1bUih4KS1RKHgpXT1QKHgpLVIoeCk9MnheezV9LTN4Xns0fSs3eF57M30tNXheezJ9KzR4LTckIl19"
  },
  {
   "id": "63a",
   "ex": 63,
   "ap": "a",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Troba quin és el polinomi $Q(x)$ que s'ha de sumar a $P(x)=x^2+2x-1$ per obtenir com a resultat $R(x)$.",
   "enunciat": "$R(x)=x-1$",
   "opcions": [
    "$-x^{2}-x$",
    "$x^{2}+3x-2$",
    "$x^{2}+x$",
    "$-x^{2}-x-2$"
   ],
   "pistes": [
    "Si $P(x)+Q(x)=R(x)$, aïllant $Q(x)$ queda $Q(x)=R(x)-P(x)$.",
    "Aquí $Q(x)=(x-1)-(x^2+2x-1)$: el menys canvia el signe de tots els termes de $P(x)$. Després agrupa per graus."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIHN1bWF0ICRQKHgpJCBlbiBsbG9jIGRlIHJlc3Rhci1sbzogc2kgJFAoeCkrUSh4KT1SKHgpJCwgYWxlc2hvcmVzICRRKHgpPVIoeCktUCh4KSQuIiwgIkhhcyByZXN0YXQgZW4gbCdvcmRyZSBlcXVpdm9jYXQ6IMOpcyAkUih4KS1QKHgpJCwgbm8gJFAoeCktUih4KSQuIiwgIkhhcyBjYW52aWF0IGVsIHNpZ25lIGRlbCB0ZXJtZSBpbmRlcGVuZGVudCBkZSAkUCh4KSQ6IMOpcyAkLTEkLCBubyAkKzEkLiJdLCAiZXJyIjogWyIiLCAiUEFSRU5URVNJX05PX0RJU1RSSUJVSVRfUE9MSSIsICJPUkRSRV9SRVNUQSIsICJTSUdORV9URVJNRV9JTkRFUEVOREVOVCJdLCAicmVzIjogWyIkUSh4KT1SKHgpLVAoeCk9LXheezJ9LXgkIl19"
  },
  {
   "id": "63b",
   "ex": 63,
   "ap": "b",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Troba quin és el polinomi $Q(x)$ que s'ha de sumar a $P(x)=x^2+2x-1$ per obtenir com a resultat $R(x)$.",
   "enunciat": "$R(x)=2x^2-x-6$",
   "opcions": [
    "$-x^{2}+3x+5$",
    "$x^{2}-3x-5$",
    "$x^{2}-3x-7$",
    "$3x^{2}+x-7$"
   ],
   "pistes": [
    "Si $P(x)+Q(x)=R(x)$, aïllant $Q(x)$ queda $Q(x)=R(x)-P(x)$.",
    "Aquí $Q(x)=(2x^2-x-6)-(x^2+2x-1)$: el menys canvia el signe de tots els termes de $P(x)$. Després agrupa per graus."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgcmVzdGF0IGVuIGwnb3JkcmUgZXF1aXZvY2F0OiDDqXMgJFIoeCktUCh4KSQsIG5vICRQKHgpLVIoeCkkLiIsICIiLCAiSGFzIGNhbnZpYXQgZWwgc2lnbmUgZGVsIHRlcm1lIGluZGVwZW5kZW50IGRlICRQKHgpJDogw6lzICQtMSQsIG5vICQrMSQuIiwgIkhhcyBzdW1hdCAkUCh4KSQgZW4gbGxvYyBkZSByZXN0YXItbG86IHNpICRQKHgpK1EoeCk9Uih4KSQsIGFsZXNob3JlcyAkUSh4KT1SKHgpLVAoeCkkLiJdLCAiZXJyIjogWyJPUkRSRV9SRVNUQSIsICIiLCAiU0lHTkVfVEVSTUVfSU5ERVBFTkRFTlQiLCAiUEFSRU5URVNJX05PX0RJU1RSSUJVSVRfUE9MSSJdLCAicmVzIjogWyIkUSh4KT1SKHgpLVAoeCk9eF57Mn0tM3gtNSQiXX0="
  },
  {
   "id": "63c",
   "ex": 63,
   "ap": "c",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Troba quin és el polinomi $Q(x)$ que s'ha de sumar a $P(x)=x^2+2x-1$ per obtenir com a resultat $R(x)$.",
   "enunciat": "$R(x)=5x^2-x+1$",
   "opcions": [
    "$4x^{2}-3x$",
    "$-4x^{2}+3x-2$",
    "$6x^{2}+x$",
    "$4x^{2}-3x+2$"
   ],
   "pistes": [
    "Si $P(x)+Q(x)=R(x)$, aïllant $Q(x)$ queda $Q(x)=R(x)-P(x)$.",
    "Aquí $Q(x)=(5x^2-x+1)-(x^2+2x-1)$: el menys canvia el signe de tots els termes de $P(x)$. Després agrupa per graus."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgY2FudmlhdCBlbCBzaWduZSBkZWwgdGVybWUgaW5kZXBlbmRlbnQgZGUgJFAoeCkkOiDDqXMgJC0xJCwgbm8gJCsxJC4iLCAiSGFzIHJlc3RhdCBlbiBsJ29yZHJlIGVxdWl2b2NhdDogw6lzICRSKHgpLVAoeCkkLCBubyAkUCh4KS1SKHgpJC4iLCAiSGFzIHN1bWF0ICRQKHgpJCBlbiBsbG9jIGRlIHJlc3Rhci1sbzogc2kgJFAoeCkrUSh4KT1SKHgpJCwgYWxlc2hvcmVzICRRKHgpPVIoeCktUCh4KSQuIiwgIiJdLCAiZXJyIjogWyJTSUdORV9URVJNRV9JTkRFUEVOREVOVCIsICJPUkRSRV9SRVNUQSIsICJQQVJFTlRFU0lfTk9fRElTVFJJQlVJVF9QT0xJIiwgIiJdLCAicmVzIjogWyIkUSh4KT1SKHgpLVAoeCk9NHheezJ9LTN4KzIkIl19"
  },
  {
   "id": "63d",
   "ex": 63,
   "ap": "d",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Troba quin és el polinomi $Q(x)$ que s'ha de sumar a $P(x)=x^2+2x-1$ per obtenir com a resultat $R(x)$.",
   "enunciat": "$R(x)=-7x^2-3x$",
   "opcions": [
    "$-8x^{2}-5x-1$",
    "$-6x^{2}-x-1$",
    "$8x^{2}+5x-1$",
    "$-8x^{2}-5x+1$"
   ],
   "pistes": [
    "Si $P(x)+Q(x)=R(x)$, aïllant $Q(x)$ queda $Q(x)=R(x)-P(x)$.",
    "Aquí $Q(x)=(-7x^2-3x)-(x^2+2x-1)$: el menys canvia el signe de tots els termes de $P(x)$. Després agrupa per graus."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgY2FudmlhdCBlbCBzaWduZSBkZWwgdGVybWUgaW5kZXBlbmRlbnQgZGUgJFAoeCkkOiDDqXMgJC0xJCwgbm8gJCsxJC4iLCAiSGFzIHN1bWF0ICRQKHgpJCBlbiBsbG9jIGRlIHJlc3Rhci1sbzogc2kgJFAoeCkrUSh4KT1SKHgpJCwgYWxlc2hvcmVzICRRKHgpPVIoeCktUCh4KSQuIiwgIkhhcyByZXN0YXQgZW4gbCdvcmRyZSBlcXVpdm9jYXQ6IMOpcyAkUih4KS1QKHgpJCwgbm8gJFAoeCktUih4KSQuIiwgIiJdLCAiZXJyIjogWyJTSUdORV9URVJNRV9JTkRFUEVOREVOVCIsICJQQVJFTlRFU0lfTk9fRElTVFJJQlVJVF9QT0xJIiwgIk9SRFJFX1JFU1RBIiwgIiJdLCAicmVzIjogWyIkUSh4KT1SKHgpLVAoeCk9LTh4XnsyfS01eCsxJCJdfQ=="
  },
  {
   "id": "63e",
   "ex": 63,
   "ap": "e",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Troba quin és el polinomi $Q(x)$ que s'ha de sumar a $P(x)=x^2+2x-1$ per obtenir com a resultat $R(x)$.",
   "enunciat": "$R(x)=x^3-x$",
   "opcions": [
    "$x^{3}+x^{2}+x-1$",
    "$x^{3}-x^{2}-3x-1$",
    "$-x^{3}+x^{2}+3x-1$",
    "$x^{3}-x^{2}-3x+1$"
   ],
   "pistes": [
    "Si $P(x)+Q(x)=R(x)$, aïllant $Q(x)$ queda $Q(x)=R(x)-P(x)$.",
    "Aquí $Q(x)=(x^3-x)-(x^2+2x-1)$: el menys canvia el signe de tots els termes de $P(x)$. Després agrupa per graus."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgc3VtYXQgJFAoeCkkIGVuIGxsb2MgZGUgcmVzdGFyLWxvOiBzaSAkUCh4KStRKHgpPVIoeCkkLCBhbGVzaG9yZXMgJFEoeCk9Uih4KS1QKHgpJC4iLCAiSGFzIGNhbnZpYXQgZWwgc2lnbmUgZGVsIHRlcm1lIGluZGVwZW5kZW50IGRlICRQKHgpJDogw6lzICQtMSQsIG5vICQrMSQuIiwgIkhhcyByZXN0YXQgZW4gbCdvcmRyZSBlcXVpdm9jYXQ6IMOpcyAkUih4KS1QKHgpJCwgbm8gJFAoeCktUih4KSQuIiwgIiJdLCAiZXJyIjogWyJQQVJFTlRFU0lfTk9fRElTVFJJQlVJVF9QT0xJIiwgIlNJR05FX1RFUk1FX0lOREVQRU5ERU5UIiwgIk9SRFJFX1JFU1RBIiwgIiJdLCAicmVzIjogWyIkUSh4KT1SKHgpLVAoeCk9eF57M30teF57Mn0tM3grMSQiXX0="
  },
  {
   "id": "63f",
   "ex": 63,
   "ap": "f",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Troba quin és el polinomi $Q(x)$ que s'ha de sumar a $P(x)=x^2+2x-1$ per obtenir com a resultat $R(x)$.",
   "enunciat": "$R(x)=x^3-x^2$",
   "opcions": [
    "$x^{3}+2x-1$",
    "$-x^{3}+2x^{2}+2x-1$",
    "$x^{3}-2x^{2}-2x+1$",
    "$x^{3}-2x^{2}-2x-1$"
   ],
   "pistes": [
    "Si $P(x)+Q(x)=R(x)$, aïllant $Q(x)$ queda $Q(x)=R(x)-P(x)$.",
    "Aquí $Q(x)=(x^3-x^2)-(x^2+2x-1)$: el menys canvia el signe de tots els termes de $P(x)$. Després agrupa per graus."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgc3VtYXQgJFAoeCkkIGVuIGxsb2MgZGUgcmVzdGFyLWxvOiBzaSAkUCh4KStRKHgpPVIoeCkkLCBhbGVzaG9yZXMgJFEoeCk9Uih4KS1QKHgpJC4iLCAiSGFzIHJlc3RhdCBlbiBsJ29yZHJlIGVxdWl2b2NhdDogw6lzICRSKHgpLVAoeCkkLCBubyAkUCh4KS1SKHgpJC4iLCAiIiwgIkhhcyBjYW52aWF0IGVsIHNpZ25lIGRlbCB0ZXJtZSBpbmRlcGVuZGVudCBkZSAkUCh4KSQ6IMOpcyAkLTEkLCBubyAkKzEkLiJdLCAiZXJyIjogWyJQQVJFTlRFU0lfTk9fRElTVFJJQlVJVF9QT0xJIiwgIk9SRFJFX1JFU1RBIiwgIiIsICJTSUdORV9URVJNRV9JTkRFUEVOREVOVCJdLCAicmVzIjogWyIkUSh4KT1SKHgpLVAoeCk9eF57M30tMnheezJ9LTJ4KzEkIl19"
  },
  {
   "id": "64a",
   "ex": 64,
   "ap": "a",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Donats els polinomis $P(x)=2x^5-3x^4+7x^3-2x^2+3x-6$, $Q(x)=3x^4-2x^3+5x^2-7x-1$, $R(x)=3x^2-x+1$ i $S(x)=2x+3$, calcula.",
   "enunciat": "$[P(x)-Q(x)]\\cdot S(x)$",
   "opcions": [
    "$4x^{6}-6x^{5}+13x^{3}-x^{2}+20x-15$",
    "$4x^{6}-12x^{5}+18x^{4}-14x^{3}+20x^{2}-10x$",
    "$6x^{5}-18x^{4}+27x^{3}-21x^{2}+30x-15$",
    "$-4x^{6}+6x^{5}-13x^{3}+x^{2}-20x+15$"
   ],
   "pistes": [
    "Multiplica cada terme de $[P(x)-Q(x)]$ per CADA terme de $S(x)=2x+3$: pel $2x$ i pel $3$.",
    "Un cop distribuït, agrupa els termes del mateix grau i suma'ls."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiTm9tw6lzIGhhcyBtdWx0aXBsaWNhdCBwZWwgdGVybWUgJDJ4JCBkZSAkUyh4KSQ6IGNhbCBtdWx0aXBsaWNhciB0YW1iw6kgcGVsIHRlcm1lICQzJC4iLCAiTm9tw6lzIGhhcyBtdWx0aXBsaWNhdCBwZWwgdGVybWUgJDMkIGRlICRTKHgpJDogY2FsIG11bHRpcGxpY2FyIHRhbWLDqSBwZWwgdGVybWUgJDJ4JC4iLCAiRWwgcmVzdWx0YXQgdMOpIHRvdHMgZWxzIHNpZ25lcyBjYW52aWF0czogcmV2aXNhIGVscyBzaWduZXMgZGUgJFtQKHgpLVEoeCldJCBhYmFucyBkZSBtdWx0aXBsaWNhci4iXSwgImVyciI6IFsiIiwgIkRJU1RSSUJVQ0lPX0lOQ09NUExFVEEiLCAiRElTVFJJQlVDSU9fSU5DT01QTEVUQSIsICJTSUdORV9URVJNRV9JTkRFUEVOREVOVCJdLCAicmVzIjogWyIkW1AoeCktUSh4KV1cXGNkb3QgUyh4KT00eF57Nn0tNnheezV9KzEzeF57M30teF57Mn0rMjB4LTE1JCJdfQ=="
  },
  {
   "id": "64b",
   "ex": 64,
   "ap": "b",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Donats els polinomis $P(x)=2x^5-3x^4+7x^3-2x^2+3x-6$, $Q(x)=3x^4-2x^3+5x^2-7x-1$, $R(x)=3x^2-x+1$ i $S(x)=2x+3$, calcula.",
   "enunciat": "$[R(x)-Q(x)]\\cdot S(x)$",
   "opcions": [
    "$-9x^{4}+6x^{3}-6x^{2}+18x+6$",
    "$6x^{5}+5x^{4}-2x^{3}-6x^{2}-22x-6$",
    "$-6x^{5}+4x^{4}-4x^{3}+12x^{2}+4x$",
    "$-6x^{5}-5x^{4}+2x^{3}+6x^{2}+22x+6$"
   ],
   "pistes": [
    "Multiplica cada terme de $[R(x)-Q(x)]$ per CADA terme de $S(x)=2x+3$: pel $2x$ i pel $3$.",
    "Un cop distribuït, agrupa els termes del mateix grau i suma'ls."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJOb23DqXMgaGFzIG11bHRpcGxpY2F0IHBlbCB0ZXJtZSAkMyQgZGUgJFMoeCkkOiBjYWwgbXVsdGlwbGljYXIgdGFtYsOpIHBlbCB0ZXJtZSAkMngkLiIsICJFbCByZXN1bHRhdCB0w6kgdG90cyBlbHMgc2lnbmVzIGNhbnZpYXRzOiByZXZpc2EgZWxzIHNpZ25lcyBkZSAkW1IoeCktUSh4KV0kIGFiYW5zIGRlIG11bHRpcGxpY2FyLiIsICJOb23DqXMgaGFzIG11bHRpcGxpY2F0IHBlbCB0ZXJtZSAkMngkIGRlICRTKHgpJDogY2FsIG11bHRpcGxpY2FyIHRhbWLDqSBwZWwgdGVybWUgJDMkLiIsICIiXSwgImVyciI6IFsiRElTVFJJQlVDSU9fSU5DT01QTEVUQSIsICJTSUdORV9URVJNRV9JTkRFUEVOREVOVCIsICJESVNUUklCVUNJT19JTkNPTVBMRVRBIiwgIiJdLCAicmVzIjogWyIkW1IoeCktUSh4KV1cXGNkb3QgUyh4KT0tNnheezV9LTV4Xns0fSsyeF57M30rNnheezJ9KzIyeCs2JCJdfQ=="
  },
  {
   "id": "64c",
   "ex": 64,
   "ap": "c",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Donats els polinomis $P(x)=2x^5-3x^4+7x^3-2x^2+3x-6$, $Q(x)=3x^4-2x^3+5x^2-7x-1$, $R(x)=3x^2-x+1$ i $S(x)=2x+3$, calcula.",
   "enunciat": "$[P(x)+Q(x)+R(x)]\\cdot S(x)$",
   "opcions": [
    "$4x^{6}+6x^{5}+10x^{4}+27x^{3}+8x^{2}-27x-18$",
    "$4x^{6}+10x^{4}+12x^{3}-10x^{2}-12x$",
    "$-4x^{6}-6x^{5}-10x^{4}-27x^{3}-8x^{2}+27x+18$",
    "$6x^{5}+15x^{3}+18x^{2}-15x-18$"
   ],
   "pistes": [
    "Multiplica cada terme de $[P(x)+Q(x)+R(x)]$ per CADA terme de $S(x)=2x+3$: pel $2x$ i pel $3$.",
    "Un cop distribuït, agrupa els termes del mateix grau i suma'ls."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiTm9tw6lzIGhhcyBtdWx0aXBsaWNhdCBwZWwgdGVybWUgJDJ4JCBkZSAkUyh4KSQ6IGNhbCBtdWx0aXBsaWNhciB0YW1iw6kgcGVsIHRlcm1lICQzJC4iLCAiRWwgcmVzdWx0YXQgdMOpIHRvdHMgZWxzIHNpZ25lcyBjYW52aWF0czogcmV2aXNhIGVscyBzaWduZXMgZGUgJFtQKHgpK1EoeCkrUih4KV0kIGFiYW5zIGRlIG11bHRpcGxpY2FyLiIsICJOb23DqXMgaGFzIG11bHRpcGxpY2F0IHBlbCB0ZXJtZSAkMyQgZGUgJFMoeCkkOiBjYWwgbXVsdGlwbGljYXIgdGFtYsOpIHBlbCB0ZXJtZSAkMngkLiJdLCAiZXJyIjogWyIiLCAiRElTVFJJQlVDSU9fSU5DT01QTEVUQSIsICJTSUdORV9URVJNRV9JTkRFUEVOREVOVCIsICJESVNUUklCVUNJT19JTkNPTVBMRVRBIl0sICJyZXMiOiBbIiRbUCh4KStRKHgpK1IoeCldXFxjZG90IFMoeCk9NHheezZ9KzZ4Xns1fSsxMHheezR9KzI3eF57M30rOHheezJ9LTI3eC0xOCQiXX0="
  },
  {
   "id": "64d",
   "ex": 64,
   "ap": "d",
   "bloc": "operacions",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Donats els polinomis $P(x)=2x^5-3x^4+7x^3-2x^2+3x-6$, $Q(x)=3x^4-2x^3+5x^2-7x-1$, $R(x)=3x^2-x+1$ i $S(x)=2x+3$, calcula.",
   "enunciat": "$[P(x)+Q(x)-R(x)]\\cdot S(x)$",
   "opcions": [
    "$-4x^{6}-6x^{5}-10x^{4}-15x^{3}+6x^{2}+25x+24$",
    "$6x^{5}+15x^{3}-9x-24$",
    "$4x^{6}+10x^{4}-6x^{2}-16x$",
    "$4x^{6}+6x^{5}+10x^{4}+15x^{3}-6x^{2}-25x-24$"
   ],
   "pistes": [
    "Multiplica cada terme de $[P(x)+Q(x)-R(x)]$ per CADA terme de $S(x)=2x+3$: pel $2x$ i pel $3$.",
    "Un cop distribuït, agrupa els termes del mateix grau i suma'ls."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbCByZXN1bHRhdCB0w6kgdG90cyBlbHMgc2lnbmVzIGNhbnZpYXRzOiByZXZpc2EgZWxzIHNpZ25lcyBkZSAkW1AoeCkrUSh4KS1SKHgpXSQgYWJhbnMgZGUgbXVsdGlwbGljYXIuIiwgIk5vbcOpcyBoYXMgbXVsdGlwbGljYXQgcGVsIHRlcm1lICQzJCBkZSAkUyh4KSQ6IGNhbCBtdWx0aXBsaWNhciB0YW1iw6kgcGVsIHRlcm1lICQyeCQuIiwgIk5vbcOpcyBoYXMgbXVsdGlwbGljYXQgcGVsIHRlcm1lICQyeCQgZGUgJFMoeCkkOiBjYWwgbXVsdGlwbGljYXIgdGFtYsOpIHBlbCB0ZXJtZSAkMyQuIiwgIiJdLCAiZXJyIjogWyJTSUdORV9URVJNRV9JTkRFUEVOREVOVCIsICJESVNUUklCVUNJT19JTkNPTVBMRVRBIiwgIkRJU1RSSUJVQ0lPX0lOQ09NUExFVEEiLCAiIl0sICJyZXMiOiBbIiRbUCh4KStRKHgpLVIoeCldXFxjZG90IFMoeCk9NHheezZ9KzZ4Xns1fSsxMHheezR9KzE1eF57M30tNnheezJ9LTI1eC0yNCQiXX0="
  },
  {
   "id": "329a",
   "ex": 329,
   "ap": "a",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Fes la divisió.",
   "enunciat": "$6x^3:2x$",
   "opcions": [
    "$3x^4$",
    "$4x^2$",
    "$3x^3$",
    "$3x^2$"
   ],
   "pistes": [
    "Divideix els coeficients i resta els exponents.",
    "$6:2=3$ i $x^3:x=x^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbiBkaXZpZGlyLCBlbHMgZXhwb25lbnRzIGVzIFJFU1RFTjogJDMtMT0yJC4iLCAiSGFzIHJlc3RhdCBlbHMgY29lZmljaWVudHMgKCQ2LTIkKS4gRWxzIGNvZWZpY2llbnRzIGVzIGRpdmlkZWl4ZW46ICQ2OjI9MyQuIEVscyBxdWUgZXMgcmVzdGVuIHPDs24gZWxzIGV4cG9uZW50cy4iLCAiRWxzIGNvZWZpY2llbnRzIHZhbiBiw6kgKCQ2OjI9MyQpLCBwZXLDsiBlbHMgZXhwb25lbnRzIHRhbWLDqSBlcyByZXN0ZW46ICR4XjM6eF4xPXheezMtMX09eF4yJC4iLCAiIl0sICJlcnIiOiBbIkVYUE9ORU5UU19TVU1BVFNfUVVPQ0lFTlQiLCAiQ09FRklDSUVOVF9NQUxfVFJJQVQiLCAiRVhQT05FTlRfU0VOU0VfREVTUExBQ0FSIiwgIiJdLCAicmVzIjogWyIkNnheMzoyeD1cXGRmcmFjezZ9ezJ9XFwseF57My0xfT0zeF4yJCJdfQ=="
  },
  {
   "id": "329b",
   "ex": 329,
   "ap": "b",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Fes la divisió.",
   "enunciat": "$(x^4+x^3):x^2$",
   "opcions": [
    "$x^2+x$",
    "$x^2+x^3$",
    "$x^2$",
    "$x^6+x^5$"
   ],
   "pistes": [
    "Divideix cada terme del numerador pel monomi.",
    "$x^4:x^2=x^2$ i $x^3:x^2=x$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiQWwgc2Vnb24gdGVybWUgbm8gaGFzIHJlc3RhdCBsJ2V4cG9uZW50OiAkeF4zOnheMj14JC4iLCAiSGFzIGRpdmlkaXQgbm9tw6lzIGVsIHByaW1lciB0ZXJtZS4gQ2FkYSB0ZXJtZSBkZWwgZGl2aWRlbmQgcydoYSBkZSBkaXZpZGlyIHBlbCBtb25vbWkuIiwgIkVuIGRpdmlkaXIsIGVscyBleHBvbmVudHMgZXMgcmVzdGVuOiAkNC0yPTIkIGkgJDMtMj0xJC4iXSwgImVyciI6IFsiIiwgIkVYUE9ORU5UX1NFTlNFX0RFU1BMQUNBUiIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIkVYUE9ORU5UU19TVU1BVFNfUVVPQ0lFTlQiXSwgInJlcyI6IFsiJCh4XjQreF4zKTp4XjI9XFxkZnJhY3t4XjR9e3heMn0rXFxkZnJhY3t4XjN9e3heMn09eF4yK3gkIl19"
  },
  {
   "id": "330a",
   "ex": 330,
   "ap": "a",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Fent servir el teorema del residu, troba quant val el residu d'aquesta divisió.",
   "enunciat": "$(x^2-3x+2):(x-1)$",
   "opcions": [
    "$1$",
    "$0$",
    "$2$",
    "$6$"
   ],
   "pistes": [
    "El divisor és $x-1$: el valor que s'ha de substituir és $a=1$.",
    "Calcula $P(1)=1^2-3\\cdot 1+2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJMJyQxJCDDqXMgZWwgdmFsb3IgZGUgJGEkLCBubyBlbCByZXNpZHUuIEVsIHJlc2lkdSDDqXMgJFAoMSkkLiIsICIiLCAiSGFzIGRvbmF0IGVsIHRlcm1lIGluZGVwZW5kZW50IGRlbCBwb2xpbm9taSBzZW5zZSBhdmFsdWFyLWxvLiIsICJIYXMgYXZhbHVhdCBhICR4PS0xJC4gRWwgZGl2aXNvciDDqXMgJHgtMSQsIG8gc2lndWkgJGE9KzEkLiBBIGxhIHJlZ2xhIGRlIFJ1ZmZpbmkgZXMgZmEgc2VydmlyIGwnb3Bvc2F0IGRlbCB0ZXJtZSBpbmRlcGVuZGVudCBkZWwgZGl2aXNvcjogc2kgZWwgZGl2aXNvciDDqXMgJHgtYSQsIGVzIGJhaXhhIG11bHRpcGxpY2FudCBwZXIgJGEkLCBubyBwZXIgJC1hJC4iXSwgImVyciI6IFsiUlVGRklOSV9SRVNJRFVfQ09NX1FVT0NJRU5UIiwgIiIsICJURVJNRV9JTkRFUEVOREVOVF9JR05PUkFUIiwgIlJVRkZJTklfU0lHTkVfQVJSRUwiXSwgInJlcyI6IFsiJFAoMSk9MS0zKzI9MCQ7IGVsIHJlc2lkdSDDqXMgJDAkLCBvIHNpZ3VpIHF1ZSBsYSBkaXZpc2nDsyDDqXMgZXhhY3RhIl19"
  },
  {
   "id": "330b",
   "ex": 330,
   "ap": "b",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Fent servir el teorema del residu, troba quant val el residu d'aquesta divisió.",
   "enunciat": "$(x^3+1):(x+1)$",
   "opcions": [
    "$1$",
    "$2$",
    "$0$",
    "$-1$"
   ],
   "pistes": [
    "$x+1$ es llegeix com $x-(-1)$: el valor a substituir és $-1$.",
    "Calcula $P(-1)=(-1)^3+1$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgZG9uYXQgZWwgdGVybWUgaW5kZXBlbmRlbnQgc2Vuc2UgYXZhbHVhci4iLCAiSGFzIGF2YWx1YXQgYSAkeD0xJC4gRWwgZGl2aXNvciDDqXMgJHgrMSQsIHF1ZSDDqXMgJHgtKC0xKSQ6ICRhPS0xJC4gQSBsYSByZWdsYSBkZSBSdWZmaW5pIGVzIGZhIHNlcnZpciBsJ29wb3NhdCBkZWwgdGVybWUgaW5kZXBlbmRlbnQgZGVsIGRpdmlzb3I6IHNpIGVsIGRpdmlzb3Igw6lzICR4LWEkLCBlcyBiYWl4YSBtdWx0aXBsaWNhbnQgcGVyICRhJCwgbm8gcGVyICQtYSQuIiwgIiIsICJFbCAkLTEkIMOpcyBlbCB2YWxvciBkZSAkYSQsIG5vIGVsIHJlc2lkdTogZWwgcmVzaWR1IMOpcyAkUCgtMSkkLiJdLCAiZXJyIjogWyJURVJNRV9JTkRFUEVOREVOVF9JR05PUkFUIiwgIlJVRkZJTklfU0lHTkVfQVJSRUwiLCAiIiwgIlJVRkZJTklfU0lHTkVfQVJSRUwiXSwgInJlcyI6IFsiJFAoLTEpPSgtMSleMysxPS0xKzE9MCQ7IGxhIGRpdmlzacOzIMOpcyBleGFjdGEiXX0="
  },
  {
   "id": "330c",
   "ex": 330,
   "ap": "c",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Fent servir el teorema del residu, troba quant val el residu d'aquesta divisió.",
   "enunciat": "$(x^2+x+5):(x-2)$",
   "opcions": [
    "$11$",
    "$5$",
    "$7$",
    "$0$"
   ],
   "pistes": [
    "El divisor és $x-2$: substitueix $x=2$.",
    "$P(2)=2^2+2+5$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIGRvbmF0IGVsIHRlcm1lIGluZGVwZW5kZW50IHNlbnNlIGF2YWx1YXItaGkgcmVzLiIsICJIYXMgYXZhbHVhdCBhICR4PS0yJDogJDQtMis1PTckLiBFbCBkaXZpc29yIMOpcyAkeC0yJCwgbyBzaWd1aSAkYT0rMiQuIEEgbGEgcmVnbGEgZGUgUnVmZmluaSBlcyBmYSBzZXJ2aXIgbCdvcG9zYXQgZGVsIHRlcm1lIGluZGVwZW5kZW50IGRlbCBkaXZpc29yOiBzaSBlbCBkaXZpc29yIMOpcyAkeC1hJCwgZXMgYmFpeGEgbXVsdGlwbGljYW50IHBlciAkYSQsIG5vIHBlciAkLWEkLiIsICJObyB0b3RlcyBsZXMgZGl2aXNpb25zIHPDs24gZXhhY3RlczogYXF1w60gZWwgcmVzaWR1IG5vIMOpcyB6ZXJvLiBDYWxjdWxhICRQKDIpJCBpIGNvbXByb3ZhLWhvLiJdLCAiZXJyIjogWyIiLCAiVEVSTUVfSU5ERVBFTkRFTlRfSUdOT1JBVCIsICJSVUZGSU5JX1NJR05FX0FSUkVMIiwgIlJVRkZJTklfUkVTSURVX0NPTV9RVU9DSUVOVCJdLCAicmVzIjogWyIkUCgyKT00KzIrNT0xMSQ7IGVsIHJlc2lkdSDDqXMgJDExJCJdfQ=="
  },
  {
   "id": "331a",
   "ex": 331,
   "ap": "a",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Aplica la regla de Ruffini i digues quin és el polinomi quocient d'aquesta divisió.",
   "enunciat": "$(x^2-3x+2):(x-1)$",
   "opcions": [
    "$x^2-2x$",
    "$x-4$",
    "$x-2$",
    "$x-3$"
   ],
   "pistes": [
    "Posa els coeficients $1$, $-3$, $2$ a la fila de dalt i, a l'esquerra, l'arrel del divisor: amb $x-1$, és $1$.",
    "Baixa el primer coeficient, multiplica'l per l'arrel i suma'l al següent: $-3+1\\cdot1$. Els números de baix, menys l'últim, són els coeficients del quocient."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCBxdW9jaWVudCB0w6kgdW4gZ3JhdSBtZW55cyBxdWUgZWwgZGl2aWRlbmQ6IGRlIGdyYXUgJDIkIGVzIHBhc3NhIGEgZ3JhdSAkMSQuIiwgIkhhcyBmZXQgc2VydmlyIGwnYXJyZWwgJC0xJC4gQW1iIGVsIGRpdmlzb3IgJHgtMSQsIGwnYXJyZWwgw6lzICQxJC4iLCAiIiwgIkhhcyBjb3BpYXQgZWwgY29lZmljaWVudCAkLTMkIGRlbCBkaXZpZGVuZC4gQSBSdWZmaW5pLCBlbCBzZWdvbiBjb2VmaWNpZW50IGRlbCBxdW9jaWVudCDDqXMgJC0zKzE9LTIkLiJdLCAiZXJyIjogWyJSVUZGSU5JX1FVT0NJRU5UX0dSQVUiLCAiUlVGRklOSV9TSUdORV9BUlJFTCIsICIiLCAiUlVGRklOSV9QQVNfTUFMIl0sICJyZXMiOiBbIlJ1ZmZpbmkgYW1iICRhPTEkOiAkMSQsICQtMysxPS0yJCwgJDIrKC0yKT0wJC4gUXVvY2llbnQgJHgtMiQgaSByZXNpZHUgJDAkLiJdfQ=="
  },
  {
   "id": "65a",
   "ex": 65,
   "ap": "a",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Divideix.",
   "enunciat": "$(7x^5+4x^4+3x^3-5x^2+2x-1):(x^2+x)$",
   "opcions": [
    "$\\text{quocient: }7x^{3}-3x^{2}+6x-11\\text{; residu: }-13x+1$",
    "$\\text{quocient: }7x^{3}-3x^{2}+5x-11\\text{; residu: }13x-1$",
    "$\\text{quocient: }7x^{3}-3x^{2}+6x-10\\text{; residu: }13x-1$",
    "$\\text{quocient: }7x^{3}-3x^{2}+6x-11\\text{; residu: }13x-1$"
   ],
   "pistes": [
    "Divideix pas a pas: el primer terme del quocient surt de dividir $7x^5$ entre $x^2$.",
    "Continua restant i baixant termes fins que el residu tingui grau menor que el divisor (grau $2$)."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbCByZXNpZHUgdMOpIGVsIHNpZ25lIGNhbnZpYXQ6IHJldmlzYSBsJ8O6bHRpbSBwYXMgZGUgbGEgZGl2aXNpw7MuIiwgIkVsIHF1b2NpZW50IG5vIMOpcyBjb3JyZWN0ZTogcmV2aXNhIGVsIHRlcm1lIGRlIGdyYXUgJDEkLiIsICJFbCBxdW9jaWVudCBubyDDqXMgY29ycmVjdGU6IHJldmlzYSBlbCB0ZXJtZSBpbmRlcGVuZGVudCBkZWwgcXVvY2llbnQsIHNvYnJhIHVuICQrMSQuIiwgIiJdLCAiZXJyIjogWyJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyIsICJHUkFVU19NQUxfQUdSVVBBVFMiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiXSwgInJlcyI6IFsiUXVvY2llbnQgJDd4XnszfS0zeF57Mn0rNngtMTEkIGkgcmVzaWR1ICQxM3gtMSQiXX0="
  },
  {
   "id": "65b",
   "ex": 65,
   "ap": "b",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Divideix.",
   "enunciat": "$(x^4-2x^3+x^2-x+3):(x^2+x+1)$",
   "opcions": [
    "$\\text{quocient: }x^{2}-2x+3\\text{; residu: }-x$",
    "$\\text{quocient: }x^{2}-3x+3\\text{; residu: }x$",
    "$\\text{quocient: }x^{2}-3x+3\\text{; residu: }-x$",
    "$\\text{quocient: }x^{2}-3x+3\\text{; residu: }0$"
   ],
   "pistes": [
    "Divideix pas a pas: el primer terme del quocient surt de dividir $x^4$ entre $x^2$.",
    "Continua fins que el residu tingui grau menor que el divisor (grau $2$)."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCBxdW9jaWVudCBubyDDqXMgY29ycmVjdGU6IHJldmlzYSBlbCB0ZXJtZSBkZWwgbWlnLiIsICJFbCByZXNpZHUgdMOpIGVsIHNpZ25lIGNhbnZpYXQ6IHJldmlzYSBsJ8O6bHRpbSBwYXMgZGUgbGEgZGl2aXNpw7MuIiwgIiIsICJFbCByZXNpZHUgbm8gw6lzICQwJDogYXF1ZXN0YSBkaXZpc2nDsyBubyDDqXMgZXhhY3RhLiJdLCAiZXJyIjogWyJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIiwgIiIsICJSVUZGSU5JX1JFU0lEVV9DT01fUVVPQ0lFTlQiXSwgInJlcyI6IFsiUXVvY2llbnQgJHheezJ9LTN4KzMkIGkgcmVzaWR1ICQteCQiXX0="
  },
  {
   "id": "66a",
   "ex": 66,
   "ap": "a",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula, aplicant la regla de Ruffini.",
   "enunciat": "$(x^5-x^3+x^2-x^4+3x-7):(x-2)$",
   "opcions": [
    "$\\text{quocient: }x^{4}+x^{3}+x^{2}+3x+9\\text{; residu: }11$",
    "$\\text{quocient: }x^{4}-3x^{3}+5x^{2}-9x+21\\text{; residu: }-49$",
    "$\\text{quocient: }x^{5}+x^{4}+x^{3}+3x^{2}+9x\\text{; residu: }11$",
    "$\\text{quocient: }x^{4}+x^{3}+x^{2}+3x+9\\text{; residu: }-11$"
   ],
   "pistes": [
    "Escriu els coeficients del dividend (amb un $0$ als graus que no hi surten) i aplica Ruffini amb l'arrel $2$.",
    "Baixa el primer coeficient, multiplica'l per $2$ i suma'l al següent; repeteix fins al final. L'últim número és el residu."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiU2kgZWwgZGl2aXNvciDDqXMgJHgtMiQsIGwnYXJyZWwgYW1iIHF1w6ggZXMgbXVsdGlwbGljYSBhIFJ1ZmZpbmkgw6lzICQyJCwgbm8gJC0yJC4iLCAiRWwgcXVvY2llbnQgdMOpIHVuIGdyYXUgZGUgbcOpczogZW4gZGl2aWRpciBwZXIgJHgtMiQgKGdyYXUgJDEkKSwgZWwgcXVvY2llbnQgaGEgZGUgdGVuaXIgdW4gZ3JhdSBtZW55cyBxdWUgZWwgZGl2aWRlbmQuIiwgIkVsIHJlc2lkdSB0w6kgZWwgc2lnbmUgY2FudmlhdDogcmV2aXNhIGwnw7psdGltYSBzdW1hIGRlIGxhIHRhdWxhLiJdLCAiZXJyIjogWyIiLCAiUlVGRklOSV9TSUdORV9BUlJFTCIsICJSVUZGSU5JX1FVT0NJRU5UX0dSQVUiLCAiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiXSwgInJlcyI6IFsiUXVvY2llbnQgJHheezR9K3heezN9K3heezJ9KzN4KzkkIGkgcmVzaWR1ICQxMSQiXX0="
  },
  {
   "id": "66b",
   "ex": 66,
   "ap": "b",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula, aplicant la regla de Ruffini.",
   "enunciat": "$(x^4+2x^2-x-3):(x+1)$",
   "opcions": [
    "$\\text{quocient: }x^{4}-x^{3}+3x^{2}-4x\\text{; residu: }1$",
    "$\\text{quocient: }x^{3}-x^{2}+3x-4\\text{; residu: }-1$",
    "$\\text{quocient: }x^{3}+x^{2}+3x+2\\text{; residu: }-1$",
    "$\\text{quocient: }x^{3}-x^{2}+3x-4\\text{; residu: }1$"
   ],
   "pistes": [
    "Escriu els coeficients del dividend (amb un $0$ als graus que no hi surten) i aplica Ruffini amb l'arrel $-1$.",
    "Baixa el primer coeficient, multiplica'l per $-1$ i suma'l al següent; repeteix fins al final. L'últim número és el residu."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbCBxdW9jaWVudCB0w6kgdW4gZ3JhdSBkZSBtw6lzOiBlbiBkaXZpZGlyIHBlciAkeCsxJCAoZ3JhdSAkMSQpLCBlbCBxdW9jaWVudCBoYSBkZSB0ZW5pciB1biBncmF1IG1lbnlzIHF1ZSBlbCBkaXZpZGVuZC4iLCAiRWwgcmVzaWR1IHTDqSBlbCBzaWduZSBjYW52aWF0OiByZXZpc2EgbCfDumx0aW1hIHN1bWEgZGUgbGEgdGF1bGEuIiwgIlNpIGVsIGRpdmlzb3Igw6lzICR4KzEkLCBsJ2FycmVsIGFtYiBxdcOoIGVzIG11bHRpcGxpY2EgYSBSdWZmaW5pIMOpcyAkLTEkLCBubyAkMSQuIiwgIiJdLCAiZXJyIjogWyJSVUZGSU5JX1FVT0NJRU5UX0dSQVUiLCAiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiLCAiUlVGRklOSV9TSUdORV9BUlJFTCIsICIiXSwgInJlcyI6IFsiUXVvY2llbnQgJHheezN9LXheezJ9KzN4LTQkIGkgcmVzaWR1ICQxJCJdfQ=="
  },
  {
   "id": "66c",
   "ex": 66,
   "ap": "c",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula, aplicant la regla de Ruffini.",
   "enunciat": "$(2x^4-x^3+x+3):(x-3)$",
   "opcions": [
    "$\\text{quocient: }2x^{3}+5x^{2}+15x+46\\text{; residu: }-141$",
    "$\\text{quocient: }2x^{4}+5x^{3}+15x^{2}+46x\\text{; residu: }141$",
    "$\\text{quocient: }2x^{3}-7x^{2}+21x-62\\text{; residu: }189$",
    "$\\text{quocient: }2x^{3}+5x^{2}+15x+46\\text{; residu: }141$"
   ],
   "pistes": [
    "Escriu els coeficients del dividend (amb un $0$ als graus que no hi surten) i aplica Ruffini amb l'arrel $3$.",
    "Baixa el primer coeficient, multiplica'l per $3$ i suma'l al següent; repeteix fins al final. L'últim número és el residu."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbCByZXNpZHUgdMOpIGVsIHNpZ25lIGNhbnZpYXQ6IHJldmlzYSBsJ8O6bHRpbWEgc3VtYSBkZSBsYSB0YXVsYS4iLCAiRWwgcXVvY2llbnQgdMOpIHVuIGdyYXUgZGUgbcOpczogZW4gZGl2aWRpciBwZXIgJHgtMyQgKGdyYXUgJDEkKSwgZWwgcXVvY2llbnQgaGEgZGUgdGVuaXIgdW4gZ3JhdSBtZW55cyBxdWUgZWwgZGl2aWRlbmQuIiwgIlNpIGVsIGRpdmlzb3Igw6lzICR4LTMkLCBsJ2FycmVsIGFtYiBxdcOoIGVzIG11bHRpcGxpY2EgYSBSdWZmaW5pIMOpcyAkMyQsIG5vICQtMyQuIiwgIiJdLCAiZXJyIjogWyJESVZJU0lPX1FVT0NJRU5UX1JFU0lEVV9DQU5WSUFUUyIsICJSVUZGSU5JX1FVT0NJRU5UX0dSQVUiLCAiUlVGRklOSV9TSUdORV9BUlJFTCIsICIiXSwgInJlcyI6IFsiUXVvY2llbnQgJDJ4XnszfSs1eF57Mn0rMTV4KzQ2JCBpIHJlc2lkdSAkMTQxJCJdfQ=="
  },
  {
   "id": "66d",
   "ex": 66,
   "ap": "d",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula, aplicant la regla de Ruffini.",
   "enunciat": "$(x^3-8x+x^2-7):(x+2)$",
   "opcions": [
    "$\\text{quocient: }x^{2}-x-6\\text{; residu: }5$",
    "$\\text{quocient: }x^{3}-x^{2}-6x\\text{; residu: }5$",
    "$\\text{quocient: }x^{2}-x-6\\text{; residu: }-5$",
    "$\\text{quocient: }x^{2}+3x-2\\text{; residu: }-11$"
   ],
   "pistes": [
    "Escriu els coeficients del dividend (amb un $0$ als graus que no hi surten) i aplica Ruffini amb l'arrel $-2$.",
    "Baixa el primer coeficient, multiplica'l per $-2$ i suma'l al següent; repeteix fins al final. L'últim número és el residu."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWwgcXVvY2llbnQgdMOpIHVuIGdyYXUgZGUgbcOpczogZW4gZGl2aWRpciBwZXIgJHgrMiQgKGdyYXUgJDEkKSwgZWwgcXVvY2llbnQgaGEgZGUgdGVuaXIgdW4gZ3JhdSBtZW55cyBxdWUgZWwgZGl2aWRlbmQuIiwgIkVsIHJlc2lkdSB0w6kgZWwgc2lnbmUgY2FudmlhdDogcmV2aXNhIGwnw7psdGltYSBzdW1hIGRlIGxhIHRhdWxhLiIsICJTaSBlbCBkaXZpc29yIMOpcyAkeCsyJCwgbCdhcnJlbCBhbWIgcXXDqCBlcyBtdWx0aXBsaWNhIGEgUnVmZmluaSDDqXMgJC0yJCwgbm8gJDIkLiJdLCAiZXJyIjogWyIiLCAiUlVGRklOSV9RVU9DSUVOVF9HUkFVIiwgIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIiwgIlJVRkZJTklfU0lHTkVfQVJSRUwiXSwgInJlcyI6IFsiUXVvY2llbnQgJHheezJ9LXgtNiQgaSByZXNpZHUgJDUkIl19"
  },
  {
   "id": "66e",
   "ex": 66,
   "ap": "e",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula, aplicant la regla de Ruffini.",
   "enunciat": "$(x^3-4x^2+6x-9):(x+4)$",
   "opcions": [
    "$\\text{quocient: }x^{2}-8x+38\\text{; residu: }-161$",
    "$\\text{quocient: }x^{3}-8x^{2}+38x\\text{; residu: }-161$",
    "$\\text{quocient: }x^{2}+6\\text{; residu: }15$",
    "$\\text{quocient: }x^{2}-8x+38\\text{; residu: }161$"
   ],
   "pistes": [
    "Escriu els coeficients del dividend (amb un $0$ als graus que no hi surten) i aplica Ruffini amb l'arrel $-4$.",
    "Baixa el primer coeficient, multiplica'l per $-4$ i suma'l al següent; repeteix fins al final. L'últim número és el residu."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWwgcXVvY2llbnQgdMOpIHVuIGdyYXUgZGUgbcOpczogZW4gZGl2aWRpciBwZXIgJHgrNCQgKGdyYXUgJDEkKSwgZWwgcXVvY2llbnQgaGEgZGUgdGVuaXIgdW4gZ3JhdSBtZW55cyBxdWUgZWwgZGl2aWRlbmQuIiwgIlNpIGVsIGRpdmlzb3Igw6lzICR4KzQkLCBsJ2FycmVsIGFtYiBxdcOoIGVzIG11bHRpcGxpY2EgYSBSdWZmaW5pIMOpcyAkLTQkLCBubyAkNCQuIiwgIkVsIHJlc2lkdSB0w6kgZWwgc2lnbmUgY2FudmlhdDogcmV2aXNhIGwnw7psdGltYSBzdW1hIGRlIGxhIHRhdWxhLiJdLCAiZXJyIjogWyIiLCAiUlVGRklOSV9RVU9DSUVOVF9HUkFVIiwgIlJVRkZJTklfU0lHTkVfQVJSRUwiLCAiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiXSwgInJlcyI6IFsiUXVvY2llbnQgJHheezJ9LTh4KzM4JCBpIHJlc2lkdSAkLTE2MSQiXX0="
  },
  {
   "id": "68a",
   "ex": 68,
   "ap": "a",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula el quocient i el residu de les divisions de polinomis següents.",
   "enunciat": "$(7x^4-2x+x^3):(x-3)$",
   "opcions": [
    "$\\text{quocient: }7x^{3}+22x^{2}+66x+196\\text{; residu: }588$",
    "$\\text{quocient: }7x^{3}+22x^{2}+66x+196\\text{; residu: }-588$",
    "$\\text{quocient: }7x^{3}+22x^{2}+65x+196\\text{; residu: }588$",
    "$\\text{quocient: }7x^{3}-20x^{2}+60x-182\\text{; residu: }546$"
   ],
   "pistes": [
    "Ordena primer el dividend: $x^4$, $x^3$, $x^2$ (que no hi surt, coeficient $0$), $x$ i terme independent.",
    "Aplica Ruffini amb l'arrel $3$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWwgcmVzaWR1IHTDqSBlbCBzaWduZSBjYW52aWF0LiIsICJSZXZpc2EgZWwgdGVybWUgZGUgZ3JhdSAkMSQgZGVsIHF1b2NpZW50LiIsICJTaSBlbCBkaXZpc29yIMOpcyAkeC0zJCwgbCdhcnJlbCBwZXIgUnVmZmluaSDDqXMgJDMkLCBubyAkLTMkLiJdLCAiZXJyIjogWyIiLCAiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICJSVUZGSU5JX1NJR05FX0FSUkVMIl0sICJyZXMiOiBbIlF1b2NpZW50ICQ3eF57M30rMjJ4XnsyfSs2NngrMTk2JCBpIHJlc2lkdSAkNTg4JCJdfQ=="
  },
  {
   "id": "68b",
   "ex": 68,
   "ap": "b",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula el quocient i el residu de les divisions de polinomis següents.",
   "enunciat": "$(-3-x^5):(x+2)$",
   "opcions": [
    "$\\text{quocient: }-x^{5}+2x^{4}-4x^{3}+8x^{2}-16x\\text{; residu: }29$",
    "$\\text{quocient: }-x^{4}+2x^{3}-4x^{2}+8x-16\\text{; residu: }29$",
    "$\\text{quocient: }-x^{4}-2x^{3}-4x^{2}-8x-16\\text{; residu: }-35$",
    "$\\text{quocient: }-x^{4}+2x^{3}-4x^{2}+8x-16\\text{; residu: }-29$"
   ],
   "pistes": [
    "El dividend $-3-x^5$ té molts coeficients $0$ (no hi ha termes en $x^4$, $x^3$, $x^2$, $x$): no te'ls saltis a la taula.",
    "Aplica Ruffini amb l'arrel $-2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbCBxdW9jaWVudCB0w6kgdW4gZ3JhdSBkZSBtw6lzOiBlbCBkaXZpZGVuZCDDqXMgZGUgZ3JhdSAkNSQsIGkgZWwgcXVvY2llbnQgaGEgZGUgc2VyIGRlIGdyYXUgJDQkLiIsICIiLCAiU2kgZWwgZGl2aXNvciDDqXMgJHgrMiQsIGwnYXJyZWwgcGVyIFJ1ZmZpbmkgw6lzICQtMiQsIG5vICQyJC4iLCAiRWwgcmVzaWR1IHTDqSBlbCBzaWduZSBjYW52aWF0LiJdLCAiZXJyIjogWyJSVUZGSU5JX1FVT0NJRU5UX0dSQVUiLCAiIiwgIlJVRkZJTklfU0lHTkVfQVJSRUwiLCAiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiXSwgInJlcyI6IFsiUXVvY2llbnQgJC14Xns0fSsyeF57M30tNHheezJ9Kzh4LTE2JCBpIHJlc2lkdSAkMjkkIl19"
  },
  {
   "id": "68c",
   "ex": 68,
   "ap": "c",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula el quocient i el residu de les divisions de polinomis següents.",
   "enunciat": "$(-3x^6+2x^5-x^4):(-x-1)$",
   "opcions": [
    "$\\text{quocient: }-3x^{5}+5x^{4}-6x^{3}+6x^{2}-6x+6\\text{; residu: }-6$",
    "$\\text{quocient: }3x^{5}-5x^{4}+6x^{3}-6x^{2}+6x-6\\text{; residu: }6$",
    "$\\text{quocient: }3x^{5}+x^{4}+2x^{3}+2x^{2}+2x+2\\text{; residu: }-2$",
    "$\\text{quocient: }3x^{5}-5x^{4}+6x^{3}-6x^{2}+6x-6\\text{; residu: }-6$"
   ],
   "pistes": [
    "El divisor $-x-1=-(x+1)$ no és de la forma $x-a$ directa: reescriu-lo com $-(x+1)$.",
    "Divideix $-3x^6+2x^5-x^4$ i $-x-1$ pel mateix factor $-1$: $(3x^6-2x^5+x^4):(x+1)$, i aplica Ruffini amb l'arrel $-1$. El quocient ja és el bo; el residu, canvia'l de signe."
   ],
   "nota": "El divisor $-x-1$ té el coeficient de $x$ negatiu: es reescriu com $-(x+1)$, dividint dividend i divisor pel mateix factor $-1$, i s'aplica Ruffini amb l'arrel $-1$.",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgZGl2aWRpdCBlbnRyZSAkeCsxJC4gRWwgZGl2aXNvciDDqXMgJC14LTE9LSh4KzEpJDogZmFsdGEgY2FudmlhciBlbCBzaWduZSBkZWwgcXVvY2llbnQuIiwgIkFxdWVzdCDDqXMgZWwgcmVzaWR1IGRlICQoM3heNi0yeF41K3heNCk6KHgrMSkkLiBIYXMgY2FudmlhdCBlbCBzaWduZSBkZWwgZGl2aWRlbmQsIGkgZWwgcmVzaWR1IHRhbWLDqSBjYW52aWEgZGUgc2lnbmUuIiwgIkhhcyBmZXQgc2VydmlyIGwnYXJyZWwgJDEkIGVuIGxsb2MgZGUgJC0xJDogZWwgZGl2aXNvciAkLXgtMSQgZXF1aXZhbCBhICQtKHgrMSkkLCBhbWIgYXJyZWwgJC0xJC4iLCAiIl0sICJlcnIiOiBbIkZBQ1RPUl9DT01VX1NJR05FIiwgIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIiwgIlJVRkZJTklfU0lHTkVfQVJSRUwiLCAiIl0sICJyZXMiOiBbIiQoLTN4XjYrMnheNS14XjQpOigteC0xKSQgdMOpIGVsIG1hdGVpeCBxdW9jaWVudCBxdWUgJCgzeF42LTJ4XjUreF40KTooeCsxKSQuIFBlciBSdWZmaW5pLCBhbWIgbCdhcnJlbCAkLTEkOiBxdW9jaWVudCAkM3heezV9LTV4Xns0fSs2eF57M30tNnheezJ9KzZ4LTYkIGkgcmVzaWR1ICQ2JC4iLCAiSGVtIGNhbnZpYXQgZWwgc2lnbmUgZGVsIGRpdmlkZW5kOiBlbCByZXNpZHUgZGUgbGEgZGl2aXNpw7MgZGUgbCdlbnVuY2lhdCDDqXMgJC02JC4iXX0="
  },
  {
   "id": "68d",
   "ex": 68,
   "ap": "d",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula el quocient i el residu de les divisions de polinomis següents.",
   "enunciat": "$(1+3x^3-6x^6-9x^2):(3-x)$",
   "opcions": [
    "$\\text{quocient: }6x^{5}+18x^{4}+54x^{3}+159x^{2}+487x+1458\\text{; residu: }-4373$",
    "$\\text{quocient: }-6x^{5}-18x^{4}-54x^{3}-159x^{2}-486x-1458\\text{; residu: }-4373$",
    "$\\text{quocient: }6x^{5}+18x^{4}+54x^{3}+159x^{2}+486x+1458\\text{; residu: }-4373$",
    "$\\text{quocient: }6x^{5}+18x^{4}+54x^{3}+159x^{2}+486x+1458\\text{; residu: }4373$"
   ],
   "pistes": [
    "El divisor $3-x=-(x-3)$: reescriu-lo abans d'aplicar Ruffini.",
    "$(1+3x^3-6x^6-9x^2):(3-x)=(6x^6-3x^3+9x^2-1):(x-3)$ (dividend i divisor multiplicats per $-1$). Aplica Ruffini amb l'arrel $3$. El quocient ja és el bo; el residu, canvia'l de signe."
   ],
   "nota": "Igual que a l'apartat d) de l'exercici 67, el divisor $3-x$ té el signe de $x$ canviat: cal reescriure'l com $-(x-3)$ abans d'aplicar Ruffini.",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCB0ZXJtZSBkZSBncmF1ICQxJCBkZWwgcXVvY2llbnQgbm8gw6lzIGNvcnJlY3RlOiByZXZpc2EgZWwgcGFzIGNvcnJlc3BvbmVudCBkZSBsYSB0YXVsYSBkZSBSdWZmaW5pLiIsICJFbCBkaXZpc29yICQzLXg9LSh4LTMpJDogaGFzIGRpdmlkaXQgZGlyZWN0YW1lbnQgc2Vuc2UgcmVlc2NyaXVyZSBlbCBkaXZpc29yLCBpIHQnaGFzIGRlaXhhdCBlbCBjYW52aSBkZSBzaWduZSBkZWwgcXVvY2llbnQuIiwgIiIsICJBcXVlc3Qgw6lzIGVsIHJlc2lkdSBkZSAkKDZ4XjYtM3heMys5eF4yLTEpOih4LTMpJC4gSGFzIGNhbnZpYXQgZWwgc2lnbmUgZGVsIGRpdmlkZW5kLCBpIGVsIHJlc2lkdSB0YW1iw6kgY2FudmlhIGRlIHNpZ25lLiJdLCAiZXJyIjogWyJSVUZGSU5JX1BBU19NQUwiLCAiRkFDVE9SX0NPTVVfU0lHTkUiLCAiIiwgIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIl0sICJyZXMiOiBbIiQoMSszeF4zLTZ4XjYtOXheMik6KDMteCkkIHTDqSBlbCBtYXRlaXggcXVvY2llbnQgcXVlICQoNnheNi0zeF4zKzl4XjItMSk6KHgtMykkLiBQZXIgUnVmZmluaSwgYW1iIGwnYXJyZWwgJDMkOiBxdW9jaWVudCAkNnheezV9KzE4eF57NH0rNTR4XnszfSsxNTl4XnsyfSs0ODZ4KzE0NTgkIGkgcmVzaWR1ICQ0MzczJC4iLCAiSGVtIGNhbnZpYXQgZWwgc2lnbmUgZGVsIGRpdmlkZW5kOiBlbCByZXNpZHUgZGUgbGEgZGl2aXNpw7MgZGUgbCdlbnVuY2lhdCDDqXMgJC00MzczJC4iXX0="
  },
  {
   "id": "67a",
   "ex": 67,
   "ap": "a",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Fes les divisions següents mitjançant la regla de Ruffini.",
   "enunciat": "$(4x^7-2x^3+x^5):(x+2)$",
   "opcions": [
    "$\\text{quocient: }4x^{6}-8x^{5}+17x^{4}-34x^{3}+66x^{2}-132x+264\\text{; residu: }528$",
    "$\\text{quocient: }4x^{7}-8x^{6}+17x^{5}-34x^{4}+66x^{3}-132x^{2}+264x\\text{; residu: }-528$",
    "$\\text{quocient: }4x^{6}+8x^{5}+17x^{4}+34x^{3}+66x^{2}+132x+264\\text{; residu: }528$",
    "$\\text{quocient: }4x^{6}-8x^{5}+17x^{4}-34x^{3}+66x^{2}-132x+264\\text{; residu: }-528$"
   ],
   "pistes": [
    "Escriu primer el dividend ordenat de grau més gran a més petit, amb un $0$ als graus que no hi surten.",
    "Aplica Ruffini amb l'arrel $-2$: baixa, multiplica, suma, i repeteix."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbCByZXNpZHUgdMOpIGVsIHNpZ25lIGNhbnZpYXQ6IHJldmlzYSBsJ8O6bHRpbWEgc3VtYSBkZSBsYSB0YXVsYS4iLCAiRWwgcXVvY2llbnQgdMOpIHVuIGdyYXUgZGUgbcOpczogZW4gZGl2aWRpciBwZXIgdW4gYmlub21pIGRlIGdyYXUgJDEkLCBlbCBxdW9jaWVudCBoYSBkZSB0ZW5pciB1biBncmF1IG1lbnlzIHF1ZSBlbCBkaXZpZGVuZC4iLCAiU2kgZWwgZGl2aXNvciDDqXMgJHgrMiQsIGwnYXJyZWwgYW1iIHF1w6ggZXMgbXVsdGlwbGljYSBhIFJ1ZmZpbmkgw6lzICQtMiQsIG5vICQyJC4iLCAiIl0sICJlcnIiOiBbIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIiwgIlJVRkZJTklfUVVPQ0lFTlRfR1JBVSIsICJSVUZGSU5JX1NJR05FX0FSUkVMIiwgIiJdLCAicmVzIjogWyJRdW9jaWVudCAkNHheezZ9LTh4Xns1fSsxN3heezR9LTM0eF57M30rNjZ4XnsyfS0xMzJ4KzI2NCQgaSByZXNpZHUgJC01MjgkIl19"
  },
  {
   "id": "67b",
   "ex": 67,
   "ap": "b",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Fes les divisions següents mitjançant la regla de Ruffini.",
   "enunciat": "$(1-x^5):(x-1)$",
   "opcions": [
    "$\\text{quocient: }-x^{5}-x^{4}-x^{3}-x^{2}-x\\text{; residu: }0$",
    "$\\text{quocient: }-x^{4}-x^{3}-x^{2}-x-1\\text{; residu: }1$",
    "$\\text{quocient: }-x^{4}-x^{3}-x^{2}-x-1\\text{; residu: }0$",
    "$\\text{quocient: }-x^{4}+x^{3}-x^{2}+x-1\\text{; residu: }2$"
   ],
   "pistes": [
    "Escriu primer el dividend ordenat de grau més gran a més petit, amb un $0$ als graus que no hi surten.",
    "Aplica Ruffini amb l'arrel $1$: baixa, multiplica, suma, i repeteix."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCBxdW9jaWVudCB0w6kgdW4gZ3JhdSBkZSBtw6lzOiBlbiBkaXZpZGlyIHBlciB1biBiaW5vbWkgZGUgZ3JhdSAkMSQsIGVsIHF1b2NpZW50IGhhIGRlIHRlbmlyIHVuIGdyYXUgbWVueXMgcXVlIGVsIGRpdmlkZW5kLiIsICJMJ8O6bHRpbWEgc3VtYSBkZSBsYSB0YXVsYSBubyDDqXMgY29ycmVjdGE6IHJldmlzYSBlbCBkYXJyZXIgcGFzIGRlIFJ1ZmZpbmkuIiwgIiIsICJTaSBlbCBkaXZpc29yIMOpcyAkeC0xJCwgbCdhcnJlbCBhbWIgcXXDqCBlcyBtdWx0aXBsaWNhIGEgUnVmZmluaSDDqXMgJDEkLCBubyAkLTEkLiJdLCAiZXJyIjogWyJSVUZGSU5JX1FVT0NJRU5UX0dSQVUiLCAiUlVGRklOSV9QQVNfTUFMIiwgIiIsICJSVUZGSU5JX1NJR05FX0FSUkVMIl0sICJyZXMiOiBbIlF1b2NpZW50ICQteF57NH0teF57M30teF57Mn0teC0xJCBpIHJlc2lkdSAkMCQiXX0="
  },
  {
   "id": "67c",
   "ex": 67,
   "ap": "c",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Fes les divisions següents mitjançant la regla de Ruffini.",
   "enunciat": "$(3x+2x^2-x^5+6x^6):(x+1)$",
   "opcions": [
    "$\\text{quocient: }6x^{5}-7x^{4}+7x^{3}-7x^{2}+9x-6\\text{; residu: }-6$",
    "$\\text{quocient: }6x^{5}+5x^{4}+5x^{3}+5x^{2}+7x+10\\text{; residu: }10$",
    "$\\text{quocient: }6x^{5}-7x^{4}+7x^{3}-7x^{2}+9x-6\\text{; residu: }6$",
    "$\\text{quocient: }6x^{6}-7x^{5}+7x^{4}-7x^{3}+9x^{2}-6x\\text{; residu: }6$"
   ],
   "pistes": [
    "Escriu primer el dividend ordenat de grau més gran a més petit, amb un $0$ als graus que no hi surten.",
    "Aplica Ruffini amb l'arrel $-1$: baixa, multiplica, suma, i repeteix."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCByZXNpZHUgdMOpIGVsIHNpZ25lIGNhbnZpYXQ6IHJldmlzYSBsJ8O6bHRpbWEgc3VtYSBkZSBsYSB0YXVsYS4iLCAiU2kgZWwgZGl2aXNvciDDqXMgJHgrMSQsIGwnYXJyZWwgYW1iIHF1w6ggZXMgbXVsdGlwbGljYSBhIFJ1ZmZpbmkgw6lzICQtMSQsIG5vICQxJC4iLCAiIiwgIkVsIHF1b2NpZW50IHTDqSB1biBncmF1IGRlIG3DqXM6IGVuIGRpdmlkaXIgcGVyIHVuIGJpbm9taSBkZSBncmF1ICQxJCwgZWwgcXVvY2llbnQgaGEgZGUgdGVuaXIgdW4gZ3JhdSBtZW55cyBxdWUgZWwgZGl2aWRlbmQuIl0sICJlcnIiOiBbIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIiwgIlJVRkZJTklfU0lHTkVfQVJSRUwiLCAiIiwgIlJVRkZJTklfUVVPQ0lFTlRfR1JBVSJdLCAicmVzIjogWyJRdW9jaWVudCAkNnheezV9LTd4Xns0fSs3eF57M30tN3heezJ9Kzl4LTYkIGkgcmVzaWR1ICQ2JCJdfQ=="
  },
  {
   "id": "67d",
   "ex": 67,
   "ap": "d",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Fes les divisions següents mitjançant la regla de Ruffini.",
   "enunciat": "$(9-x^2):(3-x)$",
   "opcions": [
    "$\\text{quocient: }2x+3\\text{; residu: }0$",
    "$\\text{quocient: }-x-3\\text{; residu: }0$",
    "$\\text{quocient: }x+3\\text{; residu: }0$",
    "$\\text{quocient: }x-3\\text{; residu: }0$"
   ],
   "pistes": [
    "El divisor $3-x$ no és de la forma $x-a$ directa: reescriu-lo com $3-x=-(x-3)$.",
    "$(9-x^2):(3-x)=(x^2-9):(x-3)$ (el signe es cancel·la a numerador i denominador). Aplica Ruffini amb l'arrel $3$."
   ],
   "nota": "El divisor $3-x$ té el signe de $x$ canviat respecte a la forma habitual $x-a$: per fer-lo servir amb Ruffini cal reescriure'l primer com $-(x-3)$, dividint $9-x^2$ i $3-x$ pel mateix factor $-1$ (el quocient de la divisió no canvia).",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCB0ZXJtZSBkZSBncmF1ICQxJCBkZWwgcXVvY2llbnQgbm8gw6lzIGNvcnJlY3RlOiByZXZpc2EgbGEgdGF1bGEgZGUgUnVmZmluaSBwYXMgYSBwYXMuIiwgIkhhcyBkaXZpZGl0IGVudHJlICR4LTMkLiBFbCBkaXZpc29yIMOpcyAkMy14PS0oeC0zKSQ6IGZhbHRhIGNhbnZpYXIgZWwgc2lnbmUgZGVsIHF1b2NpZW50LiIsICIiLCAiSGFzIGFwbGljYXQgUnVmZmluaSBhbWIgbCdhcnJlbCAkLTMkIGVuIGxsb2MgZGUgJDMkOiBlbCBkaXZpc29yICQzLXgkIGVxdWl2YWwgYSAkLSh4LTMpJCwgYW1iIGFycmVsICQzJC4iXSwgImVyciI6IFsiUlVGRklOSV9QQVNfTUFMIiwgIkZBQ1RPUl9DT01VX1NJR05FIiwgIiIsICJSVUZGSU5JX1NJR05FX0FSUkVMIl0sICJyZXMiOiBbIiQoOS14XjIpOigzLXgpPSh4XjItOSk6KHgtMykkLCBpIHBlciBSdWZmaW5pIGFtYiBhcnJlbCAkMyQgc3VydCBxdW9jaWVudCAkeCszJCBpIHJlc2lkdSAkMCQiXX0="
  },
  {
   "id": "67e",
   "ex": 67,
   "ap": "e",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Fes les divisions següents mitjançant la regla de Ruffini.",
   "enunciat": "$(x^3-2x+6):(2x-2)$",
   "opcions": [
    "$\\text{quocient: }x^{2}+x-1\\text{; residu: }5$",
    "$\\text{quocient: }\\dfrac{1}{2}x^{2}-\\dfrac{1}{2}x-\\dfrac{1}{2}\\text{; residu: }7$",
    "$\\text{quocient: }\\dfrac{1}{2}x^{2}+\\dfrac{1}{2}x-\\dfrac{1}{2}\\text{; residu: }-5$",
    "$\\text{quocient: }\\dfrac{1}{2}x^{2}+\\dfrac{1}{2}x-\\dfrac{1}{2}\\text{; residu: }5$"
   ],
   "pistes": [
    "El divisor $2x-2=2(x-1)$ no té coeficient líder $1$: treu-ne el factor $2$ abans d'aplicar Ruffini.",
    "Aplica Ruffini a $(x^3-2x+6):(x-1)$ amb arrel $1$, i divideix després el quocient obtingut entre $2$ (el residu no canvia)."
   ],
   "nota": "El divisor $2x-2$ té coeficient líder $2$, no $1$: la regla de Ruffini «pura» només s'aplica directament a divisors $x-a$. Es resol traient-ne el factor comú, $2x-2=2(x-1)$, aplicant Ruffini amb $(x-1)$, i dividint el quocient resultant entre $2$ (el residu es manté igual).",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgYXBsaWNhdCBSdWZmaW5pIGFtYiBsJ2FycmVsICQxJCAoZGUgJHgtMSQpIHBlcsOyIHNlbnNlIHRlbmlyIGVuIGNvbXB0ZSBxdWUgZWwgZGl2aXNvciDDqXMgJDJ4LTI9Mih4LTEpJCwgbm8gJHgtMSQ6IGVsIHF1b2NpZW50IGZpbmFsIHMnaGEgZGUgZGl2aWRpciBwZXIgJDIkLiIsICJIYXMgYXBsaWNhdCBSdWZmaW5pIGFtYiBsJ2FycmVsICQtMSQgZW4gbGxvYyBkZSAkMSQ6IGVsIGZhY3RvciDDqXMgJCh4LTEpJCwgbm8gJCh4KzEpJC4iLCAiRWwgcmVzaWR1IHTDqSBlbCBzaWduZSBjYW52aWF0LiIsICIiXSwgImVyciI6IFsiUlVGRklOSV9ESVZJU09SX05PX01PTklDIiwgIlJVRkZJTklfU0lHTkVfQVJSRUwiLCAiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiLCAiIl0sICJyZXMiOiBbIiQoeF4zLTJ4KzYpOih4LTEpJCBwZXIgUnVmZmluaSBkb25hIHF1b2NpZW50ICR4XnsyfSt4LTEkIGkgcmVzaWR1ICQ1JDsgY29tIHF1ZSBlbCBkaXZpc29yIHJlYWwgw6lzIGVsIGRvYmxlLCAkMngtMiQsIGVsIHF1b2NpZW50IGZpbmFsIGVzIGRpdmlkZWl4IGVudHJlICQyJDogJFxcZGZyYWN7MX17Mn14XnsyfStcXGRmcmFjezF9ezJ9eC1cXGRmcmFjezF9ezJ9JCwgcmVzaWR1ICQ1JCJdfQ=="
  },
  {
   "id": "67f",
   "ex": 67,
   "ap": "f",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Fes les divisions següents mitjançant la regla de Ruffini.",
   "enunciat": "$(-x^4+3x^2-x+1):(3x+6)$",
   "opcions": [
    "$\\text{quocient: }-x^{3}+2x^{2}-x+1\\text{; residu: }-1$",
    "$\\text{quocient: }-\\dfrac{1}{3}x^{3}-\\dfrac{2}{3}x^{2}-\\dfrac{1}{3}x-1\\text{; residu: }-5$",
    "$\\text{quocient: }-\\dfrac{1}{3}x^{3}+\\dfrac{2}{3}x^{2}-\\dfrac{1}{3}x+\\dfrac{1}{3}\\text{; residu: }-1$",
    "$\\text{quocient: }-\\dfrac{1}{3}x^{3}+\\dfrac{2}{3}x^{2}-\\dfrac{1}{3}x+\\dfrac{1}{3}\\text{; residu: }1$"
   ],
   "pistes": [
    "El divisor $3x+6=3(x+2)$ no té coeficient líder $1$: treu-ne el factor $3$ abans d'aplicar Ruffini.",
    "Aplica Ruffini amb arrel $-2$ i divideix després el quocient entre $3$ (el residu no canvia)."
   ],
   "nota": "Igual que a l'apartat e), el divisor $3x+6$ té coeficient líder $3$: es treu el factor comú, s'aplica Ruffini amb $(x+2)$, i el quocient final es divideix entre $3$.",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgYXBsaWNhdCBSdWZmaW5pIGFtYiBsJ2FycmVsICQtMiQgKGRlICR4KzIkKSBwZXLDsiBlbCBkaXZpc29yIMOpcyAkM3grNj0zKHgrMikkLCBubyAkeCsyJDogZWwgcXVvY2llbnQgZmluYWwgcydoYSBkZSBkaXZpZGlyIHBlciAkMyQuIiwgIkhhcyBhcGxpY2F0IFJ1ZmZpbmkgYW1iIGwnYXJyZWwgJDIkIGVuIGxsb2MgZGUgJC0yJDogZWwgZmFjdG9yIMOpcyAkKHgrMikkLCBubyAkKHgtMikkLiIsICIiLCAiRWwgcmVzaWR1IHTDqSBlbCBzaWduZSBjYW52aWF0LiJdLCAiZXJyIjogWyJSVUZGSU5JX0RJVklTT1JfTk9fTU9OSUMiLCAiUlVGRklOSV9TSUdORV9BUlJFTCIsICIiLCAiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiXSwgInJlcyI6IFsiJCgteF40KzN4XjIteCsxKTooeCsyKSQgcGVyIFJ1ZmZpbmkgZG9uYSBxdW9jaWVudCAkLXheezN9KzJ4XnsyfS14KzEkIGkgcmVzaWR1ICQtMSQ7IGRpdmlkaXQgZWwgcXVvY2llbnQgZW50cmUgJDMkIChkaXZpc29yIHJlYWwgJDN4KzYkKTogJC1cXGRmcmFjezF9ezN9eF57M30rXFxkZnJhY3syfXszfXheezJ9LVxcZGZyYWN7MX17M314K1xcZGZyYWN7MX17M30kLCByZXNpZHUgJC0xJCJdfQ=="
  },
  {
   "id": "69a",
   "ex": 69,
   "ap": "a",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "A la taula de Ruffini següent hi manquen algunes dades (marcades amb $\\square$). Completa-la i indica el quocient i el residu de la divisió corresponent.",
   "enunciat": "Dividend $3x^{3}+4x^{2}-1$, divisor $x+1$:",
   "opcions": [
    "$\\text{quocient: }3x^{2}+4x\\text{; residu: }-1$",
    "$\\text{quocient: }3x^{2}+7x+7\\text{; residu: }6$",
    "$\\text{quocient: }3x^{2}+x-1\\text{; residu: }1$",
    "$\\text{quocient: }3x^{2}+x-1\\text{; residu: }0$"
   ],
   "pistes": [
    "Baixa el primer coeficient ($3$), multiplica'l per l'arrel ($-1$) i suma el resultat al següent coeficient; repeteix fins al final.",
    "L'últim número de la fila inferior és el residu; els altres, en ordre, són els coeficients del quocient."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgY29waWF0IGVscyBjb2VmaWNpZW50cyBkZWwgZGl2aWRlbmQuIEEgY2FkYSBjb2x1bW5hIHMnaGkgaGEgZGUgc3VtYXIgZWwgcHJvZHVjdGU6ICQ0KzNcXGNkb3QoLTEpPTEkLiIsICJIYXMgbXVsdGlwbGljYXQgcGVyICQxJCBhIGNhZGEgcGFzIGVuIGxsb2MgZGUgcGVyICQtMSQ6IHNpIGVsIGRpdmlzb3Igw6lzICR4KzE9eC0oLTEpJCwgbCdhcnJlbCBwZXIgUnVmZmluaSDDqXMgJC0xJC4iLCAiRWwgcmVzaWR1IG5vIMOpcyAkMSQ6IGxhIGRpdmlzacOzIMOpcyBleGFjdGEgKHJlc2lkdSAkMCQpLCBqYSBxdWUgbCfDumx0aW0gcGFzIGRlIGxhIHRhdWxhIGRvbmEgJC0xXFxjZG90KC0xKSsoLTEpPTAkLiIsICIiXSwgImVyciI6IFsiUlVGRklOSV9QQVNfTUFMIiwgIlJVRkZJTklfU0lHTkVfQVJSRUwiLCAiUlVGRklOSV9SRVNJRFVfQ09NX1FVT0NJRU5UIiwgIiJdLCAicmVzIjogWyJBbWIgYXJyZWwgJC0xJDogcXVvY2llbnQgJDN4XnsyfSt4LTEkIGkgcmVzaWR1ICQwJCJdfQ=="
  },
  {
   "id": "69b",
   "ex": 69,
   "ap": "b",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "A la taula de Ruffini següent hi manquen algunes dades (marcades amb $\\square$). Completa-la i indica el quocient i el residu de la divisió corresponent.",
   "enunciat": "Dividend $4x^{3}+3x^{2}+2x+1$, arrel $\\square$ (divisor desconegut); a la fila inferior, la segona casella val $-1$:",
   "opcions": [
    "$\\square=1$; $\\text{quocient: }4x^{2}+7x+9\\text{; residu: }10$",
    "$\\square=-1$; $\\text{quocient: }4x^{2}-x+3\\text{; residu: }-2$",
    "$\\square=-1$; $\\text{quocient: }4x^{2}-x+3\\text{; residu: }2$",
    "$\\square=-1$; $\\text{quocient: }4x^{2}+x+3\\text{; residu: }-2$"
   ],
   "pistes": [
    "La segona casella de la fila inferior és $4\\cdot\\square+3$: iguala-la a $-1$ i aïlla $\\square$.",
    "Amb $\\square=-1$, completa la resta de la taula de Ruffini com sempre."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJTaSAkNFxcY2RvdFxcc3F1YXJlKzM9LTEkLCBhw69sbGFudCBzdXJ0ICRcXHNxdWFyZT0tMSQsIG5vICQxJDogcmV2aXNhIGVsIHNpZ25lIGVuIHJlc29sZHJlIGwnZXF1YWNpw7MuIiwgIiIsICJFbCB2YWxvciBkZSAkXFxzcXVhcmUkIMOpcyBjb3JyZWN0ZSwgcGVyw7IgZWwgcmVzaWR1IHTDqSBlbCBzaWduZSBjYW52aWF0LiIsICJMJ2VudW5jaWF0IGphIGRpdSBxdWUgbGEgc2Vnb25hIGNhc2VsbGEgdmFsICQtMSQ6IGFsIHF1b2NpZW50IGhpIHZhICQteCQsIG5vICQreCQuIl0sICJlcnIiOiBbIlJVRkZJTklfU0lHTkVfQVJSRUwiLCAiIiwgIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIiwgIlJVRkZJTklfUEFTX01BTCJdLCAicmVzIjogWyJEZSAkNFxcY2RvdFxcc3F1YXJlKzM9LTEkIHN1cnQgJFxcc3F1YXJlPS0xJDsgYW1iIGFxdWVzdGEgYXJyZWwsIHF1b2NpZW50ICQ0eF57Mn0teCszJCBpIHJlc2lkdSAkLTIkIl19"
  },
  {
   "id": "69c",
   "ex": 69,
   "ap": "c",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "A la taula de Ruffini següent hi manquen algunes dades (marcades amb $\\square$). Completa-la i indica el quocient i el residu de la divisió corresponent.",
   "enunciat": "Dividend $x^{3}-x+2$, arrel $\\square$ positiva (divisor desconegut); el residu de la divisió és $2$:",
   "opcions": [
    "$\\square=1$; $\\text{quocient: }x^{2}+x\\text{; residu: }2$",
    "$\\square=-1$; $\\text{quocient: }x^{2}-x\\text{; residu: }2$",
    "$\\square=1$; $\\text{quocient: }x^{2}-x\\text{; residu: }2$",
    "$\\square=1$; $\\text{quocient: }x^{2}+x\\text{; residu: }-2$"
   ],
   "pistes": [
    "El residu final és $\\square^3-\\square+2$ (arrossegant els termes de la taula): iguala'l a $2$ i resol l'equació de tercer grau.",
    "$\\square^3-\\square=\\square(\\square-1)(\\square+1)=0$ té tres solucions. Quina és positiva?"
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiQW1iICRcXHNxdWFyZT0tMSQgZWwgcmVzaWR1IHRhbWLDqSBzdXJ0ICQyJCAoY29tcHJvdmEtaG8pLCBwZXLDsiBsJ2VudW5jaWF0IGRlbWFuYSB1bmEgYXJyZWwgcG9zaXRpdmEuIiwgIkwnYXJyZWwgw6lzIGJvbmEsIHBlcsOyIGEgY2FkYSBjb2x1bW5hIGhhcyByZXN0YXQgZWwgcHJvZHVjdGUgZW4gbGxvYyBkZSBzdW1hci1sbzogJDArMVxcY2RvdDE9MSQsIG5vICQwLTE9LTEkLiIsICJFbCB2YWxvciBkZSAkXFxzcXVhcmUkIMOpcyBjb3JyZWN0ZSwgcGVyw7IgZWwgcmVzaWR1IHTDqSBlbCBzaWduZSBjYW52aWF0LiJdLCAiZXJyIjogWyIiLCAiQ09ORElDSU9fRU5VTkNJQVRfSUdOT1JBREEiLCAiUlVGRklOSV9QQVNfTUFMIiwgIkRJVklTSU9fUVVPQ0lFTlRfUkVTSURVX0NBTlZJQVRTIl0sICJyZXMiOiBbIkRlICRcXHNxdWFyZV4zLVxcc3F1YXJlPTAkIHN1cnRlbiAkXFxzcXVhcmU9LTEsMCwxJCwgaSBsJ8O6bmljYSBwb3NpdGl2YSDDqXMgJFxcc3F1YXJlPTEkOiBsYSB0YXVsYSBkb25hIHF1b2NpZW50ICR4XnsyfSt4JCBpIHJlc2lkdSAkMiQiXSwgImNvbSI6ICJMJ2VxdWFjacOzICRcXHNxdWFyZV4zLVxcc3F1YXJlPTAkIHTDqSB0cmVzIHNvbHVjaW9uczogJC0xJCwgJDAkIGkgJDEkLiBBbWIgJFxcc3F1YXJlPTAkIHNlcmlhIGRpdmlkaXIgcGVyICR4JCwgdW4gY2FzIHRyaXZpYWw7IGFtYiAkXFxzcXVhcmU9LTEkIGxhIHRhdWxhIHRhbWLDqSBmdW5jaW9uYSAocXVvY2llbnQgJHheMi14JCwgcmVzaWR1ICQyJCkuIn0="
  },
  {
   "id": "69d",
   "ex": 69,
   "ap": "d",
   "bloc": "divisio",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "A la taula de Ruffini següent hi manquen algunes dades (marcades amb $\\square$). Completa-la i indica el quocient i el residu de la divisió corresponent.",
   "enunciat": "Dividend $\\square x^3+0x^2+0x-3$, divisor $x+4$; a la fila inferior, la segona casella val $8$:",
   "opcions": [
    "$\\square=-2$; $\\text{quocient: }-2x^{2}+8x-32\\text{; residu: }-125$",
    "$\\square=-2$; $\\text{quocient: }-2x^{2}+4x-32\\text{; residu: }125$",
    "$\\square=2$; $\\text{quocient: }2x^{2}-8x+32\\text{; residu: }-131$",
    "$\\square=-2$; $\\text{quocient: }-2x^{2}+8x-32\\text{; residu: }125$"
   ],
   "pistes": [
    "La segona casella de la fila inferior és $\\square\\cdot(-4)$: iguala-la a $8$ i aïlla $\\square$.",
    "Amb $\\square=-2$, completa la resta de la taula de Ruffini com sempre."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbCB2YWxvciBkZSAkXFxzcXVhcmUkIMOpcyBjb3JyZWN0ZSwgcGVyw7IgZWwgcmVzaWR1IHTDqSBlbCBzaWduZSBjYW52aWF0LiIsICJMJ2VudW5jaWF0IGphIGRpdSBxdWUgbGEgc2Vnb25hIGNhc2VsbGEgdmFsICQ4JDogYWwgcXVvY2llbnQgaGkgdmEgJDh4JCwgbm8gJDR4JC4iLCAiU2kgJFxcc3F1YXJlXFxjZG90KC00KT04JCwgYcOvbGxhbnQgc3VydCAkXFxzcXVhcmU9LTIkLCBubyAkMiQ6IHJldmlzYSBlbCBzaWduZSBlbiByZXNvbGRyZSBsJ2VxdWFjacOzLiIsICIiXSwgImVyciI6IFsiRElWSVNJT19RVU9DSUVOVF9SRVNJRFVfQ0FOVklBVFMiLCAiUlVGRklOSV9QQVNfTUFMIiwgIlJVRkZJTklfU0lHTkVfQVJSRUwiLCAiIl0sICJyZXMiOiBbIkRlICRcXHNxdWFyZVxcY2RvdCgtNCk9OCQgc3VydCAkXFxzcXVhcmU9LTIkOyBhbWIgYXF1ZXN0YSBhcnJlbCwgcXVvY2llbnQgJC0yeF57Mn0rOHgtMzIkIGkgcmVzaWR1ICQxMjUkIl19"
  },
  {
   "id": "348a",
   "ex": 348,
   "ap": "a",
   "bloc": "notables",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Desenvolupa aquesta igualtat notable. Recorda: $(a+b)^2=a^2+2ab+b^2$ i $(a-b)^2=a^2-2ab+b^2$.",
   "enunciat": "$(x+3)^2$",
   "opcions": [
    "$x^2+6x+9$",
    "$x^2+9$",
    "$x^2+3x+9$",
    "$x^2-6x+9$"
   ],
   "pistes": [
    "Aquí $a=x$ i $b=3$.",
    "$x^2+2\\cdot x\\cdot3+3^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiVCdoYXMgZGVpeGF0IGVsIHRlcm1lIGRlbCBtaWcsIGVsIGRvYmxlIHByb2R1Y3RlICQyXFxjZG90IHhcXGNkb3QzJC4iLCAiQWwgcXVhZHJhdCBkJ3VuYSBzdW1hIG8gZCd1bmEgcmVzdGEsIGVsIHRlcm1lIGRlbCBtaWcgw6lzIGVsIERPQkxFIHByb2R1Y3RlLCAkMmFiJCwgbm8gbm9tw6lzICRhYiQuIiwgIkFxdcOtIMOpcyB1bmEgU1VNQTogZWwgdGVybWUgZGVsIG1pZyDDqXMgcG9zaXRpdS4iXSwgImVyciI6IFsiIiwgIlFVQURSQVRfSU5DT01QTEVUIiwgIklHVUFMVEFUX05PVEFCTEVfRE9CTEVfT0JMSURBVCIsICJJR1VBTFRBVF9OT1RBQkxFX1NJR05FIl0sICJyZXMiOiBbIiQoeCszKV4yPXheMisyXFxjZG90IHhcXGNkb3QzKzNeMj14XjIrNngrOSQiXX0="
  },
  {
   "id": "348b",
   "ex": 348,
   "ap": "b",
   "bloc": "notables",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Desenvolupa aquesta igualtat notable. Recorda: $(a+b)^2=a^2+2ab+b^2$ i $(a-b)^2=a^2-2ab+b^2$.",
   "enunciat": "$(x-5)^2$",
   "opcions": [
    "$x^2-25$",
    "$x^2-10x+25$",
    "$x^2-5x+25$",
    "$x^2+10x+25$"
   ],
   "pistes": [
    "Aquí $a=x$ i $b=5$, i és el quadrat d'una RESTA.",
    "$x^2-2\\cdot x\\cdot5+5^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgZWxldmF0IGNhZGEgdGVybWUgYWwgcXVhZHJhdCBpIHQnaGFzIGRlaXhhdCBlbCBkb2JsZSBwcm9kdWN0ZS4gQSBtw6lzLCAkKC01KV4yPSsyNSQuIiwgIiIsICJBbCBxdWFkcmF0IGQndW5hIHN1bWEgbyBkJ3VuYSByZXN0YSwgZWwgdGVybWUgZGVsIG1pZyDDqXMgZWwgRE9CTEUgcHJvZHVjdGUsICQyYWIkLCBubyBub23DqXMgJGFiJC4iLCAiUmV2aXNhIGVsIHNpZ25lIGRlbCB0ZXJtZSBkZWwgbWlnOiAkKGEtYileMj1hXjItMmFiK2JeMiQsIGFtYiBlbCB0ZXJtZSBkZWwgbWlnIE5FR0FUSVUsIGEgZGlmZXLDqG5jaWEgZGUgJChhK2IpXjIkLiJdLCAiZXJyIjogWyJRVUFEUkFUX0lOQ09NUExFVCIsICIiLCAiSUdVQUxUQVRfTk9UQUJMRV9ET0JMRV9PQkxJREFUIiwgIklHVUFMVEFUX05PVEFCTEVfU0lHTkUiXSwgInJlcyI6IFsiJCh4LTUpXjI9eF4yLTJcXGNkb3QgeFxcY2RvdDUrNV4yPXheMi0xMHgrMjUkIl19"
  },
  {
   "id": "71a",
   "ex": 71,
   "ap": "a",
   "bloc": "notables",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Factoritza, reconeixent-hi una igualtat notable.",
   "enunciat": "$x^2-16$",
   "opcions": [
    "$(x-4)^2$",
    "$(x-4)(x+4)$",
    "$(x-8)(x+8)$",
    "$(x-16)(x+16)$"
   ],
   "pistes": [
    "Són dos termes que es resten: mira si tots dos són quadrats perfectes. Quina és l'arrel quadrada de $16$?",
    "Una diferència de quadrats es factoritza així: $a^2-b^2=(a-b)(a+b)$, amb $a$ l'arrel de $x^2$ i $b$ la de $16$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJObyDDqXMgdW4gcXVhZHJhdCBwZXJmZWN0ZSAobm8gaGkgaGEgdGVybWUgZW4gJHgkIGRlIGdyYXUgJDEkIGEgbCdleHByZXNzacOzIG9yaWdpbmFsKTogw6lzIHVuYSBkaWZlcsOobmNpYSBkZSBxdWFkcmF0cywgJHheMi00XjIkLiIsICIiLCAiRWwgc2Vnb24gbm9tYnJlIGhhIGRlIHNlciBsJ2FycmVsIHF1YWRyYWRhIGRlICQxNiQsIHF1ZSDDqXMgJDQkLCBubyAkOCQuIiwgIk5vIGVzIGZhY3Rvcml0emEgZWwgJDE2JCB0YWwgcXVhbDogY2FsIHRyb2Jhci1uZSBsJ2FycmVsIHF1YWRyYWRhLCAkNCQuIl0sICJlcnIiOiBbIlFVQURSQVRfSU5DT01QTEVUIiwgIiIsICJESUZFUkVOQ0lBX1FVQURSQVRTX01BTCIsICJESUZFUkVOQ0lBX1FVQURSQVRTX01BTCJdLCAicmVzIjogWyIkeF4yLTE2PSh4LTQpKHgrNCkkIl19"
  },
  {
   "id": "71b",
   "ex": 71,
   "ap": "b",
   "bloc": "notables",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Factoritza, reconeixent-hi una igualtat notable.",
   "enunciat": "$x^4-36$",
   "opcions": [
    "$(x^2-6)(x^2+6)$",
    "$(x^2-36)(x^2+36)$",
    "$(x-6)(x+6)$",
    "$(x^2-6)^2$"
   ],
   "pistes": [
    "Són dos termes que es resten: mira si tots dos són quadrats perfectes. Quina expressió, elevada al quadrat, dona $x^4$?",
    "Una diferència de quadrats es factoritza així: $a^2-b^2=(a-b)(a+b)$, amb $a$ l'arrel de $x^4$ i $b$ la de $36$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWwgc2Vnb24gbm9tYnJlIGhhIGRlIHNlciBsJ2FycmVsIHF1YWRyYWRhIGRlICQzNiQsIHF1ZSDDqXMgJDYkLCBubyAkMzYkLiIsICJFbCBwcmltZXIgdGVybWUgw6lzICR4XjQ9KHheMileMiQsIG5vICR4XjIkOiBlbCBwcmltZXIgZmFjdG9yIGhhIGRlIHBvcnRhciAkeF4yJCwgbm8gJHgkLiIsICJObyDDqXMgdW4gcXVhZHJhdCBwZXJmZWN0ZSwgc2luw7MgdW5hIGRpZmVyw6huY2lhIGRlIHF1YWRyYXRzOiBubyBoaSBoYSB0ZXJtZSBkZWwgbWlnIGEgbCdleHByZXNzacOzIG9yaWdpbmFsLiJdLCAiZXJyIjogWyIiLCAiRElGRVJFTkNJQV9RVUFEUkFUU19NQUwiLCAiR1JBVV9QUk9EVUNURV9NQUwiLCAiUVVBRFJBVF9JTkNPTVBMRVQiXSwgInJlcyI6IFsiJHheNC0zNj0oeF4yLTYpKHheMis2KSQiXX0="
  },
  {
   "id": "71c",
   "ex": 71,
   "ap": "c",
   "bloc": "notables",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Factoritza, reconeixent-hi una igualtat notable.",
   "enunciat": "$4x^2-25$",
   "opcions": [
    "$(2x-25)(2x+25)$",
    "$(2x-5)^2$",
    "$(2x-5)(2x+5)$",
    "$(4x-25)(4x+25)$"
   ],
   "pistes": [
    "Són dos termes que es resten: mira si tots dos són quadrats perfectes. Quina expressió, elevada al quadrat, dona $4x^2$?",
    "Una diferència de quadrats es factoritza així: $a^2-b^2=(a-b)(a+b)$, amb $a$ l'arrel de $4x^2$ i $b$ la de $25$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbCBzZWdvbiBub21icmUgaGEgZGUgc2VyIGwnYXJyZWwgcXVhZHJhZGEgZGUgJDI1JCwgcXVlIMOpcyAkNSQsIG5vICQyNSQuIiwgIk5vIMOpcyB1biBxdWFkcmF0IHBlcmZlY3RlOiBubyBoaSBoYSB0ZXJtZSBkZWwgbWlnIGEgbCdleHByZXNzacOzIG9yaWdpbmFsLCDDqXMgdW5hIGRpZmVyw6huY2lhIGRlIHF1YWRyYXRzLiIsICIiLCAiRWwgcHJpbWVyIHRlcm1lIMOpcyAkNHheMj0oMngpXjIkLCBubyAkKDR4KV4yJDogcmV2aXNhIGwnYXJyZWwgcXVhZHJhZGEgZGUgJDR4XjIkLiJdLCAiZXJyIjogWyJESUZFUkVOQ0lBX1FVQURSQVRTX01BTCIsICJRVUFEUkFUX0lOQ09NUExFVCIsICIiLCAiRElGRVJFTkNJQV9RVUFEUkFUU19NQUwiXSwgInJlcyI6IFsiJDR4XjItMjU9KDJ4LTUpKDJ4KzUpJCJdfQ=="
  },
  {
   "id": "71d",
   "ex": 71,
   "ap": "d",
   "bloc": "notables",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Factoritza, reconeixent-hi una igualtat notable.",
   "enunciat": "$x^2-4x+4$",
   "opcions": [
    "$(x-2)^2$",
    "$(x+2)^2$",
    "$(x-4)(x+4)$",
    "$(x-2)(x+2)$"
   ],
   "pistes": [
    "Té tres termes: mira si és el quadrat d'un binomi. Els dels extrems, $x^2$ i $4$, són quadrats perfectes?",
    "$x^2=(x)^2$ i $4=(2)^2$. Comprova si el terme del mig, $-4x$, és el doble producte $2\\cdot x\\cdot 2$, i fixa't en el seu signe."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWwgdGVybWUgZGVsIG1pZywgJC00eCQsIMOpcyBuZWdhdGl1OiBjb3JyZXNwb24gYSAkKHgtMileMiQsIGFtYiBzaWduZSAkLSQgZGlucyBkZWwgcGFyw6hudGVzaS4iLCAiQXF1ZXN0YSBleHByZXNzacOzIHTDqSB0ZXJtZSBkZWwgbWlnICgkLTR4JCk6IG5vIMOpcyB1bmEgZGlmZXLDqG5jaWEgZGUgcXVhZHJhdHMsIMOpcyB1biBxdWFkcmF0IHBlcmZlY3RlLiIsICJFbHMgZG9zIGZhY3RvcnMgaGFuIGRlIHNlciBpZ3VhbHMgKMOpcyB1biBxdWFkcmF0IHBlcmZlY3RlLCAkKHgtMileMiQpLCBubyB1biBkZSBzdW1hIGkgdW4gZGUgcmVzdGEuIl0sICJlcnIiOiBbIiIsICJJR1VBTFRBVF9OT1RBQkxFX1NJR05FIiwgIkdSQVVTX01BTF9BR1JVUEFUUyIsICJJR1VBTFRBVF9OT1RBQkxFX1NJR05FIl0sICJyZXMiOiBbIiR4XjItNHgrND0oeC0yKV4yJCJdfQ=="
  },
  {
   "id": "71e",
   "ex": 71,
   "ap": "e",
   "bloc": "notables",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Factoritza, reconeixent-hi una igualtat notable.",
   "enunciat": "$16x^2-24xy+9y^2$",
   "opcions": [
    "$(4x+3y)^2$",
    "$(4x-9y)^2$",
    "$(4x-3y)(4x+3y)$",
    "$(4x-3y)^2$"
   ],
   "pistes": [
    "Té tres termes: mira si és el quadrat d'un binomi. Els dels extrems, $16x^2$ i $9y^2$, són quadrats perfectes?",
    "$16x^2=(4x)^2$ i $9y^2=(3y)^2$. Comprova si el terme del mig, $-24xy$, és el doble producte $2\\cdot 4x\\cdot 3y$, i fixa't en el seu signe."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbCB0ZXJtZSBkZWwgbWlnLCAkLTI0eHkkLCDDqXMgbmVnYXRpdTogY29ycmVzcG9uIGEgJCg0eC0zeSleMiQsIGFtYiBzaWduZSAkLSQgZGlucyBkZWwgcGFyw6hudGVzaS4iLCAiRWwgc2Vnb24gdGVybWUgZGVsIGJpbm9taSBoYSBkZSBzZXIgbCdhcnJlbCBxdWFkcmFkYSBkZSAkOXleMiQsIHF1ZSDDqXMgJDN5JCwgbm8gJDl5JC4iLCAiQXF1ZXN0YSBleHByZXNzacOzIHTDqSB0ZXJtZSBkZWwgbWlnICgkLTI0eHkkKTogbm8gw6lzIHVuYSBkaWZlcsOobmNpYSBkZSBxdWFkcmF0cywgw6lzIHVuIHF1YWRyYXQgcGVyZmVjdGUuIiwgIiJdLCAiZXJyIjogWyJJR1VBTFRBVF9OT1RBQkxFX1NJR05FIiwgIlFVQURSQVRfSU5DT01QTEVUIiwgIkdSQVVTX01BTF9BR1JVUEFUUyIsICIiXSwgInJlcyI6IFsiJDE2eF4yLTI0eHkrOXleMj0oNHgtM3kpXjIkIl19"
  },
  {
   "id": "71f",
   "ex": 71,
   "ap": "f",
   "bloc": "notables",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Factoritza, reconeixent-hi una igualtat notable.",
   "enunciat": "$16x^4+24x^2+9$",
   "opcions": [
    "$(4x^2+3)^2$",
    "$(4x^2+3)(4x^2-3)$",
    "$(8x^2+3)^2$",
    "$(4x^2-3)^2$"
   ],
   "pistes": [
    "Té tres termes: mira si és el quadrat d'un binomi. Els dels extrems, $16x^4$ i $9$, són quadrats perfectes?",
    "$16x^4=(4x^2)^2$ i $9=(3)^2$. Comprova si el terme del mig, $24x^2$, és el doble producte $2\\cdot 4x^2\\cdot 3$, i fixa't en el seu signe."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiQXF1ZXN0YSBleHByZXNzacOzIHTDqSB0ZXJtZSBkZWwgbWlnICgkKzI0eF4yJCk6IG5vIMOpcyB1bmEgZGlmZXLDqG5jaWEgZGUgcXVhZHJhdHMsIMOpcyB1biBxdWFkcmF0IHBlcmZlY3RlLiIsICJFbCBwcmltZXIgdGVybWUgZGVsIGJpbm9taSBoYSBkZSBzZXIgbCdhcnJlbCBxdWFkcmFkYSBkZSAkMTZ4XjQkLCBxdWUgw6lzICQ0eF4yJCwgbm8gJDh4XjIkLiIsICJFbCB0ZXJtZSBkZWwgbWlnLCAkKzI0eF4yJCwgw6lzIHBvc2l0aXU6IGNvcnJlc3BvbiBhICQoNHheMiszKV4yJCwgYW1iIHNpZ25lICQrJCBkaW5zIGRlbCBwYXLDqG50ZXNpLiJdLCAiZXJyIjogWyIiLCAiR1JBVVNfTUFMX0FHUlVQQVRTIiwgIlFVQURSQVRfSU5DT01QTEVUIiwgIklHVUFMVEFUX05PVEFCTEVfU0lHTkUiXSwgInJlcyI6IFsiJDE2eF40KzI0eF4yKzk9KDR4XjIrMyleMiQiXX0="
  },
  {
   "id": "70a",
   "ex": 70,
   "ap": "a",
   "bloc": "notables",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Completa les igualtats notables següents, trobant els valors que falten (marcats amb $\\square$).",
   "enunciat": "$(2x+3)^2=\\square+12x+\\square$",
   "opcions": [
    "$4x^2$ i $9$",
    "$2x$ i $9$",
    "$4x^2$ i $3$",
    "$2x^2$ i $9$"
   ],
   "pistes": [
    "$(2x+3)^2=(2x)^2+2\\cdot2x\\cdot3+3^2$: el primer $\\square$ és $(2x)^2$ i el segon és $3^2$.",
    "Comprova que el terme del mig, $2\\cdot2x\\cdot3=12x$, coincideix amb el que ja hi ha a l'enunciat."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWwgcHJpbWVyIHRlcm1lIGhhIGRlIHNlciBlbCBxdWFkcmF0IGRlICQyeCQsIG5vICQyeCQgc2Vuc2UgZWxldmFyIGFsIHF1YWRyYXQuIiwgIkVsIHNlZ29uIHRlcm1lIMOpcyBlbCBxdWFkcmF0IGRlICQzJCwgw6lzIGEgZGlyICQzXjI9OSQsIG5vICQzJC4iLCAiRWwgcHJpbWVyIHRlcm1lIMOpcyBlbCBxdWFkcmF0IGRlICQyeCQsIMOpcyBhIGRpciAkKDJ4KV4yPTR4XjIkLCBubyAkMnheMiQuIl0sICJlcnIiOiBbIiIsICJJR1VBTFRBVF9OT1RBQkxFX0RPQkxFX09CTElEQVQiLCAiUVVBRFJBVF9JTkNPTVBMRVQiLCAiSUdVQUxUQVRfTk9UQUJMRV9ET0JMRV9PQkxJREFUIl0sICJyZXMiOiBbIiQoMngrMyleMj00eF4yKzEyeCs5JDogZWwgcHJpbWVyICRcXHNxdWFyZSQgw6lzICQ0eF4yJCBpIGVsIHNlZ29uIMOpcyAkOSQiXX0="
  },
  {
   "id": "70b",
   "ex": 70,
   "ap": "b",
   "bloc": "notables",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Completa les igualtats notables següents, trobant els valors que falten (marcats amb $\\square$).",
   "enunciat": "$(5-3x)^2=25-\\square+\\square x^2$",
   "opcions": [
    "$15x$ i $9$",
    "$30x$ i $-9$",
    "$30x$ i $3$",
    "$30x$ i $9$"
   ],
   "pistes": [
    "$(5-3x)^2=5^2-2\\cdot5\\cdot3x+(3x)^2$: el primer $\\square$ és el doble producte i el segon és el coeficient del quadrat de $3x$.",
    "Recorda que en un quadrat d'una diferència el terme del mig és negatiu, però el terme en $x^2$ sempre és positiu."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbCB0ZXJtZSBkZWwgbWlnIMOpcyBlbCBET0JMRSBwcm9kdWN0ZSwgJDJcXGNkb3Q1XFxjZG90M3g9MzB4JCwgbm8gbm9tw6lzICQ1XFxjZG90M3g9MTV4JC4iLCAiRWwgdGVybWUgZW4gJHheMiQgw6lzIHNlbXByZSBwb3NpdGl1ICjDqXMgdW4gcXVhZHJhdCk6ICQoM3gpXjI9OXheMiQsIGFtYiBzaWduZSAkKyQuIiwgIkVsIGNvZWZpY2llbnQgZGUgJHheMiQgw6lzIGVsIHF1YWRyYXQgZGUgJDMkLCDDqXMgYSBkaXIgJDNeMj05JCwgbm8gJDMkLiIsICIiXSwgImVyciI6IFsiSUdVQUxUQVRfTk9UQUJMRV9ET0JMRV9PQkxJREFUIiwgIklHVUFMVEFUX05PVEFCTEVfU0lHTkUiLCAiUVVBRFJBVF9JTkNPTVBMRVQiLCAiIl0sICJyZXMiOiBbIiQoNS0zeCleMj0yNS0zMHgrOXheMiQ6IGVsIHByaW1lciAkXFxzcXVhcmUkIMOpcyAkMzB4JCBpIGVsIHNlZ29uIMOpcyAkOSQiXX0="
  },
  {
   "id": "70c",
   "ex": 70,
   "ap": "c",
   "bloc": "notables",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Completa les igualtats notables següents, trobant els valors que falten (marcats amb $\\square$).",
   "enunciat": "$(9+7x)\\cdot(9-7x)=\\square-\\square$",
   "opcions": [
    "$81$ i $63x$",
    "$9$ i $49x^2$",
    "$81$ i $7x^2$",
    "$81$ i $49x^2$"
   ],
   "pistes": [
    "És una suma per diferència: $(a+b)(a-b)=a^2-b^2$, amb $a=9$ i $b=7x$.",
    "$(9+7x)(9-7x)=9^2-(7x)^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbiB1bmEgc3VtYSBwZXIgZGlmZXLDqG5jaWEgbm8gcXVlZGEgY2FwIHRlcm1lIGVuICR4JCBkZSBncmF1ICQxJDogZWwgcmVzdWx0YXQgw6lzIGRpcmVjdGFtZW50IHVuYSByZXN0YSBkZSBxdWFkcmF0cy4iLCAiRWwgcHJpbWVyIHRlcm1lIMOpcyBlbCBxdWFkcmF0IGRlICQ5JCwgw6lzIGEgZGlyICQ5XjI9ODEkLCBubyAkOSQuIiwgIkVsIHNlZ29uIHRlcm1lIMOpcyBlbCBxdWFkcmF0IGRlICQ3eCQsIMOpcyBhIGRpciAkKDd4KV4yPTQ5eF4yJCwgbm8gJDd4XjIkLiIsICIiXSwgImVyciI6IFsiU1VNQV9QRVJfRElGRVJFTkNJQV9NQUwiLCAiUVVBRFJBVF9JTkNPTVBMRVQiLCAiUVVBRFJBVF9JTkNPTVBMRVQiLCAiIl0sICJyZXMiOiBbIiQoOSs3eCkoOS03eCk9ODEtNDl4XjIkOiBlbCBwcmltZXIgJFxcc3F1YXJlJCDDqXMgJDgxJCBpIGVsIHNlZ29uIMOpcyAkNDl4XjIkIl19"
  },
  {
   "id": "70d",
   "ex": 70,
   "ap": "d",
   "bloc": "notables",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Completa les igualtats notables següents, trobant els valors que falten (marcats amb $\\square$).",
   "enunciat": "$(\\square+\\square)^2=x^4+2x^3+x^2$",
   "opcions": [
    "$x^3$ i $x$",
    "$x^2$ i $x$",
    "$x$ i $x$",
    "$x^2$ i $x^2$"
   ],
   "pistes": [
    "Busca dos termes $a$ i $b$ tals que $a^2=x^4$, $b^2=x^2$, i $2ab=2x^3$.",
    "Si $a=x^2$ i $b=x$: $a^2=x^4$ ✓, $b^2=x^2$ ✓, $2ab=2x^2\\cdot x=2x^3$ ✓."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbCBxdWFkcmF0IGRlICR4XjMkIGphIHNlcmlhICR4XjYkLCBkZSBncmF1IG1hc3NhIGFsdCBwZXIgZW5jYWl4YXIgYW1iICR4XjQrMnheMyt4XjIkLiIsICIiLCAiQW1iICQoeCt4KV4yPSgyeCleMj00eF4yJCwgcXVlIG5vIHTDqSBuaSBncmF1ICQ0JCBuaSBncmF1ICQzJDogZWwgcHJpbWVyIHRlcm1lIGhhIGRlIHNlciBkZSBncmF1IG3DqXMgYWx0LiIsICJBbWIgJCh4XjIreF4yKV4yPSgyeF4yKV4yPTR4XjQkLCBubyBjb2luY2lkZWl4IGFtYiAkeF40JDogcmV2aXNhIGVscyBkb3MgdGVybWVzIHBlciBzZXBhcmF0LiJdLCAiZXJyIjogWyJHUkFVX1BST0RVQ1RFX01BTCIsICIiLCAiR1JBVV9QUk9EVUNURV9NQUwiLCAiUVVBRFJBVF9JTkNPTVBMRVQiXSwgInJlcyI6IFsiJHheNCsyeF4zK3heMj0oeF4yKV4yKzJcXGNkb3QgeF4yXFxjZG90IHgreF4yPSh4XjIreCleMiQ6IGVscyBkb3MgJFxcc3F1YXJlJCBzw7NuICR4XjIkIGkgJHgkIl19"
  },
  {
   "id": "72a",
   "ex": 72,
   "ap": "a",
   "bloc": "notables",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Segueix el patró $[(x+2)+3]\\cdot[(x+2)-3]=(x+2)^2-9$ per escriure el producte com una resta de quadrats, sense necessitat de desenvolupar-ho tot.",
   "enunciat": "$[(3x-y)+4]\\cdot[(3x-y)-4]$",
   "opcions": [
    "$9x^2-y^2-16$",
    "$(3x-y)^2+16$",
    "$(3x-y)^2-4$",
    "$(3x-y)^2-16$"
   ],
   "pistes": [
    "Identifica el «primer terme» comú als dos factors i el «segon» que canvia de signe: aquí són $(3x-y)$ i $4$.",
    "Segueix el patró de l'enunciat: el primer terme al quadrat menys el segon al quadrat. Compte a elevar també el $4$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJFbCBwcmltZXIgdGVybWUgcydoYSBkZSBkZWl4YXIgY29tIGVsIHF1YWRyYXQgZGUgdG90IGVsIGJpbm9taSAkKDN4LXkpJCwgbm8gbm9tw6lzIGRlIGxhICR4JDogJCgzeC15KV4yXFxuZXEgOXheMi15XjIkLiIsICJFbiB1bmEgc3VtYSBwZXIgZGlmZXLDqG5jaWEsIGVsIHNlZ29uIHF1YWRyYXQgc2VtcHJlIHJlc3RhLCBtYWkgc3VtYTogJChhK2IpKGEtYik9YV4yLWJeMiQuIiwgIkVsIHNlZ29uIHRlcm1lIHMnaGEgZCdlbGV2YXIgYWwgcXVhZHJhdDogJDReMj0xNiQsIG5vICQ0JC4iLCAiIl0sICJlcnIiOiBbIkdSQVVTX01BTF9BR1JVUEFUUyIsICJTVU1BX1BFUl9ESUZFUkVOQ0lBX01BTCIsICJRVUFEUkFUX0lOQ09NUExFVCIsICIiXSwgInJlcyI6IFsiJFsoM3gteSkrNF1cXGNkb3RbKDN4LXkpLTRdPSgzeC15KV4yLTE2JCAoZGVzZW52b2x1cGF0IGRlbCB0b3Q6ICQ5eF4yLTZ4eSt5XjItMTYkKSJdfQ=="
  },
  {
   "id": "72b",
   "ex": 72,
   "ap": "b",
   "bloc": "notables",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Segueix el patró $[(x+2)+3]\\cdot[(x+2)-3]=(x+2)^2-9$ per escriure el producte com una resta de quadrats, sense necessitat de desenvolupar-ho tot.",
   "enunciat": "$[(a+b)+c]\\cdot[(a+b)-c]$",
   "opcions": [
    "$(a+b)^2+c^2$",
    "$(a+b)^2-c$",
    "$(a+b)^2-c^2$",
    "$a^2+b^2-c^2$"
   ],
   "pistes": [
    "Identifica el «primer terme» comú i el «segon» que canvia de signe: aquí són $(a+b)$ i $c$.",
    "Segueix el patró de l'enunciat: el primer terme al quadrat menys el segon al quadrat. El primer terme, $(a+b)$, es deixa sencer, sense desenvolupar."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbiB1bmEgc3VtYSBwZXIgZGlmZXLDqG5jaWEsIGVsIHNlZ29uIHF1YWRyYXQgc2VtcHJlIHJlc3RhLCBtYWkgc3VtYS4iLCAiRWwgc2Vnb24gdGVybWUgcydoYSBkJ2VsZXZhciBhbCBxdWFkcmF0OiDDqXMgJGNeMiQsIG5vICRjJC4iLCAiIiwgIkVsIHByaW1lciB0ZXJtZSBzJ2hhIGRlIGRlaXhhciBjb20gZWwgcXVhZHJhdCBkZSB0b3QgZWwgYmlub21pICQoYStiKSQsIG5vIGRlc2Vudm9sdXBhdCBuaSBzZXBhcmF0LiJdLCAiZXJyIjogWyJTVU1BX1BFUl9ESUZFUkVOQ0lBX01BTCIsICJRVUFEUkFUX0lOQ09NUExFVCIsICIiLCAiR1JBVVNfTUFMX0FHUlVQQVRTIl0sICJyZXMiOiBbIiRbKGErYikrY11cXGNkb3RbKGErYiktY109KGErYileMi1jXjIkIChkZXNlbnZvbHVwYXQgZGVsIHRvdDogJGFeMisyYWIrYl4yLWNeMiQpIl19"
  },
  {
   "id": "349a",
   "ex": 349,
   "ap": "a",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Treu factor comú en aquesta expressió: escriu-la com el factor que es repeteix multiplicat per un parèntesi.",
   "enunciat": "$5x+10$",
   "opcions": [
    "$2(x+5)$",
    "$5(x+10)$",
    "$15x$",
    "$5(x+2)$"
   ],
   "pistes": [
    "Quin nombre divideix el $5$ i el $10$ alhora?",
    "Divideix cada terme per $5$ i posa el resultat dins del parèntesi."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJTaSBkZXNmw6BzIGVsIHBhcsOobnRlc2ksICQyKHgrNSk9MngrMTAkLCBxdWUgbm8gw6lzICQ1eCsxMCQuIEVsIGZhY3RvciBjb23DuiDDqXMgZWwgJDUkLiIsICJFbCAkMTAkIHRhbWLDqSBzJ2hhIGRlIGRpdmlkaXIgcGVyICQ1JC4iLCAiJDV4JCBpICQxMCQgbm8gc8OzbiB0ZXJtZXMgc2VtYmxhbnRzICh1biBwb3J0YSAkeCQgaSBsJ2FsdHJlIG5vKTogbm8gZXMgcG9kZW4gc3VtYXIuIiwgIiJdLCAiZXJyIjogWyJGQUNUT1JfQ09NVV9NQUxfRElWSURJVCIsICJGQUNUT1JfQ09NVV9NQUxfRElWSURJVCIsICJHUkFVU19NQUxfQUdSVVBBVFMiLCAiIl0sICJyZXMiOiBbIiQ1eD01XFxjZG90IHgkIGkgJDEwPTVcXGNkb3QyJCIsICIkNXgrMTA9NSh4KzIpJCJdfQ=="
  },
  {
   "id": "349b",
   "ex": 349,
   "ap": "b",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Treu factor comú en aquesta expressió: escriu-la com el factor que es repeteix multiplicat per un parèntesi.",
   "enunciat": "$x^2+7x$",
   "opcions": [
    "$8x^3$",
    "$x(x^2+7)$",
    "$x(x+7x)$",
    "$x(x+7)$"
   ],
   "pistes": [
    "Quina lletra es repeteix als dos termes?",
    "Divideix cada terme per $x$ i posa el resultat dins del parèntesi."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyIkeF4yJCBpICQ3eCQgbm8gc8OzbiB0ZXJtZXMgc2VtYmxhbnRzICh0ZW5lbiBncmF1cyBkaWZlcmVudHMpOiBubyBlcyBwb2RlbiBzdW1hci4iLCAiJHheMiQgZGl2aWRpdCBwZXIgJHgkIMOpcyAkeCQsIG5vICR4XjIkLiIsICIkN3gkIGRpdmlkaXQgcGVyICR4JCDDqXMgJDckOiBsYSAkeCQgamEgw6lzIGZvcmEgZGVsIHBhcsOobnRlc2kuIiwgIiJdLCAiZXJyIjogWyJHUkFVU19NQUxfQUdSVVBBVFMiLCAiRkFDVE9SX0NPTVVfTUFMX0RJVklESVQiLCAiRkFDVE9SX0NPTVVfTUFMX0RJVklESVQiLCAiIl0sICJyZXMiOiBbIiR4XjI9eFxcY2RvdCB4JCBpICQ3eD14XFxjZG90NyQiLCAiJHheMis3eD14KHgrNykkIl19"
  },
  {
   "id": "73a",
   "ex": 73,
   "ap": "a",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Treu factor comú.",
   "enunciat": "$3x^2-4x$",
   "opcions": [
    "$x(3x-4x)$",
    "$3x(x-4)$",
    "$x(3x-4)$",
    "$x(3x^2-4x)$"
   ],
   "pistes": [
    "Busca què es repeteix als dos termes, $3x^2$ i $-4x$: el factor comú és $x$.",
    "Divideix cada terme pel factor comú i escriu el resultat dins del parèntesi."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJFbiB0cmV1cmUgZWwgZmFjdG9yICR4JCwgZWwgc2Vnb24gdGVybWUsICQtNHgkLCBzJ2hhIGRlIGRpdmlkaXIgdGFtYsOpIHBlciAkeCQ6IHF1ZWRhICQtNCQsIG5vICQtNHgkLiIsICJFbCBmYWN0b3IgY29tw7ogZGVscyBkb3MgdGVybWVzIMOpcyAkeCQsIG5vICQzeCQ6IGVsICQzJCBub23DqXMgYXBhcmVpeCBhbCBwcmltZXIgdGVybWUuIiwgIiIsICJEaW5zIGRlbCBwYXLDqG50ZXNpIGVscyB0ZXJtZXMgbm8gcydoYW4gZGl2aWRpdCBwZWwgZmFjdG9yIGNvbcO6ICR4JDogaGF1cmllbiBkZSBxdWVkYXIgJDN4JCBpICQtNCQuIl0sICJlcnIiOiBbIkZBQ1RPUl9DT01VX01BTF9ESVZJRElUIiwgIkZBQ1RPUl9DT01VX0lOQ09NUExFVCIsICIiLCAiRkFDVE9SX0NPTVVfTUFMX0RJVklESVQiXSwgInJlcyI6IFsiJDN4XjItNHg9eFxcY2RvdCgzeC00KSQiXX0="
  },
  {
   "id": "73b",
   "ex": 73,
   "ap": "b",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Treu factor comú.",
   "enunciat": "$(x+1)+3(x+1)$",
   "opcions": [
    "$4(x+1)$",
    "$(x+1)(3x+3)$",
    "$4x+1$",
    "$3(x+1)$"
   ],
   "pistes": [
    "El binomi $(x+1)$ es repeteix als dos termes: el primer és $1\\cdot(x+1)$ i el segon $3\\cdot(x+1)$.",
    "Treu $(x+1)$ com a factor comú: queda $(1+3)\\cdot(x+1)$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWxzIGRvcyB0ZXJtZXMgc8OzbiAkKHgrMSkkIGkgJDMoeCsxKSQ6IGVsIGZhY3RvciBjb23DuiAkKHgrMSkkIGVzIHRyZXUgdW4gc29sIGNvcCwgaSBxdWVkYSAkMSszPTQkIGRpbnMgZGUgbCdhbHRyZSBwYXLDqG50ZXNpLiIsICJFbCAkNCQgaGEgZGUgbXVsdGlwbGljYXIgVE9UIGVsIGJpbm9taSAkKHgrMSkkLCBubyBub23DqXMgbGEgJHgkOiDDqXMgJDQoeCsxKT00eCs0JC4iLCAiVCdoYXMgZGVpeGF0IGVsIHByaW1lciAkKHgrMSkkIChxdWUgY29tcHRhIGNvbSAkMSQgdmVnYWRhIGVsIGJpbm9taSk6IGVsIHRvdGFsIMOpcyAkMSszPTQkIHZlZ2FkZXMgJCh4KzEpJCwgbm8gJDMkLiJdLCAiZXJyIjogWyIiLCAiRElTVFJJQlVDSU9fSU5DT01QTEVUQSIsICJESVNUUklCVUNJT19JTkNPTVBMRVRBIiwgIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iXSwgInJlcyI6IFsiJCh4KzEpKzMoeCsxKT0oMSszKSh4KzEpPTQoeCsxKSQiXX0="
  },
  {
   "id": "73c",
   "ex": 73,
   "ap": "c",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Treu factor comú.",
   "enunciat": "$xy-6xyz-5xyzt$",
   "opcions": [
    "$xy(1-6z-5zt)$",
    "$xyz(1-6-5t)$",
    "$xy(-1-6z-5zt)$",
    "$xy(1-6zt-5zt)$"
   ],
   "pistes": [
    "Busca el factor que es repeteix als tres termes: $xy$, $-6xyz$ i $-5xyzt$ tenen en comú $xy$.",
    "Divideix cada terme pel factor comú $xy$: queden $1$, $-6z$ i $-5zt$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWwgcHJpbWVyIHRlcm1lLCAkeHkkLCBubyB0w6kgZWwgZmFjdG9yICR6JDogZWwgZmFjdG9yIGNvbcO6IGFscyB0cmVzIHRlcm1lcyDDqXMgJHh5JCwgbm8gJHh5eiQuIiwgIkVsIHByaW1lciB0ZXJtZSBkaW5zIGRlbCBwYXLDqG50ZXNpIGhhIGRlIHNlciAkKzEkIChkaXZpZGludCAkeHkkIHBlciAkeHkkKSwgbm8gJC0xJC4iLCAiRWwgc2Vnb24gdGVybWUgZGlucyBkZWwgcGFyw6hudGVzaSBoYSBkZSBxdWVkYXIgJC02eiQgKGRpdmlkaW50ICQtNnh5eiQgcGVyICR4eSQpLCBubyAkLTZ6dCQ6IHJldmlzYSBxdWluIHRlcm1lIHBvcnRhIGxhICR0JC4iXSwgImVyciI6IFsiIiwgIkZBQ1RPUl9DT01VX0lOQ09NUExFVCIsICJGQUNUT1JfQ09NVV9TSUdORSIsICJGQUNUT1JfQ09NVV9NQUxfRElWSURJVCJdLCAicmVzIjogWyIkeHktNnh5ei01eHl6dD14eVxcY2RvdCgxLTZ6LTV6dCkkIl19"
  },
  {
   "id": "73d",
   "ex": 73,
   "ap": "d",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Treu factor comú.",
   "enunciat": "$3x-4x^2-6x^3$",
   "opcions": [
    "$x(3x-4x^2-6x^3)$",
    "$x(3-4x-6x^2)$",
    "$x(3-4x^2-6x^3)$",
    "$x^3(3-4x-6x^2)$"
   ],
   "pistes": [
    "Busca el factor comú als tres termes: $3x$, $-4x^2$ i $-6x^3$ tenen en comú $x$.",
    "Divideix cada terme per $x$: queden $3$, $-4x$ i $-6x^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbCBwcmltZXIgdGVybWUgZGlucyBkZWwgcGFyw6hudGVzaSBzJ2hhIGRlIGRpdmlkaXIgcGVyICR4JDogJDN4Ong9MyQsIG5vICQzeCQuIiwgIiIsICJFbHMgdGVybWVzIGRlIGRpbnMgZGVsIHBhcsOobnRlc2kgcydoYW4gZGUgZGl2aWRpciBwZXIgJHgkOiAkLTR4XjI6eD0tNHgkIGkgJC02eF4zOng9LTZ4XjIkLCBubyBlcyBxdWVkZW4gaWd1YWwuIiwgIkVsIHByaW1lciB0ZXJtZSwgJDN4JCwgbm9tw6lzIHTDqSB1bmEgJHgkOiBlbCBmYWN0b3IgY29tw7ogw6lzICR4JCwgbm8gJHheMyQuIl0sICJlcnIiOiBbIkZBQ1RPUl9DT01VX01BTF9ESVZJRElUIiwgIiIsICJGQUNUT1JfQ09NVV9NQUxfRElWSURJVCIsICJGQUNUT1JfQ09NVV9JTkNPTVBMRVQiXSwgInJlcyI6IFsiJDN4LTR4XjItNnheMz14XFxjZG90KDMtNHgtNnheMikkIl19"
  },
  {
   "id": "74a",
   "ex": 74,
   "ap": "a",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Factoritza al màxim, combinant factor comú i igualtats notables quan calgui.",
   "enunciat": "$7x^2-14x+7$",
   "opcions": [
    "$7(x-1)^2$",
    "$7(x+1)^2$",
    "$(7x-7)^2$",
    "$7(x-1)$"
   ],
   "pistes": [
    "Els tres coeficients ($7$, $-14$ i $7$) són múltiples de $7$: treu-lo factor comú.",
    "Dins del parèntesi queda $x^2-2x+1$. Mira si és el quadrat d'un binomi: $a^2-2ab+b^2=(a-b)^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWwgdGVybWUgZGVsIG1pZywgJC0xNHgkLCDDqXMgbmVnYXRpdTogY29ycmVzcG9uIGEgJCh4LTEpXjIkLCBhbWIgc2lnbmUgJC0kLiIsICJFbCAkNyQgcydoYSBkZSB0cmV1cmUgY29tIGEgZmFjdG9yIGNvbcO6IGFiYW5zIGRlIHJlY29uw6hpeGVyIGVsIHF1YWRyYXQgcGVyZmVjdGUsIG5vIGZpY2FyLWxvIGRpbnMgZGVsIHF1YWRyYXQuIiwgIlVuIGNvcCB0cmV0IGVsIGZhY3RvciAkNyQsIHF1ZWRhICR4XjItMngrMSQsIHF1ZSDDqXMgdW4gcXVhZHJhdCBwZXJmZWN0ZSwgJCh4LTEpXjIkOiBubyBlcyBwb3QgZGVpeGFyIHNlbnNlIGVsIHF1YWRyYXQuIl0sICJlcnIiOiBbIiIsICJJR1VBTFRBVF9OT1RBQkxFX1NJR05FIiwgIkZBQ1RPUl9DT01VX0lOQ09NUExFVCIsICJHUkFVX1BST0RVQ1RFX01BTCJdLCAicmVzIjogWyIkN3heMi0xNHgrNz03KHheMi0yeCsxKT03KHgtMSleMiQiXX0="
  },
  {
   "id": "74b",
   "ex": 74,
   "ap": "b",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Factoritza al màxim, combinant factor comú i igualtats notables quan calgui.",
   "enunciat": "$16x^2+64x+64$",
   "opcions": [
    "$16(x-2)^2$",
    "$16(x+2)^2$",
    "$8(x+2)^2$",
    "$16(x+2)$"
   ],
   "pistes": [
    "Els tres coeficients ($16$, $64$ i $64$) són múltiples de $16$: treu-lo factor comú.",
    "Dins del parèntesi queda $x^2+4x+4$. Mira si és el quadrat d'un binomi: $a^2+2ab+b^2=(a+b)^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbCB0ZXJtZSBkZWwgbWlnLCAkKzY0eCQsIMOpcyBwb3NpdGl1OiBjb3JyZXNwb24gYSAkKHgrMileMiQsIGFtYiBzaWduZSAkKyQuIiwgIiIsICJFbCBmYWN0b3IgY29tw7ogZGUgJDE2JCwgJDY0JCBpICQ2NCQgw6lzICQxNiQsIG5vICQ4JC4iLCAiVW4gY29wIHRyZXQgZWwgZmFjdG9yICQxNiQsIHF1ZWRhICR4XjIrNHgrNCQsIHF1ZSDDqXMgdW4gcXVhZHJhdCBwZXJmZWN0ZSwgJCh4KzIpXjIkOiBubyBlcyBwb3QgZGVpeGFyIHNlbnNlIGVsIHF1YWRyYXQuIl0sICJlcnIiOiBbIklHVUFMVEFUX05PVEFCTEVfU0lHTkUiLCAiIiwgIkZBQ1RPUl9DT01VX0lOQ09NUExFVCIsICJHUkFVX1BST0RVQ1RFX01BTCJdLCAicmVzIjogWyIkMTZ4XjIrNjR4KzY0PTE2KHheMis0eCs0KT0xNih4KzIpXjIkIl19"
  },
  {
   "id": "74c",
   "ex": 74,
   "ap": "c",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Factoritza al màxim, combinant factor comú i igualtats notables quan calgui.",
   "enunciat": "$x^3-2x^2+x$",
   "opcions": [
    "$x(x-1)$",
    "$(x-1)^2$",
    "$x(x+1)^2$",
    "$x(x-1)^2$"
   ],
   "pistes": [
    "Els tres termes porten $x$: treu-la factor comú.",
    "Dins del parèntesi queda $x^2-2x+1$. Mira si és el quadrat d'un binomi: $a^2-2ab+b^2=(a-b)^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJVbiBjb3AgdHJldCBlbCBmYWN0b3IgJHgkLCBxdWVkYSAkeF4yLTJ4KzEkLCBxdWUgw6lzIHVuIHF1YWRyYXQgcGVyZmVjdGUsICQoeC0xKV4yJDogbm8gZXMgcG90IGRlaXhhciBzZW5zZSBlbCBxdWFkcmF0LiIsICJUJ2hhcyBkZWl4YXQgZWwgZmFjdG9yIGNvbcO6ICR4JDogZWxzIHRyZXMgdGVybWVzICgkeF4zJCwgJC0yeF4yJCwgJHgkKSBlbCB0ZW5lbiBlbiBjb23Dui4iLCAiRWwgdGVybWUgZGVsIG1pZywgJC0yeF4yJCAodW4gY29wIHRyZXQgZWwgZmFjdG9yICR4JCwgJC0yeCQpLCDDqXMgbmVnYXRpdTogY29ycmVzcG9uIGEgJCh4LTEpXjIkLCBhbWIgc2lnbmUgJC0kLiIsICIiXSwgImVyciI6IFsiR1JBVV9QUk9EVUNURV9NQUwiLCAiRkFDVE9SX0NPTVVfSU5DT01QTEVUIiwgIklHVUFMVEFUX05PVEFCTEVfU0lHTkUiLCAiIl0sICJyZXMiOiBbIiR4XjMtMnheMit4PXgoeF4yLTJ4KzEpPXgoeC0xKV4yJCJdfQ=="
  },
  {
   "id": "74d",
   "ex": 74,
   "ap": "d",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Factoritza al màxim, combinant factor comú i igualtats notables quan calgui.",
   "enunciat": "$18x^4-12x^2+2$",
   "opcions": [
    "$2(3x^2-1)$",
    "$2(3x^2+1)^2$",
    "$6(3x^2-1)^2$",
    "$2(3x^2-1)^2$"
   ],
   "pistes": [
    "Els tres coeficients ($18$, $-12$ i $2$) són múltiples de $2$: treu-lo factor comú.",
    "Dins del parèntesi queda $9x^4-6x^2+1$, i $9x^4=(3x^2)^2$. Mira si és el quadrat d'un binomi: $a^2-2ab+b^2=(a-b)^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJVbiBjb3AgdHJldCBlbCBmYWN0b3IgJDIkLCBxdWVkYSAkOXheNC02eF4yKzEkLCBxdWUgw6lzIHVuIHF1YWRyYXQgcGVyZmVjdGUsICQoM3heMi0xKV4yJDogbm8gZXMgcG90IGRlaXhhciBzZW5zZSBlbCBxdWFkcmF0LiIsICJFbCB0ZXJtZSBkZWwgbWlnLCAkLTZ4XjIkICh1biBjb3AgdHJldCBlbCAkMiQpLCDDqXMgbmVnYXRpdTogY29ycmVzcG9uIGEgJCgzeF4yLTEpXjIkLCBhbWIgc2lnbmUgJC0kLiIsICJFbCBmYWN0b3IgY29tw7ogZGUgJDE4JCwgJC0xMiQgaSAkMiQgw6lzICQyJCwgbm8gJDYkLiIsICIiXSwgImVyciI6IFsiR1JBVV9QUk9EVUNURV9NQUwiLCAiSUdVQUxUQVRfTk9UQUJMRV9TSUdORSIsICJGQUNUT1JfQ09NVV9JTkNPTVBMRVQiLCAiIl0sICJyZXMiOiBbIiQxOHheNC0xMnheMisyPTIoOXheNC02eF4yKzEpPTIoM3heMi0xKV4yJCJdfQ=="
  },
  {
   "id": "74e",
   "ex": 74,
   "ap": "e",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Factoritza al màxim, combinant factor comú i igualtats notables quan calgui.",
   "enunciat": "$(2x+4)(x-2)$",
   "opcions": [
    "$2(x+2)^2$",
    "$2(x-2)(x+2)$",
    "$2x^2-8$",
    "$(x-2)(x+2)$"
   ],
   "pistes": [
    "Desenvolupa primer el producte: $(2x+4)(x-2)=2x^2-4x+4x-8=2x^2-8$.",
    "Treu el factor comú de $2x^2-8$ i mira què queda dins del parèntesi: és una diferència de quadrats, $a^2-b^2=(a-b)(a+b)$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJVbiBjb3AgZGVzZW52b2x1cGF0IGkgdHJldCBlbCBmYWN0b3IgJDIkLCBxdWVkYSAkeF4yLTQkLCBxdWUgw6lzIHVuYSBESUZFUsOITkNJQSBkZSBxdWFkcmF0cywgJCh4LTIpKHgrMikkLCBubyB1biBxdWFkcmF0IHBlcmZlY3RlLiIsICIiLCAiRWwgZGVzZW52b2x1cGFtZW50IMOpcyBjb3JyZWN0ZSwgcGVyw7IgbCdoYXMgZGVpeGF0IGRlc2Vudm9sdXBhdCBpIGVzIGRlbWFuYSBmYWN0b3JpdHphdDogJDJ4XjItOD0yKHheMi00KT0yKHgtMikoeCsyKSQuIiwgIlQnaGFzIGRlaXhhdCBlbCBmYWN0b3IgY29tw7ogJDIkOiBlbCBkZXNlbnZvbHVwYW1lbnQgZG9uYSAkMnheMi04PTIoeF4yLTQpJCwgbm8gJHheMi00JC4iXSwgImVyciI6IFsiRElGRVJFTkNJQV9RVUFEUkFUU19NQUwiLCAiIiwgIkZBQ1RPUklUWkFDSU9fREVTRkVUQSIsICJGQUNUT1JfQ09NVV9JTkNPTVBMRVQiXSwgInJlcyI6IFsiJCgyeCs0KSh4LTIpPTJ4XjItOD0yKHheMi00KT0yKHgtMikoeCsyKSQiXX0="
  },
  {
   "id": "74f",
   "ex": 74,
   "ap": "f",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Factoritza al màxim, combinant factor comú i igualtats notables quan calgui.",
   "enunciat": "$(x-5)(x^2+5x)$",
   "opcions": [
    "$x(x-5)(x+5)$",
    "$x^3-25x$",
    "$x(x-5)^2$",
    "$(x-5)(x+5)$"
   ],
   "pistes": [
    "Desenvolupa primer el producte: $(x-5)(x^2+5x)=x^3+5x^2-5x^2-25x=x^3-25x$.",
    "Treu el factor comú de $x^3-25x$ i mira què queda dins del parèntesi: és una diferència de quadrats ($25=5^2$)."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWwgZGVzZW52b2x1cGFtZW50IMOpcyBjb3JyZWN0ZSwgcGVyw7IgbCdoYXMgZGVpeGF0IGRlc2Vudm9sdXBhdCBpIGVzIGRlbWFuYSBmYWN0b3JpdHphdDogJHheMy0yNXg9eCh4XjItMjUpPXgoeC01KSh4KzUpJC4iLCAiVW4gY29wIHRyZXQgZWwgZmFjdG9yICR4JCwgcXVlZGEgJHheMi0yNSQsIHF1ZSDDqXMgdW5hIERJRkVSw4hOQ0lBIGRlIHF1YWRyYXRzLCAkKHgtNSkoeCs1KSQsIG5vIHVuIHF1YWRyYXQgcGVyZmVjdGUuIiwgIlQnaGFzIGRlaXhhdCBlbCBmYWN0b3IgY29tw7ogJHgkOiBlbCBkZXNlbnZvbHVwYW1lbnQgZG9uYSAkeF4zLTI1eD14KHheMi0yNSkkLCBubyAkeF4yLTI1JC4iXSwgImVyciI6IFsiIiwgIkZBQ1RPUklUWkFDSU9fREVTRkVUQSIsICJESUZFUkVOQ0lBX1FVQURSQVRTX01BTCIsICJGQUNUT1JfQ09NVV9JTkNPTVBMRVQiXSwgInJlcyI6IFsiJCh4LTUpKHheMis1eCk9eF4zLTI1eD14KHheMi0yNSk9eCh4LTUpKHgrNSkkIl19"
  },
  {
   "id": "74g",
   "ex": 74,
   "ap": "g",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Factoritza al màxim, combinant factor comú i igualtats notables quan calgui.",
   "enunciat": "$(-x-7)(x-7)$",
   "opcions": [
    "$(7-x)(7+x)$",
    "$(x-7)(x+7)$",
    "$x^2-49$",
    "$-(7-x)(7+x)$"
   ],
   "pistes": [
    "Treu primer el signe menys comú del primer factor: $-x-7=-(x+7)$.",
    "Queda $-(x+7)(x-7)$. Desenvolupa la suma per diferència, aplica-hi el signe menys i torna a factoritzar el que surti."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRWwgcHJpbWVyIGZhY3RvciDDqXMgJC14LTc9LSh4KzcpJCwgbm8gJHgrNyQ6IGVsIHNpZ25lIG1lbnlzIGNhbnZpYSBlbCByZXN1bHRhdC4iLCAiRWwgZGVzZW52b2x1cGFtZW50IGNvcnJlY3RlIGRvbmEgJDQ5LXheMiQsIG5vICR4XjItNDkkOiByZXZpc2EgZWwgc2lnbmUgZ2xvYmFsIGVuIHRyZXVyZSBlbCAkLTEkIGNvbcO6IGRlbCBwcmltZXIgZmFjdG9yLiIsICJIaSBzb2JyYSB1biBzaWduZSBtZW55czogZW4gdHJldXJlIGVsICQtMSQgY29tw7ogZGUgJC14LTckIGkgcmVvcmRlbmFyLWhvIGEgJCg3LXgpKDcreCkkLCBhcXVlc3QgbWVueXMgamEgcydoYSBmZXQgc2VydmlyLiBDb21wcm92YS1obyBhbWIgJHg9MCQ6IGwnZXhwcmVzc2nDsyBvcmlnaW5hbCB2YWwgJCs0OSQuIl0sICJlcnIiOiBbIiIsICJJR1VBTFRBVF9OT1RBQkxFX1NJR05FIiwgIklHVUFMVEFUX05PVEFCTEVfU0lHTkUiLCAiRkFDVE9SX0NPTVVfU0lHTkUiXSwgInJlcyI6IFsiJCgteC03KSh4LTcpPS0oeCs3KSh4LTcpPTQ5LXheMj0oNy14KSg3K3gpJCJdfQ=="
  },
  {
   "id": "74h",
   "ex": 74,
   "ap": "h",
   "bloc": "factor_comu",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Factoritza al màxim, combinant factor comú i igualtats notables quan calgui.",
   "enunciat": "$(-x^2+5)(-x^2-5)$",
   "opcions": [
    "$x^4-25$",
    "$(x^2-5)^2$",
    "$(x^2-5)(x^2+5)$",
    "$(5-x^2)(5+x^2)$"
   ],
   "pistes": [
    "Treu el signe menys de cada factor: $-x^2+5=-(x^2-5)$ i $-x^2-5=-(x^2+5)$.",
    "Els dos signes menys es compensen. Mira si el que queda encara es pot factoritzar amb nombres enters."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyLDiXMgZWwgbWF0ZWl4IHBvbGlub21pLCBwZXLDsiBkZXNlbnZvbHVwYXQsIGkgZXMgZGVtYW5hIGZhY3Rvcml0emF0LiBBIG3DqXMsICR4XjQtMjUkIMOpcyB1bmEgZGlmZXLDqG5jaWEgZGUgcXVhZHJhdHM6ICQoeF4yKV4yLTVeMiQuIiwgIkVscyBkb3MgZmFjdG9ycyBubyBzw7NuIGlndWFsczogdW4gw6lzICR4XjItNSQgaSBsJ2FsdHJlICR4XjIrNSQuIE5vbcOpcyBzZXJpYSB1biBxdWFkcmF0IHNpIGZvc3NpbiBlbCBtYXRlaXguIiwgIiIsICJBaXjDsiB2YWwgJDI1LXheNCQsIGkgbCdleHByZXNzacOzIGRlIHBhcnRpZGEgdmFsICR4XjQtMjUkOiBjb21wcm92YS1obyBhbWIgJHg9MCQsIHF1ZSBkb25hICQ1XFxjZG90KC01KT0tMjUkLiBDYWRhIGZhY3RvciBwb3J0YSBlbCBzZXUgc2lnbmUgbWVueXMsICQteF4yKzU9LSh4XjItNSkkIGkgJC14XjItNT0tKHheMis1KSQsIGkgZWxzIGRvcyBlcyBjb21wZW5zZW4uIl0sICJlcnIiOiBbIkZBQ1RPUklUWkFDSU9fREVTRkVUQSIsICJESUZFUkVOQ0lBX1FVQURSQVRTX01BTCIsICIiLCAiRkFDVE9SX0NPTVVfU0lHTkUiXSwgInJlcyI6IFsiJCgteF4yKzUpKC14XjItNSk9XFxiaWcoLSh4XjItNSlcXGJpZylcXGJpZygtKHheMis1KVxcYmlnKT0oeF4yLTUpKHheMis1KSQiLCAiJHheMi01JCBubyDDqXMgdW5hIGRpZmVyw6huY2lhIGRlIHF1YWRyYXRzIGFtYiBlbnRlcnMgKCQ1JCBubyDDqXMgdW4gcXVhZHJhdCBwZXJmZWN0ZSkgaSAkeF4yKzUkIMOpcyB1bmEgc3VtYTogamEgbm8gZXMgcG90IGZhY3Rvcml0emFyIG3DqXMuIERlc2Vudm9sdXBhdCwgc2VyaWEgJHheNC0yNSQuIl19"
  }
 ]
};
