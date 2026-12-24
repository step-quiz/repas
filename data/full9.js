/* Generat per tools/build.py — no editeu aquest fitxer a mà. */
window.FULL = {
 "full": 9,
 "titol": "Full 9 — Cossos geomètrics",
 "subtitol": "Àrea total de prismes, piràmides, cilindres, cons i l'esfera, i càlcul de volums en problemes aplicats.",
 "blocs": [
  {
   "id": "prismes",
   "titol": "Prismes i el cub",
   "descripcio": "Àrea total de prismes rectes i del cub, incloent-hi la diagonal a partir de l'àrea.",
   "items": [
    "363a",
    "363b",
    "170a",
    "170b",
    "170c",
    "170d",
    "170e",
    "170f",
    "170g",
    "170h",
    "170i",
    "171",
    "172",
    "173",
    "174",
    "175",
    "176a",
    "176b"
   ]
  },
  {
   "id": "piramides",
   "titol": "Piràmides i tetraedres",
   "descripcio": "Àrea total de piràmides regulars i tetraedres, amb Pitàgores per trobar l'apotema quan cal.",
   "items": [
    "334a",
    "334b",
    "334c",
    "335a",
    "335b",
    "177",
    "179a",
    "179b",
    "180a",
    "180b",
    "180c",
    "180d",
    "183",
    "181a",
    "181b",
    "182"
   ]
  },
  {
   "id": "cossos_rodons",
   "titol": "Cilindres, cons i l'esfera",
   "descripcio": "Àrea total de cossos de revolució i problemes inversos per trobar radi, altura o generatriu. En aquest bloc prenem π ≈ 3,14.",
   "items": [
    "364a",
    "364b",
    "185a",
    "185b",
    "188",
    "184",
    "189",
    "190",
    "191",
    "186",
    "187",
    "193a",
    "193b"
   ]
  },
  {
   "id": "volums_aplicacions",
   "titol": "Volums i problemes aplicats",
   "descripcio": "Volum de prismes, piràmides, cilindres, cons, l'esfera i el cub, i problemes de la vida real. En els cossos rodons prenem π ≈ 3,14.",
   "items": [
    "365a",
    "365b",
    "195a",
    "195c",
    "195e",
    "195f",
    "196a",
    "196b",
    "197",
    "198",
    "199"
   ]
  }
 ],
 "errors": {
  "ARREL_MAL_APLICADA": "L'arrel no s'ha aplicat on tocava. Aïlla primer la quantitat que va sota l'arrel i fes-la al final, sobre el valor ja aïllat.",
  "ARREL_OBLIDADA": "T'has quedat amb el quadrat (o el cub) de la incògnita. De $x^2=k$ encara falta l'arrel per arribar a $x$: comprova sempre quina de les dues quantitats et demanen.",
  "ARRODONIMENT_CONTEXT": "El resultat exacte és aquest, però el context demana un nombre enter. Pensa si cal arrodonir cap amunt (pots de pintura, autocars, caixes) o cap avall (quantes peces senceres en surten).",
  "DADES_MAL_TRIADES": "Has fet servir una dada de l'enunciat que no és la que toca. Torna a llegir què representa cada número abans de col·locar-lo.",
  "DIMENSIO_EXPONENT_MAL": "L'exponent no correspon a la dimensió: les àrees van al quadrat i els volums, al cub. Comprova també les unitats del resultat.",
  "FACTOR_OBLIDAT": "T'has deixat pel camí un dels factors en combinar els exponents.",
  "FACTOR_TRES_VOLUM": "El terç del volum va només amb piràmides i cons. Prismes, cilindres i cubs són base per altura, sense dividir.",
  "MEITAT_OBLIDADA": "Hi ha un factor $2$ pel mig que t'has deixat: radi i diàmetre, semibase i base, semidiagonal i diagonal. Comprova quina de les dues et demanen.",
  "N_MAL_COMPTAT": "Has fet servir un nombre de dades que no és el que toca. Compta'l bé: sovint la trampa és comptar només les dades conegudes i oblidar la que es busca.",
  "ORDRE_MULTIPLICACIO_DIVISIO": "La divisió i la multiplicació tenen la mateixa prioritat i es fan d'esquerra a dreta: no es pot agrupar la multiplicació primer perquè \"queda més bé\".",
  "PAPERS_INTERCANVIATS": "Has intercanviat les dues magnituds: torna a llegir quina depèn de quina a l'enunciat.",
  "PAS_INTERMEDI_PER_RESPOSTA": "El valor que has triat és correcte, però és un pas intermedi, no el que et demanen. Torna a llegir la pregunta i mira quina magnitud has d'acabar donant: sovint només falta una operació més.",
  "PI_OBLIDAT": "Falta $\\pi$: qualsevol longitud, àrea o volum que surti d'un cercle en porta. La circumferència és $2\\pi r$ i el cercle, $\\pi r^2$.",
  "POTENCIA_COM_PRODUCTE": "$x^2$ no és $2x$: és $x\\cdot x$. Prova-ho amb $x=3$, que dona $9$ i no $6$.",
  "POTENCIA_PRODUCTE_UN_FACTOR": "L'exponent afecta TOTS els factors del producte, no només un: $(a\\cdot b)^n=a^n\\cdot b^n$.",
  "PRODUCTE_MAL": "Has multiplicat els dos nombres que et donaven en comptes d'aïllar la incògnita amb els productes creuats.",
  "PRODUCTE_PER_SUMA": "Has sumat on tocava multiplicar (o al revés). Torna a llegir quina operació es fa sobre les dades.",
  "SIGNE_TERME_INDEPENDENT": "Revisa el signe del terme independent (el que no porta $x$): és fàcil perdre'l en sumar o restar.",
  "SUMA_CATETS_SENSE_QUADRAT": "Has sumat els costats directament. Pitàgores diu que es sumen els seus QUADRATS, i al final es fa l'arrel del resultat.",
  "SUMA_DE_PARTS_INCOMPLETA": "L'àrea total d'un cos és la suma de TOTES les seves cares. Has calculat bé una part (la base, o la lateral) però encara falta sumar-hi l'altra.",
  "TERME_OBLIDAT_OPERACIO": "T'has deixat algun terme pel camí en combinar els polinomis: revisa'ls tots un per un, grau a grau."
 },
 "items": [
  {
   "id": "363a",
   "ex": 363,
   "ap": "a",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula l'àrea total d'aquest cub. Recorda: té $6$ cares quadrades iguals, així que $A=6a^2$.",
   "enunciat": "Aresta $a=2$ cm.",
   "opcions": [
    "$24$ cm$^2$",
    "$4$ cm$^2$",
    "$8$ cm$^3$",
    "$12$ cm$^2$"
   ],
   "pistes": [
    "Una cara és un quadrat de costat $2$: $2^2=4$ cm$^2$.",
    "Hi ha $6$ cares: $6\\cdot4$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiJDQkIGNtJF4yJCDDqXMgVU5BIGNhcmEuIEVsIGN1YiBlbiB0w6kgJDYkLiIsICJIYXMgY2FsY3VsYXQgZWwgdm9sdW0sICRhXjMkLiBMJ8OgcmVhIMOpcyBsYSBzdXBlcmbDrWNpZSBkZSBsZXMgJDYkIGNhcmVzLCBpIHZhIGVuIGNtJF4yJC4iLCAiSGFzIGZldCAkNlxcY2RvdDIkOiBjYWwgZWxldmFyIGwnYXJlc3RhIGFsIHF1YWRyYXQsICQyXjI9NCQsIGFiYW5zIGRlIG11bHRpcGxpY2FyIHBlciAkNiQuIl0sICJlcnIiOiBbIiIsICJTVU1BX0RFX1BBUlRTX0lOQ09NUExFVEEiLCAiRElNRU5TSU9fRVhQT05FTlRfTUFMIiwgIlBPVEVOQ0lBX0NPTV9QUk9EVUNURSJdLCAicmVzIjogWyIkQT02YV4yPTZcXGNkb3QyXjI9NlxcY2RvdDQ9MjQkIGNtJF4yJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 158 191\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cub d'aresta 2 cm, dibuixat en perspectiva.</title><g transform=\"translate(14.0,48.0)\"><polygon points=\"0.0,0.0 96.0,0.0 96.0,96.0 0.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,0.0 34.0,-34.0 130.0,-34.0 96.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"96.0,0.0 130.0,-34.0 130.0,62.0 96.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"96.0\" x2=\"34.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"34.0\" y2=\"-34.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"130.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"98.5\" x2=\"0.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"96.0\" y1=\"98.5\" x2=\"96.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"112.0\" x2=\"96.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"108.0\" x2=\"4.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"92.0\" y1=\"108.0\" x2=\"100.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"48\" y=\"126.4\" text-anchor=\"middle\" class=\"fig-etq\">2 cm</text></g></svg>"
  },
  {
   "id": "363b",
   "ex": 363,
   "ap": "b",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula l'àrea total d'aquest cub. Recorda: té $6$ cares quadrades iguals, així que $A=6a^2$.",
   "enunciat": "Aresta $a=5$ cm.",
   "opcions": [
    "$150$ cm$^2$",
    "$25$ cm$^2$",
    "$30$ cm$^2$",
    "$125$ cm$^3$"
   ],
   "pistes": [
    "Una cara és un quadrat de costat $5$: $5^2=25$ cm$^2$.",
    "Hi ha $6$ cares: $6\\cdot25$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiJDI1JCBjbSReMiQgw6lzIFVOQSBjYXJhLiBFbCBjdWIgZW4gdMOpICQ2JC4iLCAiSGFzIGZldCAkNlxcY2RvdDUkOiBjYWwgZWxldmFyIGwnYXJlc3RhIGFsIHF1YWRyYXQsICQ1XjI9MjUkLCBhYmFucyBkZSBtdWx0aXBsaWNhciBwZXIgJDYkLiIsICJIYXMgY2FsY3VsYXQgZWwgdm9sdW0sICRhXjMkLiBMJ8OgcmVhIMOpcyBsYSBzdXBlcmbDrWNpZSBkZSBsZXMgJDYkIGNhcmVzLCBpIHZhIGVuIGNtJF4yJC4iXSwgImVyciI6IFsiIiwgIlNVTUFfREVfUEFSVFNfSU5DT01QTEVUQSIsICJQT1RFTkNJQV9DT01fUFJPRFVDVEUiLCAiRElNRU5TSU9fRVhQT05FTlRfTUFMIl0sICJyZXMiOiBbIiRBPTZhXjI9NlxcY2RvdDVeMj02XFxjZG90MjU9MTUwJCBjbSReMiQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 158 191\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cub d'aresta 5 cm, dibuixat en perspectiva.</title><g transform=\"translate(14.0,48.0)\"><polygon points=\"0.0,0.0 96.0,0.0 96.0,96.0 0.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,0.0 34.0,-34.0 130.0,-34.0 96.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"96.0,0.0 130.0,-34.0 130.0,62.0 96.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"96.0\" x2=\"34.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"34.0\" y2=\"-34.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"130.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"98.5\" x2=\"0.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"96.0\" y1=\"98.5\" x2=\"96.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"112.0\" x2=\"96.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"108.0\" x2=\"4.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"92.0\" y1=\"108.0\" x2=\"100.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"48\" y=\"126.4\" text-anchor=\"middle\" class=\"fig-etq\">5 cm</text></g></svg>"
  },
  {
   "id": "170a",
   "ex": 170,
   "ap": "a",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula l'àrea total d'aquest prisma recte:",
   "enunciat": "Calcula l'àrea total d'aquest prisma recte: un ortoedre (prisma recte de base rectangular) d'arestes $7$ cm, $2$ cm i $4$ cm.",
   "opcions": [
    "$50$ cm$^2$",
    "$56$ cm$^2$",
    "$100$ cm$^2$",
    "$84$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'un ortoedre és la suma de les seves $6$ cares: $3$ parelles de rectangles iguals.",
    "$A=2(a\\cdot b+a\\cdot c+b\\cdot c)$, amb $a=7$, $b=2$, $c=4$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJBcXVlc3Qgw6lzIGVsIHJlc3VsdGF0IGRlICQ3XFxjZG90Mis3XFxjZG90NCsyXFxjZG90NCQgc2Vuc2UgbXVsdGlwbGljYXIgcGVyICQyJDogY2FkYSBjYXJhIGQndW4gb3J0b2VkcmUgw6lzIGlndWFsIGEgbGEgc2V2YSBvcG9zYWRhLCBhaXjDrSBxdWUgY2FsIGNvbXB0YXItbGVzIHRvdGVzIGR1ZXMuIiwgIkFxdWVzdCDDqXMgZWwgdm9sdW0sICQ3XFxjZG90MlxcY2RvdDQkLiBMJ8OgcmVhIHRvdGFsIMOpcyBsYSBzdW1hIGRlIGxlcyBzaXMgY2FyZXMuIiwgIiIsICJUJ2hhcyBkZWl4YXQgbGEgcGFyZWxsYSBkZSBjYXJlcyBkZSAkMlxcdGltZXM0JC4gVW4gb3J0b2VkcmUgdMOpIHRyZXMgcGFyZWxsZXMgZGUgY2FyZXMuIl0sICJlcnIiOiBbIlBPVEVOQ0lBX1BST0RVQ1RFX1VOX0ZBQ1RPUiIsICJESU1FTlNJT19FWFBPTkVOVF9NQUwiLCAiIiwgIkZBQ1RPUl9PQkxJREFUIl0sICJyZXMiOiBbIiRBPTIoN1xcY2RvdDIrN1xcY2RvdDQrMlxcY2RvdDQpPTIoMTQrMjgrOCkkIiwgIiRBPTJcXGNkb3Q1MD0xMDAkIGNtJF4yJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 249 156\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Ortoedre d'arestes 7 cm, 2 cm i 4 cm, en perspectiva.</title><g transform=\"translate(64.6,45.4)\"><polygon points=\"0.0,0.0 110.0,0.0 110.0,62.9 0.0,62.9\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,0.0 31.4,-31.4 141.4,-31.4 110.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"110.0,0.0 141.4,-31.4 141.4,31.4 110.0,62.9\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"65.4\" x2=\"0.0\" y2=\"82.4\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"110.0\" y1=\"65.4\" x2=\"110.0\" y2=\"82.4\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"78.9\" x2=\"110.0\" y2=\"78.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"74.9\" x2=\"4.0\" y2=\"82.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"106.0\" y1=\"74.9\" x2=\"114.0\" y2=\"82.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"0.0\" x2=\"-19.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"62.9\" x2=\"-19.5\" y2=\"62.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-16.0\" y1=\"0.0\" x2=\"-16.0\" y2=\"62.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-12.0\" y1=\"-4.0\" x2=\"-20.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-12.0\" y1=\"58.9\" x2=\"-20.0\" y2=\"66.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"111.8\" y1=\"1.8\" x2=\"122.4\" y2=\"12.4\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"143.2\" y1=\"-29.7\" x2=\"153.8\" y2=\"-19.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"119.9\" y1=\"9.9\" x2=\"151.3\" y2=\"-21.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"114.2\" y1=\"9.9\" x2=\"125.6\" y2=\"9.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"145.7\" y1=\"-21.5\" x2=\"157.0\" y2=\"-21.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"55\" y=\"93.2\" text-anchor=\"middle\" class=\"fig-etq\">7 cm</text><text x=\"-36\" y=\"34.8\" text-anchor=\"middle\" class=\"fig-etq\">4 cm</text><text x=\"157.3\" y=\"3.7\" text-anchor=\"middle\" class=\"fig-etq petita\">2 cm</text></g></svg>"
  },
  {
   "id": "170b",
   "ex": 170,
   "ap": "b",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula l'àrea total d'aquest prisma recte:",
   "enunciat": "Calcula l'àrea total d'aquest prisma recte: un prisma de base triangular equilàtera de $5$ cm de costat i $9$ cm d'altura.",
   "opcions": [
    "$135$ cm$^2$",
    "$\\approx178{,}30$ cm$^2$",
    "$\\approx146{,}25$ cm$^2$",
    "$\\approx156{,}65$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'un prisma és $2\\cdot A_{\\text{base}}+A_{\\text{lateral}}$, amb $A_{\\text{lateral}}=\\text{perímetre de la base}\\cdot\\text{altura}$. La base és un triangle equilàter: $A_{\\text{base}}=\\dfrac{c^2\\sqrt3}{4}$.",
    "$A_{\\text{base}}=\\dfrac{5^2\\sqrt3}{4}$ i $A_{\\text{lateral}}=(3\\cdot5)\\cdot9$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJBaXjDsiDDqXMgbm9tw6lzIGwnw6ByZWEgbGF0ZXJhbCwgJDE1XFxjZG90OSQuIEZhbHRlbiBsZXMgZHVlcyBiYXNlcy4iLCAiSGFzIGZldCBsYSBiYXNlIHNlbnNlIGRpdmlkaXIgcGVyICQyJC4gRWwgdHJpYW5nbGUgZmEgJFxcZGZyYWN7NVxcY2RvdDR7LH0zM317Mn1cXGFwcHJveDEweyx9ODMkIGNtJF4yJC4iLCAiRmFsdGEgY29tcHRhciBsZXMgRFVFUyBiYXNlcyB0cmlhbmd1bGFycywgbm8gbm9tw6lzIHVuYTogbCfDoHJlYSB0b3RhbCBpbmNsb3UgJDJcXGNkb3QgQV97XFx0ZXh0e2Jhc2V9fSQsIG5vICQxJCBzb2xhLiIsICIiXSwgImVyciI6IFsiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICJNRUlUQVRfT0JMSURBREEiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiXSwgInJlcyI6IFsiJEFfe1xcdGV4dHtiYXNlfX09XFxkZnJhY3s1XjJcXHNxcnQzfXs0fVxcYXBwcm94MTB7LH04MyQgY20kXjIkIiwgIiRBX3tcXHRleHR7bGF0ZXJhbH19PTE1XFxjZG90OT0xMzUkIGNtJF4yJCIsICIkQV97XFx0ZXh0e3RvdGFsfX09MlxcY2RvdDEweyx9ODMrMTM1XFxhcHByb3gxNTZ7LH02NSQgY20kXjIkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 159 242\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Prisma recte de base triangular regular, dibuixat en perspectiva.</title><g transform=\"translate(53.8,183.3)\"><polygon points=\"0.0,-19.3 39.8,9.7 -39.8,9.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-19.3 39.8,9.7 39.8,-140.3 0.0,-169.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"39.8,9.7 -39.8,9.7 -39.8,-140.3 39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"-39.8,9.7 0.0,-19.3 0.0,-169.3 -39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-169.3 39.8,-140.3 -39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"55.8\" y1=\"-169.3\" x2=\"55.8\" y2=\"9.7\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"39.8\" y1=\"12.2\" x2=\"39.8\" y2=\"31.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-39.8\" y1=\"12.2\" x2=\"-39.8\" y2=\"31.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"39.8\" y1=\"27.7\" x2=\"-39.8\" y2=\"27.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"43.8\" y1=\"23.7\" x2=\"35.8\" y2=\"31.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-35.8\" y1=\"23.7\" x2=\"-43.8\" y2=\"31.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"75.8\" y=\"-76.5\" text-anchor=\"middle\" class=\"fig-etq\">9 cm</text><text x=\"0\" y=\"42\" text-anchor=\"middle\" class=\"fig-etq\">5 cm</text></g></svg>"
  },
  {
   "id": "170c",
   "ex": 170,
   "ap": "c",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula l'àrea total d'aquest prisma recte:",
   "enunciat": "Calcula l'àrea total d'aquest prisma recte: un prisma de base hexagonal regular de $6$ cm de costat i $5{,}2$ cm d'apotema, amb $8$ cm d'altura.",
   "opcions": [
    "$381{,}6$ cm$^2$",
    "$288$ cm$^2$",
    "$475{,}2$ cm$^2$",
    "$662{,}4$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'un prisma és $2\\cdot A_{\\text{base}}+A_{\\text{lateral}}$, amb $A_{\\text{lateral}}=\\text{perímetre de la base}\\cdot\\text{altura}$. La base és un hexàgon regular: $A_{\\text{base}}=\\dfrac{\\text{perímetre}\\cdot\\text{apotema}}{2}$.",
    "Perímetre de la base: $6\\cdot6=36$ cm. Llavors $A_{\\text{base}}=\\dfrac{36\\cdot5{,}2}{2}$ i $A_{\\text{lateral}}=36\\cdot8$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJTZW1ibGEgcXVlIG5vbcOpcyBoYXMgY29tcHRhdCBVTkEgYmFzZSBoZXhhZ29uYWwgZW4gbGxvYyBkZSBkdWVzOiB1biBwcmlzbWEgc2VtcHJlIGVuIHTDqSBkdWVzLCB1bmEgYSBjYWRhIGV4dHJlbS4iLCAiQXF1ZXN0IHZhbG9yIMOpcyBub23DqXMgbCfDoHJlYSBsYXRlcmFsICgkMzZcXGNkb3Q4JCk6IGVuY2FyYSBmYWx0YSBzdW1hci1oaSBsZXMgZHVlcyBiYXNlcyBoZXhhZ29uYWxzLiIsICIiLCAiSGFzIGZldCBsZXMgYmFzZXMgc2Vuc2UgZGl2aWRpciBwZXIgJDIkLiBDYWRhIGhleMOgZ29uIGZhICRcXGRmcmFjezM2XFxjZG90NXssfTJ9ezJ9PTkzeyx9NiQgY20kXjIkLiJdLCAiZXJyIjogWyJGQUNUT1JfT0JMSURBVCIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIiIsICJNRUlUQVRfT0JMSURBREEiXSwgInJlcyI6IFsiJEFfe1xcdGV4dHtiYXNlfX09XFxkZnJhY3szNlxcY2RvdDV7LH0yfXsyfT05M3ssfTYkIGNtJF4yJCIsICIkQV97XFx0ZXh0e2xhdGVyYWx9fT0zNlxcY2RvdDg9Mjg4JCBjbSReMiQiLCAiJEFfe1xcdGV4dHt0b3RhbH19PTJcXGNkb3Q5M3ssfTYrMjg4PTQ3NXssfTIkIGNtJF4yJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 307 245\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Prisma recte de base hexagonal regular, dibuixat en perspectiva. Al costat, la base en veritable magnitud amb l'apotema.</title><g transform=\"translate(53.8,180.5)\"><polygon points=\"0.0,-19.3 39.8,-9.7 39.8,9.7 0.0,19.3 -39.8,9.7 -39.8,-9.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polygon points=\"39.8,-9.7 39.8,9.7 39.8,-137.5 39.8,-156.9\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"39.8,9.7 0.0,19.3 0.0,-127.9 39.8,-137.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,19.3 -39.8,9.7 -39.8,-137.5 0.0,-127.9\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"-39.8,9.7 -39.8,-9.7 -39.8,-156.9 -39.8,-137.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-166.5 39.8,-156.9 39.8,-137.5 0.0,-127.9 -39.8,-137.5 -39.8,-156.9\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"55.8\" y1=\"-166.5\" x2=\"55.8\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"157.8,19.3 121.8,19.3 103.8,-11.9 121.8,-43.0 157.8,-43.0 175.8,-11.9\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"139.8\" y1=\"-11.9\" x2=\"139.8\" y2=\"19.3\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"142.3\" y1=\"-11.9\" x2=\"197.3\" y2=\"-11.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"142.3\" y1=\"19.3\" x2=\"197.3\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"193.8\" y1=\"-11.9\" x2=\"193.8\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"189.8\" y1=\"-15.9\" x2=\"197.8\" y2=\"-7.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"189.8\" y1=\"15.3\" x2=\"197.8\" y2=\"23.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"157.8\" y1=\"21.8\" x2=\"157.8\" y2=\"36.8\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"121.8\" y1=\"21.8\" x2=\"121.8\" y2=\"36.8\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"157.8\" y1=\"33.3\" x2=\"121.8\" y2=\"33.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"161.8\" y1=\"29.3\" x2=\"153.8\" y2=\"37.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"125.8\" y1=\"29.3\" x2=\"117.8\" y2=\"37.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"75.8\" y=\"-70.2\" text-anchor=\"middle\" class=\"fig-etq\">8 cm</text><text x=\"219.8\" y=\"6.7\" text-anchor=\"middle\" class=\"fig-etq petita\">5,2 cm</text><text x=\"139.8\" y=\"47.7\" text-anchor=\"middle\" class=\"fig-etq\">6 cm</text><text x=\"139.8\" y=\"-18.9\" text-anchor=\"middle\" class=\"fig-etq fig-etq-nom petita\">base</text></g></svg>"
  },
  {
   "id": "170d",
   "ex": 170,
   "ap": "d",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula l'àrea total d'aquest prisma recte:",
   "enunciat": "Calcula l'àrea total d'aquest prisma recte: un prisma de base pentagonal regular de $5$ cm de costat i $3{,}44$ cm d'apotema, amb $12$ cm d'altura.",
   "opcions": [
    "$300$ cm$^2$",
    "$343$ cm$^2$",
    "$472$ cm$^2$",
    "$386$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'un prisma és $2\\cdot A_{\\text{base}}+A_{\\text{lateral}}$, amb $A_{\\text{lateral}}=\\text{perímetre de la base}\\cdot\\text{altura}$. La base és un pentàgon regular: $A_{\\text{base}}=\\dfrac{\\text{perímetre}\\cdot\\text{apotema}}{2}$.",
    "Perímetre de la base: $5\\cdot5=25$ cm. Llavors $A_{\\text{base}}=\\dfrac{25\\cdot3{,}44}{2}$ i $A_{\\text{lateral}}=25\\cdot12$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJBcXVlc3QgdmFsb3Igw6lzIG5vbcOpcyBsJ8OgcmVhIGxhdGVyYWwgKCQyNVxcY2RvdDEyJCk6IGVuY2FyYSBmYWx0YSBzdW1hci1oaSBsZXMgZHVlcyBiYXNlcyBwZW50YWdvbmFscy4iLCAiU2VtYmxhIHF1ZSBub23DqXMgaGFzIGNvbXB0YXQgVU5BIGJhc2UgcGVudGFnb25hbCBlbiBsbG9jIGRlIGR1ZXMuIiwgIkhhcyBmZXQgbGVzIGJhc2VzIHNlbnNlIGRpdmlkaXIgcGVyICQyJC4gQ2FkYSBwZW50w6Bnb24gZmEgJFxcZGZyYWN7MjVcXGNkb3Qzeyx9NDR9ezJ9PTQzJCBjbSReMiQuIiwgIiJdLCAiZXJyIjogWyJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIkZBQ1RPUl9PQkxJREFUIiwgIk1FSVRBVF9PQkxJREFEQSIsICIiXSwgInJlcyI6IFsiJEFfe1xcdGV4dHtiYXNlfX09XFxkZnJhY3syNVxcY2RvdDN7LH00NH17Mn09NDMkIGNtJF4yJCIsICIkQV97XFx0ZXh0e2xhdGVyYWx9fT0yNVxcY2RvdDEyPTMwMCQgY20kXjIkIiwgIiRBX3tcXHRleHR7dG90YWx9fT0yXFxjZG90NDMrMzAwPTM4NiQgY20kXjIkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 318 244\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Prisma recte de base pentagonal regular, dibuixat en perspectiva. Al costat, la base en veritable magnitud amb l'apotema.</title><g transform=\"translate(57.7,183.3)\"><polygon points=\"0.0,-19.3 43.7,-6.0 27.0,15.6 -27.0,15.6 -43.7,-6.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polygon points=\"43.7,-6.0 27.0,15.6 27.0,-134.4 43.7,-156.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"27.0,15.6 -27.0,15.6 -27.0,-134.4 27.0,-134.4\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"-27.0,15.6 -43.7,-6.0 -43.7,-156.0 -27.0,-134.4\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-169.3 43.7,-156.0 27.0,-134.4 -27.0,-134.4 -43.7,-156.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"59.7\" y1=\"-169.3\" x2=\"59.7\" y2=\"15.6\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"164.9,15.6 122.6,15.6 109.5,-24.6 143.7,-49.5 178.0,-24.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"143.7\" y1=\"-13.5\" x2=\"143.7\" y2=\"15.6\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"146.2\" y1=\"-13.5\" x2=\"201.2\" y2=\"-13.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"146.2\" y1=\"15.6\" x2=\"201.2\" y2=\"15.6\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"197.7\" y1=\"-13.5\" x2=\"197.7\" y2=\"15.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"193.7\" y1=\"-17.5\" x2=\"201.7\" y2=\"-9.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"193.7\" y1=\"11.6\" x2=\"201.7\" y2=\"19.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"164.9\" y1=\"18.1\" x2=\"164.9\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"122.6\" y1=\"18.1\" x2=\"122.6\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"164.9\" y1=\"29.6\" x2=\"122.6\" y2=\"29.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"168.9\" y1=\"25.6\" x2=\"160.9\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"126.6\" y1=\"25.6\" x2=\"118.6\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"85.7\" y=\"-73.5\" text-anchor=\"middle\" class=\"fig-etq\">12 cm</text><text x=\"223.7\" y=\"4\" text-anchor=\"middle\" class=\"fig-etq petita\">3,44 cm</text><text x=\"143.7\" y=\"44\" text-anchor=\"middle\" class=\"fig-etq\">5 cm</text><text x=\"143.7\" y=\"-20.6\" text-anchor=\"middle\" class=\"fig-etq fig-etq-nom petita\">base</text></g></svg>"
  },
  {
   "id": "170e",
   "ex": 170,
   "ap": "e",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula l'àrea total d'aquest prisma recte:",
   "enunciat": "Calcula l'àrea total d'aquest prisma recte: un prisma de $5$ cm d'altura amb la base en forma de triangle rectangle de catets $6$ cm i $8$ cm.",
   "opcions": [
    "$168$ cm$^2$",
    "$118$ cm$^2$",
    "$216$ cm$^2$",
    "$120$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'un prisma és $2\\cdot A_{\\text{base}}+A_{\\text{lateral}}$, amb $A_{\\text{lateral}}=\\text{perímetre de la base}\\cdot\\text{altura}$. La base és un triangle rectangle: per al perímetre et cal també la hipotenusa.",
    "Hipotenusa: $\\sqrt{6^2+8^2}$. Llavors $A_{\\text{base}}=\\dfrac{6\\cdot8}{2}$ i $A_{\\text{lateral}}=(6+8+\\text{hipotenusa})\\cdot5$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiTm8gaGFzIGZldCBzZXJ2aXIgbGEgaGlwb3RlbnVzYSAoJDEwJCBjbSwgcGVyIFBpdMOgZ29yZXMpIGVuIGVsIHBlcsOtbWV0cmUgZGUgbGEgYmFzZTogZWwgcGVyw61tZXRyZSBkZWwgdHJpYW5nbGUgcmVjdGFuZ2xlIMOpcyAkNis4KzEwPTI0JCBjbSwgbm8gJDYrOD0xNCQgY20uIiwgIkhhcyBmZXQgbGVzIGJhc2VzIHNlbnNlIGRpdmlkaXIgcGVyICQyJC4gQ2FkYSB0cmlhbmdsZSBmYSAkXFxkZnJhY3s2XFxjZG90OH17Mn09MjQkIGNtJF4yJC4iLCAiQXF1ZXN0IHZhbG9yIMOpcyBub23DqXMgbCfDoHJlYSBsYXRlcmFsICgkMjRcXGNkb3Q1JCk6IGVuY2FyYSBmYWx0YSBzdW1hci1oaSBsZXMgZHVlcyBiYXNlcyB0cmlhbmd1bGFycy4iXSwgImVyciI6IFsiIiwgIlNJR05FX1RFUk1FX0lOREVQRU5ERU5UIiwgIk1FSVRBVF9PQkxJREFEQSIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIl0sICJyZXMiOiBbIiRBX3tcXHRleHR7YmFzZX19PVxcZGZyYWN7NlxcY2RvdDh9ezJ9PTI0JCBjbSReMiQiLCAiSGlwb3RlbnVzYTogJFxcc3FydHs2XjIrOF4yfT0xMCQgY207IHBlcsOtbWV0cmUgJD0yNCQgY20iLCAiJEFfe1xcdGV4dHt0b3RhbH19PTJcXGNkb3QyNCsyNFxcY2RvdDU9NDgrMTIwPTE2OCQgY20kXjIkIl19"
  },
  {
   "id": "170f",
   "ex": 170,
   "ap": "f",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula l'àrea total d'aquest prisma recte:",
   "enunciat": "Calcula l'àrea total d'aquest prisma recte: un cub d'aresta $7$ cm.",
   "opcions": [
    "$343$ cm$^2$",
    "$196$ cm$^2$",
    "$49$ cm$^2$",
    "$294$ cm$^2$"
   ],
   "pistes": [
    "Totes les cares d'un cub són quadrats iguals.",
    "Calcula l'àrea d'una cara i multiplica-la pel nombre de cares."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyIkN14zPTM0MyQgw6lzIGVsIFZPTFVNIGRlbCBjdWIuIEwnw6ByZWEgdG90YWwgdmEgYW1iIGVsIHF1YWRyYXQ6ICQ2XFxjZG90N14yJC4iLCAiU2VtYmxhIHF1ZSBoYXMgY29tcHRhdCBxdWF0cmUgY2FyZXMuIFVuIGN1YiBlbiB0w6kgc2lzOiBsZXMgcXVhdHJlIGxhdGVyYWxzIG3DqXMgbGEgZGUgZGFsdCBpIGxhIGRlIGJhaXguIiwgIkFxdWVzdGEgw6lzIGwnw6ByZWEgZCdVTkEgY2FyYS4gVW4gY3ViIGVuIHTDqSBzaXMsIHRvdGVzIGlndWFscy4iLCAiIl0sICJlcnIiOiBbIkRJTUVOU0lPX0VYUE9ORU5UX01BTCIsICJGQUNUT1JfT0JMSURBVCIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIiJdLCAicmVzIjogWyJDYWRhIGNhcmE6ICQ3XjI9NDkkIGNtJF4yJCIsICIkQV97XFx0ZXh0e3RvdGFsfX09NlxcY2RvdDQ5PTI5NCQgY20kXjIkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 158 191\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cub d'aresta 7 cm, dibuixat en perspectiva.</title><g transform=\"translate(14.0,48.0)\"><polygon points=\"0.0,0.0 96.0,0.0 96.0,96.0 0.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,0.0 34.0,-34.0 130.0,-34.0 96.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"96.0,0.0 130.0,-34.0 130.0,62.0 96.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"96.0\" x2=\"34.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"34.0\" y2=\"-34.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"130.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"98.5\" x2=\"0.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"96.0\" y1=\"98.5\" x2=\"96.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"112.0\" x2=\"96.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"108.0\" x2=\"4.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"92.0\" y1=\"108.0\" x2=\"100.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"48\" y=\"126.4\" text-anchor=\"middle\" class=\"fig-etq\">7 cm</text></g></svg>"
  },
  {
   "id": "170g",
   "ex": 170,
   "ap": "g",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula l'àrea total d'aquest prisma recte:",
   "enunciat": "Calcula l'àrea total d'aquest prisma recte: un prisma de base hexagonal regular de $8$ cm de costat i $6{,}93$ cm d'apotema, amb $12$ cm d'altura.",
   "opcions": [
    "$576$ cm$^2$",
    "$908{,}64$ cm$^2$",
    "$742{,}32$ cm$^2$",
    "$332{,}64$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'un prisma és $2\\cdot A_{\\text{base}}+A_{\\text{lateral}}$, amb $A_{\\text{lateral}}=\\text{perímetre de la base}\\cdot\\text{altura}$. La base és un hexàgon regular: $A_{\\text{base}}=\\dfrac{\\text{perímetre}\\cdot\\text{apotema}}{2}$.",
    "Perímetre de la base: $6\\cdot8=48$ cm. Llavors $A_{\\text{base}}=\\dfrac{48\\cdot6{,}93}{2}$ i $A_{\\text{lateral}}=48\\cdot12$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJBcXVlc3QgdmFsb3Igw6lzIG5vbcOpcyBsJ8OgcmVhIGxhdGVyYWwgKCQ0OFxcY2RvdDEyJCk6IGZhbHRlbiBsZXMgZHVlcyBiYXNlcyBoZXhhZ29uYWxzLiIsICIiLCAiTm9tw6lzIGhhcyBjb21wdGF0IHVuYSBiYXNlLiBVbiBwcmlzbWEgZW4gdMOpIGR1ZXMsIHVuYSBhIGNhZGEgZXh0cmVtLiIsICJBcXVlc3RhIMOpcyBsJ8OgcmVhIGRlIGxlcyBkdWVzIGJhc2VzOiBlbmNhcmEgZmFsdGEgc3VtYXItaGkgbGEgbGF0ZXJhbC4iXSwgImVyciI6IFsiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiLCAiRkFDVE9SX09CTElEQVQiLCAiUEFTX0lOVEVSTUVESV9QRVJfUkVTUE9TVEEiXSwgInJlcyI6IFsiJEFfe1xcdGV4dHtiYXNlfX09XFxkZnJhY3s0OFxcY2RvdDZ7LH05M317Mn09MTY2eyx9MzIkIGNtJF4yJCIsICIkQV97XFx0ZXh0e2xhdGVyYWx9fT00OFxcY2RvdDEyPTU3NiQgY20kXjIkIiwgIiRBX3tcXHRleHR7dG90YWx9fT0yXFxjZG90MTY2eyx9MzIrNTc2PTkwOHssfTY0JCBjbSReMiQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 311 248\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Prisma recte de base hexagonal regular, dibuixat en perspectiva. Al costat, la base en veritable magnitud amb l'apotema.</title><g transform=\"translate(53.8,183.3)\"><polygon points=\"0.0,-19.3 39.8,-9.7 39.8,9.7 0.0,19.3 -39.8,9.7 -39.8,-9.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polygon points=\"39.8,-9.7 39.8,9.7 39.8,-140.3 39.8,-159.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"39.8,9.7 0.0,19.3 0.0,-130.7 39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,19.3 -39.8,9.7 -39.8,-140.3 0.0,-130.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"-39.8,9.7 -39.8,-9.7 -39.8,-159.7 -39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-169.3 39.8,-159.7 39.8,-140.3 0.0,-130.7 -39.8,-140.3 -39.8,-159.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"55.8\" y1=\"-169.3\" x2=\"55.8\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"157.8,19.3 121.8,19.3 103.8,-11.9 121.8,-43.0 157.8,-43.0 175.8,-11.9\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"139.8\" y1=\"-11.9\" x2=\"139.8\" y2=\"19.3\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"142.3\" y1=\"-11.9\" x2=\"197.3\" y2=\"-11.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"142.3\" y1=\"19.3\" x2=\"197.3\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"193.8\" y1=\"-11.9\" x2=\"193.8\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"189.8\" y1=\"-15.9\" x2=\"197.8\" y2=\"-7.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"189.8\" y1=\"15.3\" x2=\"197.8\" y2=\"23.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"157.8\" y1=\"21.8\" x2=\"157.8\" y2=\"36.8\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"121.8\" y1=\"21.8\" x2=\"121.8\" y2=\"36.8\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"157.8\" y1=\"33.3\" x2=\"121.8\" y2=\"33.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"161.8\" y1=\"29.3\" x2=\"153.8\" y2=\"37.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"125.8\" y1=\"29.3\" x2=\"117.8\" y2=\"37.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"81.8\" y=\"-71.6\" text-anchor=\"middle\" class=\"fig-etq\">12 cm</text><text x=\"219.8\" y=\"6.7\" text-anchor=\"middle\" class=\"fig-etq petita\">6,93 cm</text><text x=\"139.8\" y=\"47.7\" text-anchor=\"middle\" class=\"fig-etq\">8 cm</text><text x=\"139.8\" y=\"-18.9\" text-anchor=\"middle\" class=\"fig-etq fig-etq-nom petita\">base</text></g></svg>"
  },
  {
   "id": "170h",
   "ex": 170,
   "ap": "h",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula l'àrea total d'aquest prisma recte:",
   "enunciat": "Calcula l'àrea total d'aquest prisma recte: un prisma de base hexagonal regular de $5$ cm de costat i $4{,}25$ cm d'apotema, amb $11$ cm d'altura.",
   "opcions": [
    "$330$ cm$^2$",
    "$457{,}5$ cm$^2$",
    "$127{,}5$ cm$^2$",
    "$393{,}75$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'un prisma és $2\\cdot A_{\\text{base}}+A_{\\text{lateral}}$, amb $A_{\\text{lateral}}=\\text{perímetre de la base}\\cdot\\text{altura}$. La base és un hexàgon regular: $A_{\\text{base}}=\\dfrac{\\text{perímetre}\\cdot\\text{apotema}}{2}$.",
    "Perímetre de la base: $6\\cdot5=30$ cm. Llavors $A_{\\text{base}}=\\dfrac{30\\cdot4{,}25}{2}$ i $A_{\\text{lateral}}=30\\cdot11$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJBcXVlc3QgdmFsb3Igw6lzIG5vbcOpcyBsJ8OgcmVhIGxhdGVyYWwgKCQzMFxcY2RvdDExJCkuIiwgIiIsICJBcXVlc3RhIMOpcyBsJ8OgcmVhIGRlIGxlcyBkdWVzIGJhc2VzLCBzZW5zZSBsYSBsYXRlcmFsLiIsICJOb23DqXMgaGFzIGNvbXB0YXQgdW5hIGJhc2UgaGV4YWdvbmFsIGVuIGxsb2MgZGUgZHVlcy4iXSwgImVyciI6IFsiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiLCAiUEFTX0lOVEVSTUVESV9QRVJfUkVTUE9TVEEiLCAiRkFDVE9SX09CTElEQVQiXSwgInJlcyI6IFsiJEFfe1xcdGV4dHtiYXNlfX09XFxkZnJhY3szMFxcY2RvdDR7LH0yNX17Mn09NjN7LH03NSQgY20kXjIkIiwgIiRBX3tcXHRleHR7bGF0ZXJhbH19PTMwXFxjZG90MTE9MzMwJCBjbSReMiQiLCAiJEFfe1xcdGV4dHt0b3RhbH19PTJcXGNkb3Q2M3ssfTc1KzMzMD00NTd7LH01JCBjbSReMiQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 311 248\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Prisma recte de base hexagonal regular, dibuixat en perspectiva. Al costat, la base en veritable magnitud amb l'apotema.</title><g transform=\"translate(53.8,183.3)\"><polygon points=\"0.0,-19.3 39.8,-9.7 39.8,9.7 0.0,19.3 -39.8,9.7 -39.8,-9.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polygon points=\"39.8,-9.7 39.8,9.7 39.8,-140.3 39.8,-159.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"39.8,9.7 0.0,19.3 0.0,-130.7 39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,19.3 -39.8,9.7 -39.8,-140.3 0.0,-130.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"-39.8,9.7 -39.8,-9.7 -39.8,-159.7 -39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-169.3 39.8,-159.7 39.8,-140.3 0.0,-130.7 -39.8,-140.3 -39.8,-159.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"55.8\" y1=\"-169.3\" x2=\"55.8\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"157.8,19.3 121.8,19.3 103.8,-11.9 121.8,-43.0 157.8,-43.0 175.8,-11.9\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"139.8\" y1=\"-11.9\" x2=\"139.8\" y2=\"19.3\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"142.3\" y1=\"-11.9\" x2=\"197.3\" y2=\"-11.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"142.3\" y1=\"19.3\" x2=\"197.3\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"193.8\" y1=\"-11.9\" x2=\"193.8\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"189.8\" y1=\"-15.9\" x2=\"197.8\" y2=\"-7.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"189.8\" y1=\"15.3\" x2=\"197.8\" y2=\"23.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"157.8\" y1=\"21.8\" x2=\"157.8\" y2=\"36.8\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"121.8\" y1=\"21.8\" x2=\"121.8\" y2=\"36.8\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"157.8\" y1=\"33.3\" x2=\"121.8\" y2=\"33.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"161.8\" y1=\"29.3\" x2=\"153.8\" y2=\"37.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"125.8\" y1=\"29.3\" x2=\"117.8\" y2=\"37.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"81.8\" y=\"-71.6\" text-anchor=\"middle\" class=\"fig-etq\">11 cm</text><text x=\"219.8\" y=\"6.7\" text-anchor=\"middle\" class=\"fig-etq petita\">4,25 cm</text><text x=\"139.8\" y=\"47.7\" text-anchor=\"middle\" class=\"fig-etq\">5 cm</text><text x=\"139.8\" y=\"-18.9\" text-anchor=\"middle\" class=\"fig-etq fig-etq-nom petita\">base</text></g></svg>"
  },
  {
   "id": "170i",
   "ex": 170,
   "ap": "i",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula l'àrea total d'aquest prisma recte:",
   "enunciat": "Calcula l'àrea total d'aquest prisma recte: un prisma de base octogonal regular de $6$ cm de costat i $7{,}24$ cm d'apotema, amb $15$ cm d'altura.",
   "opcions": [
    "$720$ cm$^2$",
    "$1067{,}52$ cm$^2$",
    "$893{,}76$ cm$^2$",
    "$800{,}64$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'un prisma és $2\\cdot A_{\\text{base}}+A_{\\text{lateral}}$, amb $A_{\\text{lateral}}=\\text{perímetre de la base}\\cdot\\text{altura}$. La base és un octàgon regular: $A_{\\text{base}}=\\dfrac{\\text{perímetre}\\cdot\\text{apotema}}{2}$.",
    "Un octàgon té VUIT costats: el perímetre és $8\\cdot6=48$ cm. Llavors $A_{\\text{base}}=\\dfrac{48\\cdot7{,}24}{2}$ i $A_{\\text{lateral}}=48\\cdot15$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJBcXVlc3QgdmFsb3Igw6lzIG5vbcOpcyBsJ8OgcmVhIGxhdGVyYWwgKCQ0OFxcY2RvdDE1JCkuIiwgIiIsICJOb23DqXMgaGFzIGNvbXB0YXQgdW5hIGJhc2Ugb2N0b2dvbmFsIGVuIGxsb2MgZGUgZHVlcy4iLCAiU2VtYmxhIHF1ZSBoYXMgZmV0IHNlcnZpciBzaXMgY29zdGF0cyBlbiBjb21wdGVzIGRlIHZ1aXQ6IGVsIHBlcsOtbWV0cmUgZCd1biBvY3TDoGdvbiBkZSBjb3N0YXQgJDYkIMOpcyAkOFxcY2RvdDY9NDgkIGNtLiJdLCAiZXJyIjogWyJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIiIsICJGQUNUT1JfT0JMSURBVCIsICJOX01BTF9DT01QVEFUIl0sICJyZXMiOiBbIiRBX3tcXHRleHR7YmFzZX19PVxcZGZyYWN7NDhcXGNkb3Q3eyx9MjR9ezJ9PTE3M3ssfTc2JCBjbSReMiQiLCAiJEFfe1xcdGV4dHtsYXRlcmFsfX09NDhcXGNkb3QxNT03MjAkIGNtJF4yJCIsICIkQV97XFx0ZXh0e3RvdGFsfX09MlxcY2RvdDE3M3ssfTc2KzcyMD0xXFwsMDY3eyx9NTIkIGNtJF4yJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 323 248\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Prisma recte de base octogonal regular, dibuixat en perspectiva. Al costat, la base en veritable magnitud amb l'apotema.</title><g transform=\"translate(60.0,183.3)\"><polygon points=\"0.0,-19.3 32.5,-13.7 46.0,0.0 32.5,13.7 0.0,19.3 -32.5,13.7 -46.0,0.0 -32.5,-13.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polygon points=\"46.0,0.0 32.5,13.7 32.5,-136.3 46.0,-150.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"32.5,13.7 0.0,19.3 0.0,-130.7 32.5,-136.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,19.3 -32.5,13.7 -32.5,-136.3 0.0,-130.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"-32.5,13.7 -46.0,0.0 -46.0,-150.0 -32.5,-136.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-169.3 32.5,-163.7 46.0,-150.0 32.5,-136.3 0.0,-130.7 -32.5,-136.3 -46.0,-150.0 -32.5,-163.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"62.0\" y1=\"-169.3\" x2=\"62.0\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"1.2\"/><polygon points=\"159.8,19.3 132.2,19.3 112.7,-0.2 112.7,-27.7 132.2,-47.2 159.8,-47.2 179.3,-27.7 179.3,-0.2\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"146.0\" y1=\"-13.9\" x2=\"146.0\" y2=\"19.3\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"148.5\" y1=\"-13.9\" x2=\"203.5\" y2=\"-13.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"148.5\" y1=\"19.3\" x2=\"203.5\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"200.0\" y1=\"-13.9\" x2=\"200.0\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"196.0\" y1=\"-17.9\" x2=\"204.0\" y2=\"-9.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"196.0\" y1=\"15.3\" x2=\"204.0\" y2=\"23.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"159.8\" y1=\"21.8\" x2=\"159.8\" y2=\"36.8\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"132.2\" y1=\"21.8\" x2=\"132.2\" y2=\"36.8\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"159.8\" y1=\"33.3\" x2=\"132.2\" y2=\"33.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"163.8\" y1=\"29.3\" x2=\"155.8\" y2=\"37.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"136.2\" y1=\"29.3\" x2=\"128.2\" y2=\"37.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"88\" y=\"-71.6\" text-anchor=\"middle\" class=\"fig-etq\">15 cm</text><text x=\"226\" y=\"5.6\" text-anchor=\"middle\" class=\"fig-etq petita\">7,24 cm</text><text x=\"146\" y=\"47.7\" text-anchor=\"middle\" class=\"fig-etq\">6 cm</text><text x=\"146\" y=\"-21\" text-anchor=\"middle\" class=\"fig-etq fig-etq-nom petita\">base</text></g></svg>"
  },
  {
   "id": "171",
   "ex": 171,
   "ap": "",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "",
   "enunciat": "Calcula l'àrea total d'un prisma recte de base triangular equilàtera de costat $2$ cm i altura $3$ cm.",
   "opcions": [
    "$\\approx19{,}73$ cm$^2$",
    "$\\approx18$ cm$^2$",
    "$\\approx24{,}93$ cm$^2$",
    "$\\approx21{,}46$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'un prisma és $2\\cdot A_{\\text{base}}+A_{\\text{lateral}}$, amb $A_{\\text{lateral}}=\\text{perímetre de la base}\\cdot\\text{altura}$. La base és un triangle equilàter: $A_{\\text{base}}=\\dfrac{c^2\\sqrt3}{4}$.",
    "$A_{\\text{base}}=\\dfrac{2^2\\sqrt3}{4}$ i $A_{\\text{lateral}}=(3\\cdot2)\\cdot3$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJTZW1ibGEgcXVlIG5vbcOpcyBoYXMgY29tcHRhdCBVTkEgYmFzZSB0cmlhbmd1bGFyIGVuIGxsb2MgZGUgZHVlczogdW4gcHJpc21hIHNlbXByZSBlbiB0w6kgZHVlcy4iLCAiQXF1ZXN0IHZhbG9yIMOpcyBub23DqXMgbCfDoHJlYSBsYXRlcmFsICgkNlxcY2RvdDMkKTogZW5jYXJhIGZhbHRhIHN1bWFyLWhpIGxlcyBkdWVzIGJhc2VzIHRyaWFuZ3VsYXJzLiIsICJIYXMgZmV0IGxhIGJhc2Ugc2Vuc2UgZGl2aWRpciBwZXIgJDIkLiBFbCB0cmlhbmdsZSBmYSAkXFxkZnJhY3syXFxjZG90MXssfTczfXsyfVxcYXBwcm94MXssfTczJCBjbSReMiQuIiwgIiJdLCAiZXJyIjogWyJGQUNUT1JfT0JMSURBVCIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIk1FSVRBVF9PQkxJREFEQSIsICIiXSwgInJlcyI6IFsiJEFfe1xcdGV4dHtiYXNlfX09XFxkZnJhY3syXjJcXHNxcnQzfXs0fVxcYXBwcm94MXssfTczJCBjbSReMiQiLCAiJEFfe1xcdGV4dHtsYXRlcmFsfX09NlxcY2RvdDM9MTgkIGNtJF4yJCIsICIkQV97XFx0ZXh0e3RvdGFsfX1cXGFwcHJveDJcXGNkb3Qxeyx9NzMrMThcXGFwcHJveDIxeyx9NDYkIGNtJF4yJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 159 242\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Prisma recte de base triangular regular, dibuixat en perspectiva.</title><g transform=\"translate(53.8,183.3)\"><polygon points=\"0.0,-19.3 39.8,9.7 -39.8,9.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-19.3 39.8,9.7 39.8,-140.3 0.0,-169.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"39.8,9.7 -39.8,9.7 -39.8,-140.3 39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"-39.8,9.7 0.0,-19.3 0.0,-169.3 -39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-169.3 39.8,-140.3 -39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"55.8\" y1=\"-169.3\" x2=\"55.8\" y2=\"9.7\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"39.8\" y1=\"12.2\" x2=\"39.8\" y2=\"31.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-39.8\" y1=\"12.2\" x2=\"-39.8\" y2=\"31.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"39.8\" y1=\"27.7\" x2=\"-39.8\" y2=\"27.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"43.8\" y1=\"23.7\" x2=\"35.8\" y2=\"31.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-35.8\" y1=\"23.7\" x2=\"-43.8\" y2=\"31.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"75.8\" y=\"-76.5\" text-anchor=\"middle\" class=\"fig-etq\">3 cm</text><text x=\"0\" y=\"42\" text-anchor=\"middle\" class=\"fig-etq\">2 cm</text></g></svg>"
  },
  {
   "id": "172",
   "ex": 172,
   "ap": "",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "",
   "enunciat": "Calcula l'àrea total d'un prisma hexagonal regular de costat $8$ cm i altura $10$ cm.",
   "opcions": [
    "$\\approx646{,}28$ cm$^2$",
    "$864$ cm$^2$",
    "$\\approx812{,}55$ cm$^2$",
    "$\\approx480$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'un prisma és $2\\cdot A_{\\text{base}}+A_{\\text{lateral}}$, amb $A_{\\text{lateral}}=\\text{perímetre de la base}\\cdot\\text{altura}$. Per a l'àrea de l'hexàgon et cal l'apotema, que no et donen: en un hexàgon regular de costat $c$, $a=\\dfrac{c\\sqrt3}{2}$.",
    "Aquí $a=\\dfrac{8\\sqrt3}{2}$ i el perímetre és $6\\cdot8=48$ cm. Llavors $A_{\\text{base}}=\\dfrac{48\\cdot a}{2}$ i $A_{\\text{lateral}}=48\\cdot10$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJTZW1ibGEgcXVlIG5vbcOpcyBoYXMgY29tcHRhdCBVTkEgYmFzZSBoZXhhZ29uYWwgZW4gbGxvYyBkZSBkdWVzLiIsICJIYXMgZmV0IHNlcnZpciBlbCBjb3N0YXQgY29tIHNpIGZvcyBsJ2Fwb3RlbWEuIEwnYXBvdGVtYSDDqXMgJDRcXHNxcnQzXFxhcHByb3g2eyx9OTMkIGNtLCBubyAkOCQgY20uIiwgIiIsICJBcXVlc3QgdmFsb3Igw6lzIG5vbcOpcyBsJ8OgcmVhIGxhdGVyYWwgKCQ0OFxcY2RvdDEwJCk6IGVuY2FyYSBmYWx0YSBzdW1hci1oaSBsZXMgZHVlcyBiYXNlcyBoZXhhZ29uYWxzLiJdLCAiZXJyIjogWyJGQUNUT1JfT0JMSURBVCIsICJBUE9URU1BX0NPU1RBVF9DT05GT1MiLCAiIiwgIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iXSwgInJlcyI6IFsiJGE9XFxkZnJhY3s4XFxzcXJ0M317Mn1cXGFwcHJveDZ7LH05MyQgY20iLCAiJEFfe1xcdGV4dHtiYXNlfX09XFxkZnJhY3s0OFxcY2RvdDZ7LH05M317Mn1cXGFwcHJveDE2NnssfTI4JCBjbSReMiQiLCAiJEFfe1xcdGV4dHtsYXRlcmFsfX09NDhcXGNkb3QxMD00ODAkIGNtJF4yJCIsICIkQV97XFx0ZXh0e3RvdGFsfX1cXGFwcHJveDJcXGNkb3QxNjZ7LH0yOCs0ODBcXGFwcHJveDgxMnssfTU1JCBjbSReMiQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 168 237\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Prisma recte de base hexagonal regular, dibuixat en perspectiva.</title><g transform=\"translate(53.8,171.3)\"><polygon points=\"0.0,-19.3 39.8,-9.7 39.8,9.7 0.0,19.3 -39.8,9.7 -39.8,-9.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polygon points=\"39.8,-9.7 39.8,9.7 39.8,-128.3 39.8,-147.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"39.8,9.7 0.0,19.3 0.0,-118.7 39.8,-128.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,19.3 -39.8,9.7 -39.8,-128.3 0.0,-118.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"-39.8,9.7 -39.8,-9.7 -39.8,-147.7 -39.8,-128.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-157.3 39.8,-147.7 39.8,-128.3 0.0,-118.7 -39.8,-128.3 -39.8,-147.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"55.8\" y1=\"-157.3\" x2=\"55.8\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"40.4\" y1=\"12.1\" x2=\"44.9\" y2=\"30.6\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.6\" y1=\"21.7\" x2=\"5.1\" y2=\"40.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"44.1\" y1=\"27.2\" x2=\"4.2\" y2=\"36.8\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"47.0\" y1=\"22.3\" x2=\"41.1\" y2=\"32.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"7.2\" y1=\"32.0\" x2=\"1.3\" y2=\"41.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"81.8\" y=\"-65.6\" text-anchor=\"middle\" class=\"fig-etq\">10 cm</text><text x=\"17.2\" y=\"48.4\" text-anchor=\"middle\" class=\"fig-etq\">8 cm</text></g></svg>"
  },
  {
   "id": "173",
   "ex": 173,
   "ap": "",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "",
   "enunciat": "Calcula l'àrea total d'un prisma hexagonal regular de costat $6$ cm i altura $10$ cm.",
   "opcions": [
    "$576$ cm$^2$",
    "$\\approx360$ cm$^2$",
    "$\\approx453{,}53$ cm$^2$",
    "$\\approx547{,}06$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'un prisma és $2\\cdot A_{\\text{base}}+A_{\\text{lateral}}$, amb $A_{\\text{lateral}}=\\text{perímetre de la base}\\cdot\\text{altura}$. Per a l'àrea de l'hexàgon et cal l'apotema, que no et donen: en un hexàgon regular de costat $c$, $a=\\dfrac{c\\sqrt3}{2}$.",
    "Aquí $a=\\dfrac{6\\sqrt3}{2}$ i el perímetre és $6\\cdot6=36$ cm. Llavors $A_{\\text{base}}=\\dfrac{36\\cdot a}{2}$ i $A_{\\text{lateral}}=36\\cdot10$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJMJ2Fwb3RlbWEgZCd1biBoZXjDoGdvbiByZWd1bGFyIGRlIGNvc3RhdCAkNiQgY20gw6lzICQzXFxzcXJ0M1xcYXBwcm94NXssfTIkIGNtLCBubyAkNiQgY20uIiwgIkFxdWVzdCB2YWxvciDDqXMgbm9tw6lzIGwnw6ByZWEgbGF0ZXJhbCAoJDM2XFxjZG90MTAkKTogZW5jYXJhIGZhbHRhIHN1bWFyLWhpIGxlcyBkdWVzIGJhc2VzIGhleGFnb25hbHMuIiwgIlNlbWJsYSBxdWUgbm9tw6lzIGhhcyBjb21wdGF0IFVOQSBiYXNlIGhleGFnb25hbCBlbiBsbG9jIGRlIGR1ZXMuIiwgIiJdLCAiZXJyIjogWyJBUE9URU1BX0NPU1RBVF9DT05GT1MiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICJGQUNUT1JfT0JMSURBVCIsICIiXSwgInJlcyI6IFsiJGE9XFxkZnJhY3s2XFxzcXJ0M317Mn1cXGFwcHJveDV7LH0yJCBjbSIsICIkQV97XFx0ZXh0e2Jhc2V9fT1cXGRmcmFjezM2XFxjZG90NXssfTJ9ezJ9XFxhcHByb3g5M3ssfTUzJCBjbSReMiQiLCAiJEFfe1xcdGV4dHtsYXRlcmFsfX09MzZcXGNkb3QxMD0zNjAkIGNtJF4yJCIsICIkQV97XFx0ZXh0e3RvdGFsfX1cXGFwcHJveDJcXGNkb3Q5M3ssfTUzKzM2MFxcYXBwcm94NTQ3eyx9MDYkIGNtJF4yJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 168 249\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Prisma recte de base hexagonal regular, dibuixat en perspectiva.</title><g transform=\"translate(53.8,183.3)\"><polygon points=\"0.0,-19.3 39.8,-9.7 39.8,9.7 0.0,19.3 -39.8,9.7 -39.8,-9.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polygon points=\"39.8,-9.7 39.8,9.7 39.8,-140.3 39.8,-159.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"39.8,9.7 0.0,19.3 0.0,-130.7 39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,19.3 -39.8,9.7 -39.8,-140.3 0.0,-130.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"-39.8,9.7 -39.8,-9.7 -39.8,-159.7 -39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-169.3 39.8,-159.7 39.8,-140.3 0.0,-130.7 -39.8,-140.3 -39.8,-159.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"55.8\" y1=\"-169.3\" x2=\"55.8\" y2=\"19.3\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"40.4\" y1=\"12.1\" x2=\"44.9\" y2=\"30.6\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.6\" y1=\"21.7\" x2=\"5.1\" y2=\"40.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"44.1\" y1=\"27.2\" x2=\"4.2\" y2=\"36.8\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"47.0\" y1=\"22.3\" x2=\"41.1\" y2=\"32.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"7.2\" y1=\"32.0\" x2=\"1.3\" y2=\"41.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"81.8\" y=\"-71.6\" text-anchor=\"middle\" class=\"fig-etq\">10 cm</text><text x=\"17.2\" y=\"48.4\" text-anchor=\"middle\" class=\"fig-etq\">6 cm</text></g></svg>"
  },
  {
   "id": "174",
   "ex": 174,
   "ap": "",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "L'àrea total d'un cub és $24$ cm$^2$. Calcula la longitud de la seva diagonal.",
   "opcions": [
    "$\\approx2{,}83$ cm",
    "$\\approx3{,}46$ cm",
    "$2$ cm",
    "$4$ cm"
   ],
   "pistes": [
    "Un cub té $6$ cares iguals, així que l'aresta compleix $6L^2=24 \\Rightarrow L^2=4 \\Rightarrow L=2$ cm.",
    "La diagonal del cub és $d=L\\sqrt3$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJBcXVlc3RhIMOpcyBsYSBkaWFnb25hbCBkJ3VuYSBDQVJBIGRlbCBjdWIgKCRMXFxzcXJ0MiQpLCBubyBsYSBkaWFnb25hbCBkZWwgY3ViIHNlbmNlciwgcXVlIHRyYXZlc3NhIGwnaW50ZXJpb3IgaSDDqXMgbcOpcyBsbGFyZ2E6ICRkPUxcXHNxcnQzJC4iLCAiIiwgIkFxdWVzdGEgw6lzIGwnYXJlc3RhIGRlbCBjdWIsIG5vIGxhIGRpYWdvbmFsOiBlbmNhcmEgZmFsdGEgbXVsdGlwbGljYXIgcGVyICRcXHNxcnQzJC4iLCAiSGFzIGNhbGN1bGF0ICQyNDo2PTQkLCBxdWUgw6lzIGwnw6ByZWEgZCd1bmEgY2FyYS4gTCdhcmVzdGEgw6lzICRcXHNxcnQ0PTIkIGNtLCBpIGxhIGRpYWdvbmFsLCAkMlxcc3FydDMkLiJdLCAiZXJyIjogWyJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIiIsICJQQVNfSU5URVJNRURJX1BFUl9SRVNQT1NUQSIsICJBUlJFTF9PQkxJREFEQSJdLCAicmVzIjogWyIkTD1cXHNxcnR7MjQ6Nn09XFxzcXJ0ND0yJCBjbSIsICIkZD1MXFxzcXJ0Mz0yXFxzcXJ0M1xcYXBwcm94M3ssfTQ2JCBjbSJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 158 191\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cub d'aresta a, dibuixat en perspectiva.</title><g transform=\"translate(14.0,48.0)\"><polygon points=\"0.0,0.0 96.0,0.0 96.0,96.0 0.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,0.0 34.0,-34.0 130.0,-34.0 96.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"96.0,0.0 130.0,-34.0 130.0,62.0 96.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"96.0\" x2=\"34.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"34.0\" y2=\"-34.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"130.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"98.5\" x2=\"0.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"96.0\" y1=\"98.5\" x2=\"96.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"112.0\" x2=\"96.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"108.0\" x2=\"4.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"92.0\" y1=\"108.0\" x2=\"100.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"48\" y=\"126.4\" text-anchor=\"middle\" class=\"fig-etq\">a</text></g></svg>"
  },
  {
   "id": "175",
   "ex": 175,
   "ap": "",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "L'àrea total d'un cub és $150$ m$^2$. Calcula la longitud de la seva diagonal.",
   "opcions": [
    "$\\approx7{,}07$ m",
    "$\\approx8{,}66$ m",
    "$25$ m",
    "$5$ m"
   ],
   "pistes": [
    "Aresta: $6L^2=150 \\Rightarrow L^2=25 \\Rightarrow L=5$ m.",
    "Diagonal: $d=L\\sqrt3$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJBcXVlc3RhIMOpcyBsYSBkaWFnb25hbCBkJ3VuYSBDQVJBIGRlbCBjdWIgKCRMXFxzcXJ0MiQpLCBubyBsYSBkaWFnb25hbCBkZWwgY3ViIHNlbmNlcjogY2FsICRkPUxcXHNxcnQzJC4iLCAiIiwgIk5vIGhhcyBmZXQgbCdhcnJlbCBxdWFkcmFkYSBkZSAkMTUwOjY9MjUkOiBsJ2FyZXN0YSDDqXMgJEw9XFxzcXJ0ezI1fT01JCBtLCBubyAkMjUkIG0uIiwgIkFxdWVzdGEgw6lzIGwnYXJlc3RhIGRlbCBjdWIsIG5vIGxhIGRpYWdvbmFsOiBlbmNhcmEgZmFsdGEgbXVsdGlwbGljYXIgcGVyICRcXHNxcnQzJC4iXSwgImVyciI6IFsiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiLCAiQVJSRUxfTUFMX0FQTElDQURBIiwgIlBBU19JTlRFUk1FRElfUEVSX1JFU1BPU1RBIl0sICJyZXMiOiBbIiRMPVxcc3FydHsxNTA6Nn09XFxzcXJ0ezI1fT01JCBtIiwgIiRkPUxcXHNxcnQzPTVcXHNxcnQzXFxhcHByb3g4eyx9NjYkIG0iXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 158 191\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cub d'aresta a, dibuixat en perspectiva.</title><g transform=\"translate(14.0,48.0)\"><polygon points=\"0.0,0.0 96.0,0.0 96.0,96.0 0.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,0.0 34.0,-34.0 130.0,-34.0 96.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"96.0,0.0 130.0,-34.0 130.0,62.0 96.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"96.0\" x2=\"34.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"34.0\" y2=\"-34.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"130.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"98.5\" x2=\"0.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"96.0\" y1=\"98.5\" x2=\"96.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"112.0\" x2=\"96.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"108.0\" x2=\"4.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"92.0\" y1=\"108.0\" x2=\"100.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"48\" y=\"126.4\" text-anchor=\"middle\" class=\"fig-etq\">a</text></g></svg>"
  },
  {
   "id": "176a",
   "ex": 176,
   "ap": "a",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "En un estudi d'arquitectura s'ha dissenyat un edifici que té forma de prisma recte, de $20$ m d'altura, amb una base triangular equilàtera de $6$ m de costat.",
   "enunciat": "En un estudi d'arquitectura s'ha dissenyat un edifici que té forma de prisma recte, de $20$ m d'altura, amb una base triangular equilàtera de $6$ m de costat. Quant mesura l'àrea lateral de l'edifici?",
   "opcions": [
    "$240$ m$^2$",
    "$\\approx15{,}59$ m$^2$",
    "$360$ m$^2$",
    "$\\approx391{,}18$ m$^2$"
   ],
   "pistes": [
    "El perímetre de la base triangular és $3\\cdot6=18$ m.",
    "Àrea lateral d'un prisma: perímetre de la base per l'altura."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgY29tcHRhdCBub23DqXMgZG9zIGNvc3RhdHMgZGUgbGEgYmFzZSwgJDEyXFxjZG90MjAkLiBFbCBwZXLDrW1ldHJlIMOpcyAkM1xcY2RvdDY9MTgkIG0uIiwgIkFxdWVzdGEgw6lzIGwnw6ByZWEgZCd1bmEgYmFzZSB0cmlhbmd1bGFyLCBubyBsJ8OgcmVhIGxhdGVyYWw6IGwnw6ByZWEgbGF0ZXJhbCDDqXMgcGVyw61tZXRyZSBwZXIgYWx0dXJhLCBubyBkZXDDqG4gZGUgbGEgZsOzcm11bGEgZGVsIHRyaWFuZ2xlIGVxdWlsw6B0ZXIuIiwgIiIsICJBcXVlc3QgdmFsb3IgamEgaW5jbG91IGxlcyBkdWVzIGJhc2VzIHRyaWFuZ3VsYXJzOiBhcXXDrSBub23DqXMgZXMgZGVtYW5hIGwnw6ByZWEgTEFURVJBTCwgc2Vuc2UgbGVzIGJhc2VzLiJdLCAiZXJyIjogWyJOX01BTF9DT01QVEFUIiwgIlBBU19JTlRFUk1FRElfUEVSX1JFU1BPU1RBIiwgIiIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIl0sICJyZXMiOiBbIiRBX3tcXHRleHR7bGF0ZXJhbH19PTE4XFxjZG90MjAkIiwgIiRBX3tcXHRleHR7bGF0ZXJhbH19PTM2MCQgbSReMiQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 159 242\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Prisma recte de base triangular regular, dibuixat en perspectiva.</title><g transform=\"translate(53.8,183.3)\"><polygon points=\"0.0,-19.3 39.8,9.7 -39.8,9.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-19.3 39.8,9.7 39.8,-140.3 0.0,-169.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"39.8,9.7 -39.8,9.7 -39.8,-140.3 39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"-39.8,9.7 0.0,-19.3 0.0,-169.3 -39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-169.3 39.8,-140.3 -39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"55.8\" y1=\"-169.3\" x2=\"55.8\" y2=\"9.7\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"39.8\" y1=\"12.2\" x2=\"39.8\" y2=\"31.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-39.8\" y1=\"12.2\" x2=\"-39.8\" y2=\"31.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"39.8\" y1=\"27.7\" x2=\"-39.8\" y2=\"27.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"43.8\" y1=\"23.7\" x2=\"35.8\" y2=\"31.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-35.8\" y1=\"23.7\" x2=\"-43.8\" y2=\"31.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"75.8\" y=\"-76.5\" text-anchor=\"middle\" class=\"fig-etq\">20 m</text><text x=\"0\" y=\"42\" text-anchor=\"middle\" class=\"fig-etq\">6 m</text></g></svg>"
  },
  {
   "id": "176b",
   "ex": 176,
   "ap": "b",
   "bloc": "prismes",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "En un estudi d'arquitectura s'ha dissenyat un edifici que té forma de prisma recte, de $20$ m d'altura, amb una base triangular equilàtera de $6$ m de costat.",
   "enunciat": "En un estudi d'arquitectura s'ha dissenyat un edifici que té forma de prisma recte, de $20$ m d'altura, amb una base triangular equilàtera de $6$ m de costat. Quant mesura l'àrea total de l'edifici?",
   "opcions": [
    "$\\approx422{,}35$ m$^2$",
    "$\\approx375{,}59$ m$^2$",
    "$360$ m$^2$",
    "$\\approx391{,}18$ m$^2$"
   ],
   "pistes": [
    "Àrea de la base: $A_{\\text{base}}=\\dfrac{6^2\\sqrt3}{4}\\approx15{,}59$ m$^2$.",
    "Àrea total $=$ àrea lateral (calculada abans, $360$ m$^2$) més les dues bases."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgZmV0IGxhIGJhc2Ugc2Vuc2UgZGl2aWRpciBwZXIgJDIkLiBFbCB0cmlhbmdsZSBmYSAkXFxkZnJhY3s2XFxjZG90NXssfTJ9ezJ9XFxhcHByb3gxNXssfTU5JCBtJF4yJC4iLCAiU2VtYmxhIHF1ZSBub23DqXMgaGFzIGNvbXB0YXQgVU5BIGJhc2UgdHJpYW5ndWxhciBlbiBsbG9jIGRlIGR1ZXMuIiwgIkFxdWVzdCB2YWxvciDDqXMgbm9tw6lzIGwnw6ByZWEgbGF0ZXJhbCAobCdhcGFydGF0IGFudGVyaW9yKTogZW5jYXJhIGZhbHRhIHN1bWFyLWhpIGxlcyBkdWVzIGJhc2VzIHRyaWFuZ3VsYXJzLiIsICIiXSwgImVyciI6IFsiTUVJVEFUX09CTElEQURBIiwgIkZBQ1RPUl9PQkxJREFUIiwgIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iLCAiIl0sICJyZXMiOiBbIiRBX3tcXHRleHR7YmFzZX19PVxcZGZyYWN7Nl4yXFxzcXJ0M317NH1cXGFwcHJveDE1eyx9NTkkIG0kXjIkIiwgIiRBX3tcXHRleHR7dG90YWx9fT0zNjArMlxcY2RvdDE1eyx9NTlcXGFwcHJveDM5MXssfTE4JCBtJF4yJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 159 242\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Prisma recte de base triangular regular, dibuixat en perspectiva.</title><g transform=\"translate(53.8,183.3)\"><polygon points=\"0.0,-19.3 39.8,9.7 -39.8,9.7\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-19.3 39.8,9.7 39.8,-140.3 0.0,-169.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"39.8,9.7 -39.8,9.7 -39.8,-140.3 39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"-39.8,9.7 0.0,-19.3 0.0,-169.3 -39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-169.3 39.8,-140.3 -39.8,-140.3\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"55.8\" y1=\"-169.3\" x2=\"55.8\" y2=\"9.7\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"39.8\" y1=\"12.2\" x2=\"39.8\" y2=\"31.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-39.8\" y1=\"12.2\" x2=\"-39.8\" y2=\"31.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"39.8\" y1=\"27.7\" x2=\"-39.8\" y2=\"27.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"43.8\" y1=\"23.7\" x2=\"35.8\" y2=\"31.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-35.8\" y1=\"23.7\" x2=\"-43.8\" y2=\"31.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"75.8\" y=\"-76.5\" text-anchor=\"middle\" class=\"fig-etq\">20 m</text><text x=\"0\" y=\"42\" text-anchor=\"middle\" class=\"fig-etq\">6 m</text></g></svg>"
  },
  {
   "id": "334a",
   "ex": 334,
   "ap": "a",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula el volum d'aquesta piràmide, a partir de les dades següents. Recorda: $V=\\dfrac{A_{\\text{base}}\\cdot h}{3}$.",
   "enunciat": "Àrea de la base $=12$ cm$^2$; altura $=5$ cm.",
   "opcions": [
    "$17$ cm$^3$",
    "$20$ cm$^3$",
    "$180$ cm$^3$",
    "$60$ cm$^3$"
   ],
   "pistes": [
    "L'àrea de la base ja te la donen: no l'has de calcular.",
    "$V=\\dfrac{12\\cdot 5}{3}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgc3VtYXQgJDEyKzUkLiBBIGxhIGbDs3JtdWxhLCBsJ8OgcmVhIGRlIGxhIGJhc2UgaSBsJ2FsdHVyYSBlcyBtdWx0aXBsaXF1ZW4uIiwgIiIsICJIYXMgbXVsdGlwbGljYXQgcGVyICQzJCBlbiBsbG9jIGRlIGRpdmlkaXIuIExhIHBpcsOgbWlkZSDDqXMgTcOJUyBQRVRJVEEgcXVlIGVsIHByaXNtYSwgbm8gdHJlcyB2ZWdhZGVzIG3DqXMgZ3Jhbi4iLCAiJDEyXFxjZG90IDU9NjAkIMOpcyBlbCB2b2x1bSBkZWwgUFJJU01BIGRlIGxhIG1hdGVpeGEgYmFzZSBpIGFsdHVyYS4gTGEgcGlyw6BtaWRlIG4nw6lzIGxhIHRlcmNlcmEgcGFydC4iXSwgImVyciI6IFsiUFJPRFVDVEVfUEVSX1NVTUEiLCAiIiwgIkZBQ1RPUl9UUkVTX1ZPTFVNIiwgIkZBQ1RPUl9UUkVTX1ZPTFVNIl0sICJyZXMiOiBbIiRWPVxcZGZyYWN7QV97XFx0ZXh0e2Jhc2V9fVxcY2RvdCBofXszfT1cXGRmcmFjezEyXFxjZG90IDV9ezN9PVxcZGZyYWN7NjB9ezN9PTIwJCBjbSReMyQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 205 155\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base quadrangular regular, en perspectiva.</title><g transform=\"translate(140.6,126.0)\"><polygon points=\"0.0,-15.0 50.0,0.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 50.0,0.0 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"1.6\"/><path d=\"M 11.0 0.0 L 11.0 -11.0 L 0.0 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"-112.0\" x2=\"-71.5\" y2=\"-112.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"0.0\" x2=\"-71.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-68.0\" y1=\"-112.0\" x2=\"-68.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-116.0\" x2=\"-72.0\" y2=\"-108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-4.0\" x2=\"-72.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"-101\" y=\"-53.1\" text-anchor=\"middle\" class=\"fig-etq petita\">h = 5 cm</text></g></svg>"
  },
  {
   "id": "334b",
   "ex": 334,
   "ap": "b",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula el volum d'aquesta piràmide, a partir de les dades següents. Recorda: $V=\\dfrac{A_{\\text{base}}\\cdot h}{3}$.",
   "enunciat": "Àrea de la base $=30$ m$^2$; altura $=4$ m.",
   "opcions": [
    "$120$ m$^3$",
    "$360$ m$^3$",
    "$40$ m$^3$",
    "$34$ m$^3$"
   ],
   "pistes": [
    "$V=\\dfrac{A_{\\text{base}}\\cdot h}{3}$.",
    "$\\dfrac{30\\cdot 4}{3}=\\dfrac{120}{3}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJGYWx0YSBkaXZpZGlyIHBlciAkMyQuIiwgIkhhcyBtdWx0aXBsaWNhdCBwZXIgJDMkIGVuIGxsb2MgZGUgZGl2aWRpci4iLCAiIiwgIkhhcyBzdW1hdCAkMzArNCQuIEEgbGEgZsOzcm11bGEsIGwnw6ByZWEgZGUgbGEgYmFzZSBpIGwnYWx0dXJhIGVzIG11bHRpcGxpcXVlbi4iXSwgImVyciI6IFsiRkFDVE9SX1RSRVNfVk9MVU0iLCAiRkFDVE9SX1RSRVNfVk9MVU0iLCAiIiwgIlBST0RVQ1RFX1BFUl9TVU1BIl0sICJyZXMiOiBbIiRWPVxcZGZyYWN7MzBcXGNkb3QgNH17M309XFxkZnJhY3sxMjB9ezN9PTQwJCBtJF4zJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 195 155\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base quadrangular regular, en perspectiva.</title><g transform=\"translate(130.4,126.0)\"><polygon points=\"0.0,-15.0 50.0,0.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 50.0,0.0 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"1.6\"/><path d=\"M 11.0 0.0 L 11.0 -11.0 L 0.0 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"-112.0\" x2=\"-71.5\" y2=\"-112.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"0.0\" x2=\"-71.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-68.0\" y1=\"-112.0\" x2=\"-68.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-116.0\" x2=\"-72.0\" y2=\"-108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-4.0\" x2=\"-72.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"-94\" y=\"-53.1\" text-anchor=\"middle\" class=\"fig-etq petita\">h = 4 m</text></g></svg>"
  },
  {
   "id": "334c",
   "ex": 334,
   "ap": "c",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula el volum d'aquesta piràmide, a partir de les dades següents. Recorda: $V=\\dfrac{A_{\\text{base}}\\cdot h}{3}$.",
   "enunciat": "Àrea de la base $=9$ cm$^2$; altura $=7$ cm.",
   "opcions": [
    "$63$ cm$^3$",
    "$189$ cm$^3$",
    "$16$ cm$^3$",
    "$21$ cm$^3$"
   ],
   "pistes": [
    "$V=\\dfrac{A_{\\text{base}}\\cdot h}{3}$.",
    "$\\dfrac{9\\cdot 7}{3}=\\dfrac{63}{3}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJGYWx0YSBkaXZpZGlyIHBlciAkMyQuIiwgIkhhcyBtdWx0aXBsaWNhdCBwZXIgJDMkIGVuIGxsb2MgZGUgZGl2aWRpci4iLCAiSGFzIHN1bWF0ICQ5KzckLiBBIGxhIGbDs3JtdWxhLCBsJ8OgcmVhIGRlIGxhIGJhc2UgaSBsJ2FsdHVyYSBlcyBtdWx0aXBsaXF1ZW4uIiwgIiJdLCAiZXJyIjogWyJGQUNUT1JfVFJFU19WT0xVTSIsICJGQUNUT1JfVFJFU19WT0xVTSIsICJQUk9EVUNURV9QRVJfU1VNQSIsICIiXSwgInJlcyI6IFsiJFY9XFxkZnJhY3s5XFxjZG90IDd9ezN9PVxcZGZyYWN7NjN9ezN9PTIxJCBjbSReMyQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 205 155\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base quadrangular regular, en perspectiva.</title><g transform=\"translate(140.6,126.0)\"><polygon points=\"0.0,-15.0 50.0,0.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 50.0,0.0 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"1.6\"/><path d=\"M 11.0 0.0 L 11.0 -11.0 L 0.0 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"-112.0\" x2=\"-71.5\" y2=\"-112.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"0.0\" x2=\"-71.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-68.0\" y1=\"-112.0\" x2=\"-68.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-116.0\" x2=\"-72.0\" y2=\"-108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-4.0\" x2=\"-72.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"-101\" y=\"-53.1\" text-anchor=\"middle\" class=\"fig-etq petita\">h = 7 cm</text></g></svg>"
  },
  {
   "id": "335a",
   "ex": 335,
   "ap": "a",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula l'àrea lateral d'aquesta piràmide de base quadrada, a partir de les dades següents. Recorda: $A_{\\text{lat}}=\\dfrac{P_{\\text{base}}\\cdot a_p}{2}$, on $a_p$ és l'apotema de la piràmide.",
   "enunciat": "Perímetre de la base $=20$ cm; apotema de la piràmide $=6$ cm.",
   "opcions": [
    "$40$ cm$^2$",
    "$60$ cm$^2$",
    "$26$ cm$^2$",
    "$120$ cm$^2$"
   ],
   "pistes": [
    "Les cares laterals són triangles: tots junts fan un sol triangle de base el perímetre.",
    "$A_{\\text{lat}}=\\dfrac{20\\cdot 6}{2}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgZGl2aWRpdCBwZXIgJDMkLiBFbCAkMyQgw6lzIGRlIGxhIGbDs3JtdWxhIGRlbCBWT0xVTTsgYXF1w60gw6lzIHVuYSDDoHJlYSBpIGVsIHF1ZSBoaSB2YSDDqXMgZGl2aWRpciBwZXIgJDIkLiIsICIiLCAiSGFzIHN1bWF0ICQyMCs2JC4gQSBsYSBmw7NybXVsYSwgZWwgcGVyw61tZXRyZSBpIGwnYXBvdGVtYSBlcyBtdWx0aXBsaXF1ZW4uIiwgIiQyMFxcY2RvdDY9MTIwJCwgaSBlbmNhcmEgZmFsdGEgZGl2aWRpciBwZXIgJDIkOiBsZXMgY2FyZXMgbGF0ZXJhbHMgc8OzbiB0cmlhbmdsZXMuIl0sICJlcnIiOiBbIkZBQ1RPUl9UUkVTX1ZPTFVNIiwgIiIsICJQUk9EVUNURV9QRVJfU1VNQSIsICJNRUlUQVRfT0JMSURBREEiXSwgInJlcyI6IFsiJEFfe1xcdGV4dHtsYXR9fT1cXGRmcmFje1BcXGNkb3QgYV9wfXsyfT1cXGRmcmFjezIwXFxjZG90IDZ9ezJ9PVxcZGZyYWN7MTIwfXsyfT02MCQgY20kXjIkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 315 169\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base quadrangular regular, en perspectiva. Al costat, una cara lateral en veritable magnitud.</title><g transform=\"translate(64.0,139.7)\"><polygon points=\"0.0,-15.0 50.0,0.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 50.0,0.0 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"116.0,-110.4 70.0,0.0 162.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"116.0\" y1=\"-110.4\" x2=\"116.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><path d=\"M 127.0 0.0 L 127.0 -11.0 L 116.0 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"118.5\" y1=\"-110.4\" x2=\"181.5\" y2=\"-110.4\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"118.5\" y1=\"0.0\" x2=\"181.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"178.0\" y1=\"-110.4\" x2=\"178.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"174.0\" y1=\"-114.4\" x2=\"182.0\" y2=\"-106.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"174.0\" y1=\"-4.0\" x2=\"182.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"211\" y=\"-52.3\" text-anchor=\"middle\" class=\"fig-etq petita\">a = 6 cm</text><text x=\"116\" y=\"-117.5\" text-anchor=\"middle\" class=\"fig-etq fig-etq-nom petita\">una cara</text></g></svg>"
  },
  {
   "id": "335b",
   "ex": 335,
   "ap": "b",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula l'àrea lateral d'aquesta piràmide de base quadrada, a partir de les dades següents. Recorda: $A_{\\text{lat}}=\\dfrac{P_{\\text{base}}\\cdot a_p}{2}$, on $a_p$ és l'apotema de la piràmide.",
   "enunciat": "Perímetre de la base $=24$ m; apotema de la piràmide $=5$ m.",
   "opcions": [
    "$29$ m$^2$",
    "$120$ m$^2$",
    "$40$ m$^2$",
    "$60$ m$^2$"
   ],
   "pistes": [
    "$A_{\\text{lat}}=\\dfrac{P\\cdot a_p}{2}$.",
    "$\\dfrac{24\\cdot 5}{2}=\\dfrac{120}{2}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgc3VtYXQgJDI0KzUkLiBBIGxhIGbDs3JtdWxhLCBlbCBwZXLDrW1ldHJlIGkgbCdhcG90ZW1hIGVzIG11bHRpcGxpcXVlbi4iLCAiJDI0XFxjZG90NT0xMjAkLCBpIGVuY2FyYSBmYWx0YSBkaXZpZGlyIHBlciAkMiQ6IGxlcyBjYXJlcyBsYXRlcmFscyBzw7NuIHRyaWFuZ2xlcy4iLCAiSGFzIGRpdmlkaXQgcGVyICQzJCwgcXVlIMOpcyBlbCBkZSBsYSBmw7NybXVsYSBkZWwgdm9sdW0uIFBlciBhIHVuYSDDoHJlYSBsYXRlcmFsIGVzIGRpdmlkZWl4IHBlciAkMiQuIiwgIiJdLCAiZXJyIjogWyJQUk9EVUNURV9QRVJfU1VNQSIsICJNRUlUQVRfT0JMSURBREEiLCAiRkFDVE9SX1RSRVNfVk9MVU0iLCAiIl0sICJyZXMiOiBbIiRBX3tcXHRleHR7bGF0fX09XFxkZnJhY3syNFxcY2RvdCA1fXsyfT1cXGRmcmFjezEyMH17Mn09NjAkIG0kXjIkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 305 155\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base quadrangular regular, en perspectiva. Al costat, una cara lateral en veritable magnitud.</title><g transform=\"translate(64.0,126.0)\"><polygon points=\"0.0,-15.0 50.0,0.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 50.0,0.0 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"116.0,-76.7 70.0,0.0 162.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"116.0\" y1=\"-76.7\" x2=\"116.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><path d=\"M 127.0 0.0 L 127.0 -11.0 L 116.0 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"118.5\" y1=\"-76.7\" x2=\"181.5\" y2=\"-76.7\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"118.5\" y1=\"0.0\" x2=\"181.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"178.0\" y1=\"-76.7\" x2=\"178.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"174.0\" y1=\"-80.7\" x2=\"182.0\" y2=\"-72.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"174.0\" y1=\"-4.0\" x2=\"182.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"204\" y=\"-35.4\" text-anchor=\"middle\" class=\"fig-etq petita\">a = 5 m</text><text x=\"116\" y=\"-83.7\" text-anchor=\"middle\" class=\"fig-etq fig-etq-nom petita\">una cara</text></g></svg>"
  },
  {
   "id": "177",
   "ex": 177,
   "ap": "",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "",
   "enunciat": "Una piràmide pentagonal regular té la base de costat $4$ cm i apotema $2{,}75$ cm; l'apotema de la piràmide és $11{,}83$ cm. Calcula la seva àrea total.",
   "opcions": [
    "$118{,}3$ cm$^2$",
    "$145{,}8$ cm$^2$",
    "$27{,}5$ cm$^2$",
    "$264{,}1$ cm$^2$"
   ],
   "pistes": [
    "L'àrea total d'una piràmide és $A_{\\text{base}}+A_{\\text{lateral}}$ (una sola base), amb $A_{\\text{lateral}}=\\dfrac{\\text{perímetre de la base}\\cdot\\text{apotema de la piràmide}}{2}$.",
    "Perímetre de la base: $5\\cdot4=20$ cm. Llavors $A_{\\text{base}}=\\dfrac{20\\cdot2{,}75}{2}$ i $A_{\\text{lateral}}=\\dfrac{20\\cdot11{,}83}{2}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJBcXVlc3QgdmFsb3Igw6lzIG5vbcOpcyBsJ8OgcmVhIGxhdGVyYWw6IGVuY2FyYSBmYWx0YSBzdW1hci1oaSBsJ8OgcmVhIGRlIGxhIGJhc2UgcGVudGFnb25hbC4iLCAiIiwgIkFxdWVzdGEgw6lzIG5vbcOpcyBsJ8OgcmVhIGRlIGxhIGJhc2U6IGVuY2FyYSBmYWx0YSBzdW1hci1oaSBsJ8OgcmVhIGxhdGVyYWwuIiwgIlNlbWJsYSBxdWUgbm8gaGFzIGRpdmlkaXQgcGVyICQyJCBsJ8OgcmVhIGxhdGVyYWw6ICRBX3tcXHRleHR7bGF0ZXJhbH19PVxcZGZyYWN7XFx0ZXh0e3BlcsOtbWV0cmV9XFxjZG90XFx0ZXh0e2Fwb3RlbWEgcGlyw6BtaWRlfX17Mn0kLCBubyBzZW5zZSBkaXZpZGlyLiJdLCAiZXJyIjogWyJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIiIsICJTVU1BX0RFX1BBUlRTX0lOQ09NUExFVEEiLCAiTUVJVEFUX09CTElEQURBIl0sICJyZXMiOiBbIiRBX3tcXHRleHR7YmFzZX19PVxcZGZyYWN7MjBcXGNkb3Qyeyx9NzV9ezJ9PTI3eyx9NSQgY20kXjIkIiwgIiRBX3tcXHRleHR7bGF0ZXJhbH19PVxcZGZyYWN7MjBcXGNkb3QxMXssfTgzfXsyfT0xMTh7LH0zJCBjbSReMiQiLCAiJEFfe1xcdGV4dHt0b3RhbH19PTI3eyx9NSsxMTh7LH0zPTE0NXssfTgkIGNtJF4yJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 286 206\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base pentagonal regular, en perspectiva. Al costat, una cara lateral en veritable magnitud.</title><g transform=\"translate(61.6,159.2)\"><polygon points=\"0.0,-15.0 47.6,-4.6 29.4,12.1 -29.4,12.1 -47.6,-4.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 47.6,-4.6 29.4,12.1\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 29.4,12.1 -29.4,12.1\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 -29.4,12.1 -47.6,-4.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"29.4\" y2=\"12.1\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-29.4\" y2=\"12.1\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"113.6,-130.0 91.6,0.0 135.5,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"113.6\" y1=\"-130.0\" x2=\"113.6\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><path d=\"M 124.6 0.0 L 124.6 -11.0 L 113.6 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"116.1\" y1=\"-130.0\" x2=\"155.0\" y2=\"-130.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"116.1\" y1=\"0.0\" x2=\"155.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"151.5\" y1=\"-130.0\" x2=\"151.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"147.5\" y1=\"-134.0\" x2=\"155.5\" y2=\"-126.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"147.5\" y1=\"-4.0\" x2=\"155.5\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"91.6\" y1=\"2.5\" x2=\"91.6\" y2=\"18.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"135.5\" y1=\"2.5\" x2=\"135.5\" y2=\"18.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"91.6\" y1=\"15.0\" x2=\"135.5\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"87.6\" y1=\"11.0\" x2=\"95.6\" y2=\"19.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"131.5\" y1=\"11.0\" x2=\"139.5\" y2=\"19.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"184.5\" y=\"-62.1\" text-anchor=\"middle\" class=\"fig-etq petita\">11,83 cm</text><text x=\"113.6\" y=\"29.4\" text-anchor=\"middle\" class=\"fig-etq\">4 cm</text><text x=\"113.6\" y=\"-137.1\" text-anchor=\"middle\" class=\"fig-etq fig-etq-nom petita\">una cara</text></g></svg>"
  },
  {
   "id": "179a",
   "ex": 179,
   "ap": "a",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Dues piràmides regulars.",
   "enunciat": "Una piràmide quadrangular regular té la base de costat $25$ m i l'apotema de la piràmide fa $34$ m. Calcula la seva àrea total.",
   "opcions": [
    "$4025$ m$^2$",
    "$2325$ m$^2$",
    "$1700$ m$^2$",
    "$625$ m$^2$"
   ],
   "pistes": [
    "L'àrea total d'una piràmide és $A_{\\text{base}}+A_{\\text{lateral}}$ (una sola base), amb $A_{\\text{lateral}}=\\dfrac{\\text{perímetre de la base}\\cdot\\text{apotema de la piràmide}}{2}$.",
    "Perímetre de la base: $4\\cdot25=100$ m. Llavors $A_{\\text{base}}=25^2$ i $A_{\\text{lateral}}=\\dfrac{100\\cdot34}{2}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJTZW1ibGEgcXVlIG5vIGhhcyBkaXZpZGl0IHBlciAkMiQgbCfDoHJlYSBsYXRlcmFsLiIsICIiLCAiQXF1ZXN0YSDDqXMgbm9tw6lzIGwnw6ByZWEgbGF0ZXJhbDogZW5jYXJhIGZhbHRhIHN1bWFyLWhpIGwnw6ByZWEgZGUgbGEgYmFzZSBxdWFkcmFkYS4iLCAiQXF1ZXN0YSDDqXMgbm9tw6lzIGwnw6ByZWEgZGUgbGEgYmFzZTogZW5jYXJhIGZhbHRhIHN1bWFyLWhpIGwnw6ByZWEgbGF0ZXJhbC4iXSwgImVyciI6IFsiTUVJVEFUX09CTElEQURBIiwgIiIsICJTVU1BX0RFX1BBUlRTX0lOQ09NUExFVEEiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyJdLCAicmVzIjogWyIkQV97XFx0ZXh0e2Jhc2V9fT0yNV4yPTYyNSQgbSReMiQiLCAiJEFfe1xcdGV4dHtsYXRlcmFsfX09XFxkZnJhY3sxMDBcXGNkb3QzNH17Mn09MTcwMCQgbSReMiQiLCAiJEFfe1xcdGV4dHt0b3RhbH19PTYyNSsxNzAwPTIzMjUkIG0kXjIkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 284 201\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base quadrangular regular, en perspectiva. Al costat, una cara lateral en veritable magnitud.</title><g transform=\"translate(64.0,154.4)\"><polygon points=\"0.0,-15.0 50.0,0.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 50.0,0.0 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"116.0,-125.1 70.0,0.0 162.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"116.0\" y1=\"-125.1\" x2=\"116.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><path d=\"M 127.0 0.0 L 127.0 -11.0 L 116.0 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"118.5\" y1=\"-125.1\" x2=\"181.5\" y2=\"-125.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"118.5\" y1=\"0.0\" x2=\"181.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"178.0\" y1=\"-125.1\" x2=\"178.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"174.0\" y1=\"-129.1\" x2=\"182.0\" y2=\"-121.1\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"174.0\" y1=\"-4.0\" x2=\"182.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"70.0\" y1=\"2.5\" x2=\"70.0\" y2=\"18.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"162.0\" y1=\"2.5\" x2=\"162.0\" y2=\"18.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"70.0\" y1=\"15.0\" x2=\"162.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"66.0\" y1=\"11.0\" x2=\"74.0\" y2=\"19.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"158.0\" y1=\"11.0\" x2=\"166.0\" y2=\"19.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"193\" y=\"-59.6\" text-anchor=\"middle\" class=\"fig-etq petita\">34 m</text><text x=\"116\" y=\"29.4\" text-anchor=\"middle\" class=\"fig-etq\">25 m</text><text x=\"116\" y=\"-132.2\" text-anchor=\"middle\" class=\"fig-etq fig-etq-nom petita\">una cara</text></g></svg>"
  },
  {
   "id": "179b",
   "ex": 179,
   "ap": "b",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Dues piràmides regulars.",
   "enunciat": "Una piràmide hexagonal regular té la base de costat $6$ m i l'altura de la piràmide (no l'apotema) fa $9$ m. Calcula la seva àrea total.",
   "opcions": [
    "$\\approx255{,}53$ m$^2$",
    "$\\approx187{,}06$ m$^2$",
    "$\\approx280{,}59$ m$^2$",
    "$\\approx93{,}53$ m$^2$"
   ],
   "pistes": [
    "Et donen l'altura, no l'apotema de la piràmide. L'altura, l'apotema de la base i l'apotema de la piràmide formen un triangle rectangle, i l'apotema de la piràmide n'és la hipotenusa.",
    "Apotema de la base: $a_{\\text{base}}=\\dfrac{6\\sqrt3}{2}$. Apotema de la piràmide: $\\sqrt{9^2+a_{\\text{base}}^2}$. Després, $A_{\\text{base}}+A_{\\text{lateral}}$, amb perímetre $6\\cdot6=36$ m."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJTZW1ibGEgcXVlIGhhcyBmZXQgc2VydmlyIGRpcmVjdGFtZW50IGwnYWx0dXJhIGRlIGxhIHBpcsOgbWlkZSAoJDkkIG0pIGNvbSBzaSBmb3MgbCdhcG90ZW1hIGRlIGxhIHBpcsOgbWlkZSBlbiBjb21wdGVzIGRlIGNhbGN1bGFyLWxhIGFtYiBQaXTDoGdvcmVzIGEgcGFydGlyIGRlIGwnYWx0dXJhIGkgbCdhcG90ZW1hIGRlIGxhIGJhc2UuIiwgIkFxdWVzdCB2YWxvciDDqXMgbm9tw6lzIGwnw6ByZWEgbGF0ZXJhbDogZW5jYXJhIGZhbHRhIHN1bWFyLWhpIGwnw6ByZWEgZGUgbGEgYmFzZSBoZXhhZ29uYWwuIiwgIiIsICJBcXVlc3RhIMOpcyBub23DqXMgbCfDoHJlYSBkZSBsYSBiYXNlOiBlbmNhcmEgZmFsdGEgc3VtYXItaGkgbCfDoHJlYSBsYXRlcmFsLiJdLCAiZXJyIjogWyJBUlJFTF9NQUxfQVBMSUNBREEiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiLCAiU1VNQV9ERV9QQVJUU19JTkNPTVBMRVRBIl0sICJyZXMiOiBbIiRhX3tcXHRleHR7YmFzZX19XFxhcHByb3g1eyx9MiQgbSIsICIkQV97XFx0ZXh0e2Jhc2V9fT1cXGRmcmFjezM2XFxjZG90NXssfTJ9ezJ9XFxhcHByb3g5M3ssfTUzJCBtJF4yJCIsICIkYV97XFx0ZXh0e3BpcsOgbWlkZX19PVxcc3FydHs5XjIrNXssfTJeMn1cXGFwcHJveDEweyx9MzkkIG0iLCAiJEFfe1xcdGV4dHtsYXRlcmFsfX09XFxkZnJhY3szNlxcY2RvdDEweyx9Mzl9ezJ9XFxhcHByb3gxODd7LH0wNiQgbSReMiQiLCAiJEFfe1xcdGV4dHt0b3RhbH19XFxhcHByb3g5M3ssfTUzKzE4N3ssfTA2XFxhcHByb3gyODB7LH01OSQgbSReMiQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 164 184\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base hexagonal regular, en perspectiva.</title><g transform=\"translate(106.6,126.0)\"><polygon points=\"0.0,-15.0 43.3,-7.5 43.3,7.5 0.0,15.0 -43.3,7.5 -43.3,-7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 43.3,-7.5 43.3,7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 43.3,7.5 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -43.3,7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 -43.3,7.5 -43.3,-7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"43.3\" y2=\"7.5\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-43.3\" y2=\"7.5\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"1.6\"/><path d=\"M 11.0 0.0 L 11.0 -11.0 L 0.0 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"-112.0\" x2=\"-71.5\" y2=\"-112.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"0.0\" x2=\"-71.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-68.0\" y1=\"-112.0\" x2=\"-68.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-116.0\" x2=\"-72.0\" y2=\"-108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-4.0\" x2=\"-72.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"43.7\" y1=\"10.0\" x2=\"46.6\" y2=\"26.7\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.4\" y1=\"17.5\" x2=\"3.3\" y2=\"34.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"46.0\" y1=\"23.3\" x2=\"2.7\" y2=\"30.8\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"49.3\" y1=\"18.6\" x2=\"42.8\" y2=\"27.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"6.0\" y1=\"26.1\" x2=\"-0.5\" y2=\"35.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"-83\" y=\"-53.1\" text-anchor=\"middle\" class=\"fig-etq petita\">9 m</text><text x=\"26.3\" y=\"41.2\" text-anchor=\"middle\" class=\"fig-etq\">6 m</text></g></svg>"
  },
  {
   "id": "180a",
   "ex": 180,
   "ap": "a",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula l'àrea total d'un tetraedre regular d'aresta:",
   "enunciat": "Calcula l'àrea total d'un tetraedre regular d'aresta: $3$ cm.",
   "opcions": [
    "$\\approx15{,}59$ cm$^2$",
    "$\\approx3{,}9$ cm$^2$",
    "$9$ cm$^2$",
    "$\\approx31{,}18$ cm$^2$"
   ],
   "pistes": [
    "Cada cara és un triangle equilàter d'àrea $\\dfrac{L^2\\sqrt3}{4}$, i n'hi ha $4$ d'iguals.",
    "Les quatre cares juntes: $A=4\\cdot\\dfrac{L^2\\sqrt3}{4}=L^2\\sqrt3$. Aquí $L=3$ cm: no t'oblidis de l'arrel."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiVW4gdGV0cmFlZHJlIHJlZ3VsYXIgdMOpICQ0JCBjYXJlcyB0cmlhbmd1bGFycyBpZ3VhbHMsIG5vICQxJDogYXF1ZXN0IHZhbG9yIG5vbcOpcyDDqXMgbCfDoHJlYSBkJ1VOQSBjYXJhLiIsICJUJ2hhcyBkZWl4YXQgZWwgZmFjdG9yICRcXHNxcnQzJCBkZSBsJ8OgcmVhIGRlbCB0cmlhbmdsZSBlcXVpbMOgdGVyOiBsJ8OgcmVhIHRvdGFsIMOpcyAkTF4yXFxzcXJ0MyQsIG5vICRMXjIkLiIsICJBcXVlc3QgdmFsb3IgZHVwbGljYSBlbCByZXN1bHRhdCBjb3JyZWN0ZTogdW4gdGV0cmFlZHJlIHTDqSAkNCQgY2FyZXMgKGZhY3RvciAkNCQpLCBubyAkOCQuIl0sICJlcnIiOiBbIiIsICJGQUNUT1JfT0JMSURBVCIsICJBUlJFTF9NQUxfQVBMSUNBREEiLCAiUFJPRFVDVEVfTUFMIl0sICJyZXMiOiBbIiRBPUxeMlxcc3FydDM9M14yXFxjZG90XFxzcXJ0MyQiLCAiJEFcXGFwcHJveDE1eyx9NTkkIGNtJF4yJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 144 162\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Tetraedre regular d'aresta 3 cm, en perspectiva.</title><g transform=\"translate(14.0,14.0)\"><polygon points=\"58.0,0.0 0.0,100.5 116.0,100.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"58.0\" y1=\"0.0\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"0.0\" y1=\"100.5\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"116.0\" y1=\"100.5\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"103.0\" x2=\"0.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"116.0\" y1=\"103.0\" x2=\"116.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"116.5\" x2=\"116.0\" y2=\"116.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"112.5\" x2=\"4.0\" y2=\"120.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"112.0\" y1=\"112.5\" x2=\"120.0\" y2=\"120.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"58\" y=\"130.8\" text-anchor=\"middle\" class=\"fig-etq\">3 cm</text></g></svg>"
  },
  {
   "id": "180b",
   "ex": 180,
   "ap": "b",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula l'àrea total d'un tetraedre regular d'aresta:",
   "enunciat": "Calcula l'àrea total d'un tetraedre regular d'aresta: $5$ cm.",
   "opcions": [
    "$\\approx10{,}83$ cm$^2$",
    "$\\approx43{,}3$ cm$^2$",
    "$25$ cm$^2$",
    "$\\approx86{,}6$ cm$^2$"
   ],
   "pistes": [
    "Cada cara és un triangle equilàter d'àrea $\\dfrac{L^2\\sqrt3}{4}$, i n'hi ha $4$ d'iguals.",
    "Les quatre cares juntes: $A=4\\cdot\\dfrac{L^2\\sqrt3}{4}=L^2\\sqrt3$. Aquí $L=5$ cm: no t'oblidis de l'arrel."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJVbiB0ZXRyYWVkcmUgcmVndWxhciB0w6kgJDQkIGNhcmVzIHRyaWFuZ3VsYXJzIGlndWFscywgbm8gJDEkOiBhcXVlc3QgdmFsb3Igbm9tw6lzIMOpcyBsJ8OgcmVhIGQnVU5BIGNhcmEuIiwgIiIsICJUJ2hhcyBkZWl4YXQgZWwgZmFjdG9yICRcXHNxcnQzJCBkZSBsJ8OgcmVhIGRlbCB0cmlhbmdsZSBlcXVpbMOgdGVyOiBsJ8OgcmVhIHRvdGFsIMOpcyAkTF4yXFxzcXJ0MyQsIG5vICRMXjIkLiIsICJBcXVlc3QgdmFsb3IgZHVwbGljYSBlbCByZXN1bHRhdCBjb3JyZWN0ZTogdW4gdGV0cmFlZHJlIHTDqSAkNCQgY2FyZXMgKGZhY3RvciAkNCQpLCBubyAkOCQuIl0sICJlcnIiOiBbIkZBQ1RPUl9PQkxJREFUIiwgIiIsICJBUlJFTF9NQUxfQVBMSUNBREEiLCAiUFJPRFVDVEVfTUFMIl0sICJyZXMiOiBbIiRBPUxeMlxcc3FydDM9NV4yXFxjZG90XFxzcXJ0MyQiLCAiJEFcXGFwcHJveDQzeyx9MyQgY20kXjIkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 144 162\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Tetraedre regular d'aresta 5 cm, en perspectiva.</title><g transform=\"translate(14.0,14.0)\"><polygon points=\"58.0,0.0 0.0,100.5 116.0,100.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"58.0\" y1=\"0.0\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"0.0\" y1=\"100.5\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"116.0\" y1=\"100.5\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"103.0\" x2=\"0.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"116.0\" y1=\"103.0\" x2=\"116.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"116.5\" x2=\"116.0\" y2=\"116.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"112.5\" x2=\"4.0\" y2=\"120.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"112.0\" y1=\"112.5\" x2=\"120.0\" y2=\"120.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"58\" y=\"130.8\" text-anchor=\"middle\" class=\"fig-etq\">5 cm</text></g></svg>"
  },
  {
   "id": "180c",
   "ex": 180,
   "ap": "c",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula l'àrea total d'un tetraedre regular d'aresta:",
   "enunciat": "Calcula l'àrea total d'un tetraedre regular d'aresta: $9$ cm.",
   "opcions": [
    "$\\approx35{,}07$ cm$^2$",
    "$\\approx140{,}3$ cm$^2$",
    "$\\approx280{,}59$ cm$^2$",
    "$81$ cm$^2$"
   ],
   "pistes": [
    "Cada cara és un triangle equilàter d'àrea $\\dfrac{L^2\\sqrt3}{4}$, i n'hi ha $4$ d'iguals.",
    "Les quatre cares juntes: $A=4\\cdot\\dfrac{L^2\\sqrt3}{4}=L^2\\sqrt3$. Aquí $L=9$ cm: no t'oblidis de l'arrel."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJVbiB0ZXRyYWVkcmUgcmVndWxhciB0w6kgJDQkIGNhcmVzIHRyaWFuZ3VsYXJzIGlndWFscywgbm8gJDEkOiBhcXVlc3QgdmFsb3Igbm9tw6lzIMOpcyBsJ8OgcmVhIGQnVU5BIGNhcmEuIiwgIiIsICJBcXVlc3QgdmFsb3IgZHVwbGljYSBlbCByZXN1bHRhdCBjb3JyZWN0ZTogdW4gdGV0cmFlZHJlIHTDqSAkNCQgY2FyZXMgKGZhY3RvciAkNCQpLCBubyAkOCQuIiwgIlQnaGFzIGRlaXhhdCBlbCBmYWN0b3IgJFxcc3FydDMkIGRlIGwnw6ByZWEgZGVsIHRyaWFuZ2xlIGVxdWlsw6B0ZXI6IGwnw6ByZWEgdG90YWwgw6lzICRMXjJcXHNxcnQzJCwgbm8gJExeMiQuIl0sICJlcnIiOiBbIkZBQ1RPUl9PQkxJREFUIiwgIiIsICJQUk9EVUNURV9NQUwiLCAiQVJSRUxfTUFMX0FQTElDQURBIl0sICJyZXMiOiBbIiRBPUxeMlxcc3FydDM9OV4yXFxjZG90XFxzcXJ0MyQiLCAiJEFcXGFwcHJveDE0MHssfTMkIGNtJF4yJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 144 162\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Tetraedre regular d'aresta 9 cm, en perspectiva.</title><g transform=\"translate(14.0,14.0)\"><polygon points=\"58.0,0.0 0.0,100.5 116.0,100.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"58.0\" y1=\"0.0\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"0.0\" y1=\"100.5\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"116.0\" y1=\"100.5\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"103.0\" x2=\"0.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"116.0\" y1=\"103.0\" x2=\"116.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"116.5\" x2=\"116.0\" y2=\"116.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"112.5\" x2=\"4.0\" y2=\"120.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"112.0\" y1=\"112.5\" x2=\"120.0\" y2=\"120.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"58\" y=\"130.8\" text-anchor=\"middle\" class=\"fig-etq\">9 cm</text></g></svg>"
  },
  {
   "id": "180d",
   "ex": 180,
   "ap": "d",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "Calcula l'àrea total d'un tetraedre regular d'aresta:",
   "enunciat": "Calcula l'àrea total d'un tetraedre regular d'aresta: $6{,}2$ cm.",
   "opcions": [
    "$\\approx133{,}16$ cm$^2$",
    "$38{,}44$ cm$^2$",
    "$\\approx66{,}58$ cm$^2$",
    "$\\approx16{,}65$ cm$^2$"
   ],
   "pistes": [
    "Cada cara és un triangle equilàter d'àrea $\\dfrac{L^2\\sqrt3}{4}$, i n'hi ha $4$ d'iguals.",
    "Les quatre cares juntes: $A=4\\cdot\\dfrac{L^2\\sqrt3}{4}=L^2\\sqrt3$. Aquí $L=6{,}2$ cm: no t'oblidis de l'arrel."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJBcXVlc3QgdmFsb3IgZHVwbGljYSBlbCByZXN1bHRhdCBjb3JyZWN0ZTogdW4gdGV0cmFlZHJlIHTDqSAkNCQgY2FyZXMgKGZhY3RvciAkNCQpLCBubyAkOCQuIiwgIlQnaGFzIGRlaXhhdCBlbCBmYWN0b3IgJFxcc3FydDMkIGRlIGwnw6ByZWEgZGVsIHRyaWFuZ2xlIGVxdWlsw6B0ZXI6IGwnw6ByZWEgdG90YWwgw6lzICRMXjJcXHNxcnQzJCwgbm8gJExeMiQuIiwgIiIsICJVbiB0ZXRyYWVkcmUgcmVndWxhciB0w6kgJDQkIGNhcmVzIHRyaWFuZ3VsYXJzIGlndWFscywgbm8gJDEkOiBhcXVlc3QgdmFsb3Igbm9tw6lzIMOpcyBsJ8OgcmVhIGQnVU5BIGNhcmEuIl0sICJlcnIiOiBbIlBST0RVQ1RFX01BTCIsICJBUlJFTF9NQUxfQVBMSUNBREEiLCAiIiwgIkZBQ1RPUl9PQkxJREFUIl0sICJyZXMiOiBbIiRBPUxeMlxcc3FydDM9NnssfTJeMlxcY2RvdFxcc3FydDMkIiwgIiRBXFxhcHByb3g2NnssfTU4JCBjbSReMiQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 144 162\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Tetraedre regular d'aresta 6,2 cm, en perspectiva.</title><g transform=\"translate(14.0,14.0)\"><polygon points=\"58.0,0.0 0.0,100.5 116.0,100.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"58.0\" y1=\"0.0\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"0.0\" y1=\"100.5\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"116.0\" y1=\"100.5\" x2=\"71.9\" y2=\"68.3\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"103.0\" x2=\"0.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"116.0\" y1=\"103.0\" x2=\"116.0\" y2=\"120.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"116.5\" x2=\"116.0\" y2=\"116.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"112.5\" x2=\"4.0\" y2=\"120.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"112.0\" y1=\"112.5\" x2=\"120.0\" y2=\"120.5\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"58\" y=\"130.8\" text-anchor=\"middle\" class=\"fig-etq\">6,2 cm</text></g></svg>"
  },
  {
   "id": "183",
   "ex": 183,
   "ap": "",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "",
   "enunciat": "Una piràmide hexagonal regular té la base de costat $3$ cm i l'apotema de la piràmide fa $10$ cm. Quina aresta ha de tenir un tetraedre regular perquè la seva àrea total sigui la mateixa?",
   "opcions": [
    "$\\approx6{,}15$ cm",
    "$\\approx113{,}38$ cm",
    "$\\approx8{,}09$ cm",
    "$\\approx65{,}46$ cm"
   ],
   "pistes": [
    "Primer calcula l'àrea total de la piràmide (base més lateral); després busca l'aresta $L$ del tetraedre que té aquesta mateixa àrea.",
    "Apotema de la base: $a_{\\text{base}}=\\dfrac{3\\sqrt3}{2}$; perímetre: $6\\cdot3=18$ cm. Llavors $A_{\\text{piràmide}}=\\dfrac{18\\cdot a_{\\text{base}}}{2}+\\dfrac{18\\cdot10}{2}$.",
    "Iguala aquesta àrea a la del tetraedre, $L^2\\sqrt3$, i aïlla $L$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgZGl2aWRpdCBwZXIgJDMkIGVuIGNvbXB0ZXMgZGUgcGVyICRcXHNxcnQzJC4iLCAiQXF1ZXN0YSDDqXMgbCfDoHJlYSB0b3RhbCBkZSBsYSBwaXLDoG1pZGUgKGVuIGNtJF4yJCksIG5vIGwnYXJlc3RhIGRlbCB0ZXRyYWVkcmU6IGVuY2FyYSBmYWx0YSBhw69sbGFyICRMJCBkZSAkTF4yXFxzcXJ0M1xcYXBwcm94MTEzeyx9MzgkLiIsICIiLCAiQXF1ZXN0IMOpcyBlbCB2YWxvciBkZSAkTF4yJCAoJDExM3ssfTM4Olxcc3FydDMkKSwgbm8gZGUgJEwkOiBlbmNhcmEgZmFsdGEgZmVyIGwnYXJyZWwgcXVhZHJhZGEuIl0sICJlcnIiOiBbIk9SRFJFX01VTFRJUExJQ0FDSU9fRElWSVNJTyIsICJBUlJFTF9PQkxJREFEQSIsICIiLCAiQVJSRUxfTUFMX0FQTElDQURBIl0sICJyZXMiOiBbIiRhX3tcXHRleHR7YmFzZX19XFxhcHByb3gyeyx9NiQgY207ICRBX3tcXHRleHR7YmFzZX19XFxhcHByb3gyM3ssfTM4JCBjbSReMiQiLCAiJEFfe1xcdGV4dHtsYXRlcmFsfX09XFxkZnJhY3sxOFxcY2RvdDEwfXsyfT05MCQgY20kXjIkIiwgIiRBX3tcXHRleHR7dG90YWwscGlyw6BtaWRlfX1cXGFwcHJveDIzeyx9MzgrOTBcXGFwcHJveDExM3ssfTM4JCBjbSReMiQiLCAiJExeMlxcc3FydDNcXGFwcHJveDExM3ssfTM4IFxcUmlnaHRhcnJvdyBMXjJcXGFwcHJveDY1eyx9NDYkIiwgIiRMXFxhcHByb3g4eyx9MDkkIGNtIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 253 206\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base hexagonal regular, en perspectiva. Al costat, una cara lateral en veritable magnitud.</title><g transform=\"translate(57.3,159.2)\"><polygon points=\"0.0,-15.0 43.3,-7.5 43.3,7.5 0.0,15.0 -43.3,7.5 -43.3,-7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 43.3,-7.5 43.3,7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 43.3,7.5 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -43.3,7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 -43.3,7.5 -43.3,-7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"43.3\" y2=\"7.5\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-43.3\" y2=\"7.5\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"109.3,-130.0 89.8,0.0 128.8,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"109.3\" y1=\"-130.0\" x2=\"109.3\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><path d=\"M 120.3 0.0 L 120.3 -11.0 L 109.3 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"111.8\" y1=\"-130.0\" x2=\"148.3\" y2=\"-130.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"111.8\" y1=\"0.0\" x2=\"148.3\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"144.8\" y1=\"-130.0\" x2=\"144.8\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"140.8\" y1=\"-134.0\" x2=\"148.8\" y2=\"-126.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"140.8\" y1=\"-4.0\" x2=\"148.8\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"89.8\" y1=\"2.5\" x2=\"89.8\" y2=\"18.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"128.8\" y1=\"2.5\" x2=\"128.8\" y2=\"18.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"89.8\" y1=\"15.0\" x2=\"128.8\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"85.8\" y1=\"11.0\" x2=\"93.8\" y2=\"19.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"124.8\" y1=\"11.0\" x2=\"132.8\" y2=\"19.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"164.8\" y=\"-62.1\" text-anchor=\"middle\" class=\"fig-etq petita\">10 cm</text><text x=\"109.3\" y=\"29.4\" text-anchor=\"middle\" class=\"fig-etq\">3 cm</text><text x=\"109.3\" y=\"-137.1\" text-anchor=\"middle\" class=\"fig-etq fig-etq-nom petita\">una cara</text></g></svg>"
  },
  {
   "id": "181a",
   "ex": 181,
   "ap": "a",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Dues piràmides regulars.",
   "enunciat": "Una piràmide quadrangular regular té la base de costat $8$ m i l'altura (no l'apotema) fa $10$ m. Calcula la seva àrea total.",
   "opcions": [
    "$64$ m$^2$",
    "$\\approx236{,}33$ m$^2$",
    "$224$ m$^2$",
    "$\\approx172{,}33$ m$^2$"
   ],
   "pistes": [
    "Et donen l'altura, no l'apotema de la piràmide. L'altura, l'apotema de la base i l'apotema de la piràmide formen un triangle rectangle, i l'apotema de la piràmide n'és la hipotenusa.",
    "En una base quadrada, l'apotema és la meitat del costat: $4$ m. Apotema de la piràmide: $\\sqrt{10^2+4^2}$. Després, $A_{\\text{base}}+A_{\\text{lateral}}$, amb perímetre $4\\cdot8=32$ m."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJBcXVlc3RhIMOpcyBub23DqXMgbCfDoHJlYSBkZSBsYSBiYXNlOiBlbmNhcmEgZmFsdGEgc3VtYXItaGkgbCfDoHJlYSBsYXRlcmFsLiIsICIiLCAiU2VtYmxhIHF1ZSBoYXMgZmV0IHNlcnZpciBkaXJlY3RhbWVudCBsJ2FsdHVyYSBkZSBsYSBwaXLDoG1pZGUgKCQxMCQgbSkgY29tIGEgYXBvdGVtYSBkZSBsYSBwaXLDoG1pZGUsIHNlbnNlIGFwbGljYXIgUGl0w6Bnb3JlcyBhbWIgbCdhcG90ZW1hIGRlIGxhIGJhc2UuIiwgIkFxdWVzdCB2YWxvciDDqXMgbm9tw6lzIGwnw6ByZWEgbGF0ZXJhbDogZW5jYXJhIGZhbHRhIHN1bWFyLWhpIGwnw6ByZWEgZGUgbGEgYmFzZSBxdWFkcmFkYS4iXSwgImVyciI6IFsiU1VNQV9ERV9QQVJUU19JTkNPTVBMRVRBIiwgIiIsICJBUlJFTF9NQUxfQVBMSUNBREEiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyJdLCAicmVzIjogWyIkYV97XFx0ZXh0e3BpcsOgbWlkZX19PVxcc3FydHsxMF4yKzReMn1cXGFwcHJveDEweyx9NzckIG0iLCAiJEFfe1xcdGV4dHtsYXRlcmFsfX09XFxkZnJhY3szMlxcY2RvdDEweyx9Nzd9ezJ9XFxhcHByb3gxNzJ7LH0zMyQgbSReMiQiLCAiJEFfe1xcdGV4dHt0b3RhbH19XFxhcHByb3g2NCsxNzJ7LH0zM1xcYXBwcm94MjM2eyx9MzMkIG0kXjIkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 174 180\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base quadrangular regular, en perspectiva.</title><g transform=\"translate(109.8,126.0)\"><polygon points=\"0.0,-15.0 50.0,0.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 50.0,0.0 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"1.6\"/><path d=\"M 11.0 0.0 L 11.0 -11.0 L 0.0 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"-112.0\" x2=\"-71.5\" y2=\"-112.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"0.0\" x2=\"-71.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-68.0\" y1=\"-112.0\" x2=\"-68.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-116.0\" x2=\"-72.0\" y2=\"-108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-4.0\" x2=\"-72.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"50.7\" y1=\"2.4\" x2=\"55.6\" y2=\"18.7\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.7\" y1=\"17.4\" x2=\"5.6\" y2=\"33.7\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.6\" y1=\"15.3\" x2=\"4.6\" y2=\"30.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"57.3\" y1=\"10.3\" x2=\"51.9\" y2=\"20.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"7.3\" y1=\"25.3\" x2=\"1.9\" y2=\"35.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"-83\" y=\"-53.1\" text-anchor=\"middle\" class=\"fig-etq petita\">10 m</text><text x=\"32.8\" y=\"36.7\" text-anchor=\"middle\" class=\"fig-etq\">8 m</text></g></svg>"
  },
  {
   "id": "181b",
   "ex": 181,
   "ap": "b",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Dues piràmides regulars.",
   "enunciat": "Una piràmide hexagonal regular té la base de costat $6$ m i l'altura (no l'apotema) fa $8$ m. Calcula la seva àrea total.",
   "opcions": [
    "$\\approx265{,}24$ m$^2$",
    "$\\approx93{,}53$ m$^2$",
    "$\\approx237{,}53$ m$^2$",
    "$\\approx171{,}71$ m$^2$"
   ],
   "pistes": [
    "Et donen l'altura, no l'apotema de la piràmide. L'altura, l'apotema de la base i l'apotema de la piràmide formen un triangle rectangle, i l'apotema de la piràmide n'és la hipotenusa.",
    "Apotema de la base: $a_{\\text{base}}=\\dfrac{6\\sqrt3}{2}$. Apotema de la piràmide: $\\sqrt{8^2+a_{\\text{base}}^2}$. Després, $A_{\\text{base}}+A_{\\text{lateral}}$, amb perímetre $6\\cdot6=36$ m."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiQXF1ZXN0YSDDqXMgbm9tw6lzIGwnw6ByZWEgZGUgbGEgYmFzZTogZW5jYXJhIGZhbHRhIHN1bWFyLWhpIGwnw6ByZWEgbGF0ZXJhbC4iLCAiU2VtYmxhIHF1ZSBoYXMgZmV0IHNlcnZpciBkaXJlY3RhbWVudCBsJ2FsdHVyYSBkZSBsYSBwaXLDoG1pZGUgKCQ4JCBtKSBjb20gYSBhcG90ZW1hIGRlIGxhIHBpcsOgbWlkZSwgc2Vuc2UgYXBsaWNhciBQaXTDoGdvcmVzIGFtYiBsJ2Fwb3RlbWEgZGUgbGEgYmFzZS4iLCAiQXF1ZXN0IHZhbG9yIMOpcyBub23DqXMgbCfDoHJlYSBsYXRlcmFsOiBlbmNhcmEgZmFsdGEgc3VtYXItaGkgbCfDoHJlYSBkZSBsYSBiYXNlIGhleGFnb25hbC4iXSwgImVyciI6IFsiIiwgIlNVTUFfREVfUEFSVFNfSU5DT01QTEVUQSIsICJBUlJFTF9NQUxfQVBMSUNBREEiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyJdLCAicmVzIjogWyIkYV97XFx0ZXh0e2Jhc2V9fVxcYXBwcm94NXssfTIkIG0iLCAiJGFfe1xcdGV4dHtwaXLDoG1pZGV9fT1cXHNxcnR7OF4yKzV7LH0yXjJ9XFxhcHByb3g5eyx9NTQkIG0iLCAiJEFfe1xcdGV4dHtsYXRlcmFsfX1cXGFwcHJveFxcZGZyYWN7MzZcXGNkb3Q5eyx9NTR9ezJ9XFxhcHByb3gxNzF7LH03MSQgbSReMiQiLCAiJEFfe1xcdGV4dHt0b3RhbH19XFxhcHByb3g5M3ssfTUzKzE3MXssfTcxXFxhcHByb3gyNjV7LH0yNCQgbSReMiQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 164 184\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base hexagonal regular, en perspectiva.</title><g transform=\"translate(106.6,126.0)\"><polygon points=\"0.0,-15.0 43.3,-7.5 43.3,7.5 0.0,15.0 -43.3,7.5 -43.3,-7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 43.3,-7.5 43.3,7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 43.3,7.5 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -43.3,7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 -43.3,7.5 -43.3,-7.5\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"43.3\" y2=\"7.5\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-43.3\" y2=\"7.5\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"1.6\"/><path d=\"M 11.0 0.0 L 11.0 -11.0 L 0.0 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"-112.0\" x2=\"-71.5\" y2=\"-112.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"0.0\" x2=\"-71.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-68.0\" y1=\"-112.0\" x2=\"-68.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-116.0\" x2=\"-72.0\" y2=\"-108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-4.0\" x2=\"-72.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"43.7\" y1=\"10.0\" x2=\"46.6\" y2=\"26.7\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.4\" y1=\"17.5\" x2=\"3.3\" y2=\"34.2\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"46.0\" y1=\"23.3\" x2=\"2.7\" y2=\"30.8\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"49.3\" y1=\"18.6\" x2=\"42.8\" y2=\"27.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"6.0\" y1=\"26.1\" x2=\"-0.5\" y2=\"35.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"-83\" y=\"-53.1\" text-anchor=\"middle\" class=\"fig-etq petita\">8 m</text><text x=\"26.3\" y=\"41.2\" text-anchor=\"middle\" class=\"fig-etq\">6 m</text></g></svg>"
  },
  {
   "id": "182",
   "ex": 182,
   "ap": "",
   "bloc": "piramides",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "Quina aresta té un cub que té la mateixa àrea total que una piràmide d'àrea total $4$ cm$^2$?",
   "opcions": [
    "$\\approx0{,}82$ cm",
    "$4$ cm",
    "$\\approx0{,}67$ cm",
    "$24$ cm"
   ],
   "pistes": [
    "Un cub d'aresta $L$ té àrea total $6L^2$; iguala-la a $4$ cm$^2$.",
    "Aïlla $L$: $L^2=4:6$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiTCfDoHJlYSB0b3RhbCBkZWwgY3ViIG5vIMOpcyBkaXJlY3RhbWVudCBsJ2FyZXN0YTogY2FsIGHDr2xsYXIgJEwkIGRlICQ2TF4yPTQkLCBubyBmZXIgc2VydmlyICQ0JCBkaXJlY3RhbWVudCBjb20gYSBhcmVzdGEuIiwgIkhhcyBjYWxjdWxhdCAkNDo2JCwgcXVlIMOpcyBsJ8OgcmVhIGQndW5hIGNhcmEuIEZhbHRhIGZlciBsJ2FycmVsLiIsICJTZW1ibGEgcXVlIGhhcyBtdWx0aXBsaWNhdCAkNFxcY2RvdDYkIGVuIGxsb2MgZGUgZGl2aWRpciAkNDo2JDogbGEgcmVsYWNpw7Mgw6lzICQ2TF4yPTQkLCBwZXIgdGFudCAkTF4yPTQ6NiQuIl0sICJlcnIiOiBbIiIsICJBUlJFTF9PQkxJREFEQSIsICJBUlJFTF9PQkxJREFEQSIsICJPUkRSRV9NVUxUSVBMSUNBQ0lPX0RJVklTSU8iXSwgInJlcyI6IFsiJDZMXjI9NCBcXFJpZ2h0YXJyb3cgTF4yPTQ6NlxcYXBwcm94MHssfTY3JCIsICIkTD1cXHNxcnR7MHssfTY3fVxcYXBwcm94MHssfTgyJCBjbSJdfQ=="
  },
  {
   "id": "364a",
   "ex": 364,
   "ap": "a",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula l'àrea lateral d'aquest cilindre. Recorda: $A_{\\text{lat}}=2\\pi r h$, i pren $\\pi\\approx3{,}14$.",
   "enunciat": "Radi $r=5$ cm; altura $h=10$ cm.",
   "opcions": [
    "$314$ cm$^2$",
    "$100$ cm$^2$",
    "$785$ cm$^3$",
    "$157$ cm$^2$"
   ],
   "pistes": [
    "$2\\cdot3{,}14\\cdot5\\cdot10$.",
    "$2\\cdot5\\cdot10=100$, i $100\\cdot3{,}14$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIGZldCAkMlxcY2RvdDVcXGNkb3QxMCQuIEZhbHRhICRcXHBpJDogcXVhbHNldm9sIGxvbmdpdHVkLCDDoHJlYSBvIHZvbHVtIHF1ZSBzdXJ0aSBkJ3VuIGNlcmNsZSBlbiBwb3J0YS4gTGEgY2lyY3VtZmVyw6huY2lhIMOpcyAkMlxccGkgciQgaSBlbCBjZXJjbGUsICRcXHBpIHJeMiQuIiwgIkhhcyBjYWxjdWxhdCBlbCB2b2x1bSwgJFxccGkgcl4yIGgkLiBMJ8OgcmVhIGxhdGVyYWwgw6lzIGxhIHN1cGVyZsOtY2llIGRlbCBjb3N0YXQ6ICQyXFxwaSByIGgkLCBlbiBjbSReMiQuIiwgIkhhcyBmZXQgJFxccGkgciBoJDogbGEgZsOzcm11bGEgcG9ydGEgdW4gJDIkIGFsIGRhdmFudC4iXSwgImVyciI6IFsiIiwgIlBJX09CTElEQVQiLCAiRElNRU5TSU9fRVhQT05FTlRfTUFMIiwgIk1FSVRBVF9PQkxJREFEQSJdLCAicmVzIjogWyIkQV97XFx0ZXh0e2xhdH19PTJcXHBpIHIgaFxcYXBwcm94MlxcY2RvdDN7LH0xNFxcY2RvdDVcXGNkb3QxMD0zMTQkIGNtJF4yJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 197 164\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cilindre recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,29.6)\"><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 0 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 1 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><rect x=\"-52.0\" y=\"0.0\" width=\"104.0\" height=\"104.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"none\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"0.0\" cy=\"0.0\" rx=\"52.0\" ry=\"15.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"2.5\" x2=\"0.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"2.5\" x2=\"52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"29.6\" x2=\"52.0\" y2=\"29.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"25.6\" x2=\"4.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"25.6\" x2=\"56.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"0.0\" x2=\"75.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"104.0\" x2=\"75.5\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"72.0\" y1=\"0.0\" x2=\"72.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"-4.0\" x2=\"76.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"100.0\" x2=\"76.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"26\" y=\"43.5\" text-anchor=\"middle\" class=\"fig-etq petita\">5 cm</text><text x=\"98\" y=\"55.4\" text-anchor=\"middle\" class=\"fig-etq\">10 cm</text></g></svg>"
  },
  {
   "id": "364b",
   "ex": 364,
   "ap": "b",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula l'àrea lateral d'aquest cilindre. Recorda: $A_{\\text{lat}}=2\\pi r h$, i pren $\\pi\\approx3{,}14$.",
   "enunciat": "Radi $r=3$ cm; altura $h=10$ cm.",
   "opcions": [
    "$60$ cm$^2$",
    "$94{,}2$ cm$^2$",
    "$282{,}6$ cm$^3$",
    "$188{,}4$ cm$^2$"
   ],
   "pistes": [
    "$2\\cdot3{,}14\\cdot3\\cdot10$.",
    "$2\\cdot3\\cdot10=60$, i $60\\cdot3{,}14$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgZmV0ICQyXFxjZG90M1xcY2RvdDEwJC4gRmFsdGEgJFxccGkkOiBxdWFsc2V2b2wgbG9uZ2l0dWQsIMOgcmVhIG8gdm9sdW0gcXVlIHN1cnRpIGQndW4gY2VyY2xlIGVuIHBvcnRhLiBMYSBjaXJjdW1mZXLDqG5jaWEgw6lzICQyXFxwaSByJCBpIGVsIGNlcmNsZSwgJFxccGkgcl4yJC4iLCAiSGFzIGZldCAkXFxwaSByIGgkOiBsYSBmw7NybXVsYSBwb3J0YSB1biAkMiQgYWwgZGF2YW50LiIsICJIYXMgY2FsY3VsYXQgZWwgdm9sdW0sICRcXHBpIHJeMiBoJC4gTCfDoHJlYSBsYXRlcmFsIMOpcyBsYSBzdXBlcmbDrWNpZSBkZWwgY29zdGF0OiAkMlxccGkgciBoJCwgZW4gY20kXjIkLiIsICIiXSwgImVyciI6IFsiUElfT0JMSURBVCIsICJNRUlUQVRfT0JMSURBREEiLCAiRElNRU5TSU9fRVhQT05FTlRfTUFMIiwgIiJdLCAicmVzIjogWyIkQV97XFx0ZXh0e2xhdH19PTJcXHBpIHIgaFxcYXBwcm94MlxcY2RvdDN7LH0xNFxcY2RvdDNcXGNkb3QxMD0xODh7LH00JCBjbSReMiQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 197 164\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cilindre recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,29.6)\"><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 0 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 1 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><rect x=\"-52.0\" y=\"0.0\" width=\"104.0\" height=\"104.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"none\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"0.0\" cy=\"0.0\" rx=\"52.0\" ry=\"15.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"2.5\" x2=\"0.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"2.5\" x2=\"52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"29.6\" x2=\"52.0\" y2=\"29.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"25.6\" x2=\"4.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"25.6\" x2=\"56.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"0.0\" x2=\"75.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"104.0\" x2=\"75.5\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"72.0\" y1=\"0.0\" x2=\"72.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"-4.0\" x2=\"76.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"100.0\" x2=\"76.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"26\" y=\"43.5\" text-anchor=\"middle\" class=\"fig-etq petita\">3 cm</text><text x=\"98\" y=\"55.4\" text-anchor=\"middle\" class=\"fig-etq\">10 cm</text></g></svg>"
  },
  {
   "id": "185a",
   "ex": 185,
   "ap": "a",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "",
   "enunciat": "Calcula l'àrea total d'un cilindre de radi $7$ m i altura $10$ m.",
   "opcions": [
    "$\\approx439{,}6$ m$^2$",
    "$\\approx747{,}32$ m$^2$",
    "$\\approx593{,}46$ m$^2$",
    "$\\approx373{,}66$ m$^2$"
   ],
   "pistes": [
    "Àrea de la base: $A_{\\text{base}}=\\pi r^2\\approx153{,}86$ m$^2$.",
    "Àrea lateral: $A_{\\text{lateral}}=2\\pi rh\\approx439{,}6$ m$^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJBcXVlc3QgdmFsb3Igw6lzIG5vbcOpcyBsJ8OgcmVhIGxhdGVyYWw6IGVuY2FyYSBmYWx0YSBzdW1hci1oaSBsZXMgZHVlcyBiYXNlcyBjaXJjdWxhcnMuIiwgIiIsICJTZW1ibGEgcXVlIG5vbcOpcyBoYXMgY29tcHRhdCBVTkEgYmFzZSBjaXJjdWxhciBlbiBsbG9jIGRlIGR1ZXMuIiwgIlQnaGFzIGRlaXhhdCBlbHMgZG9zICQyJCBkZSBsYSBmw7NybXVsYS4gU8OzbiBkdWVzIGJhc2VzLCBpIGxhIGNpcmN1bWZlcsOobmNpYSBmYSAkMlxccGkgciQuIl0sICJlcnIiOiBbIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iLCAiIiwgIkZBQ1RPUl9PQkxJREFUIiwgIkZBQ1RPUl9PQkxJREFUIl0sICJyZXMiOiBbIiRBX3tcXHRleHR7YmFzZX19PVxccGlcXGNkb3Q3XjJcXGFwcHJveDE1M3ssfTg2JCBtJF4yJCIsICIkQV97XFx0ZXh0e2xhdGVyYWx9fT0yXFxwaVxcY2RvdDdcXGNkb3QxMFxcYXBwcm94NDM5eyx9NiQgbSReMiQiLCAiJEFfe1xcdGV4dHt0b3RhbH19XFxhcHByb3gyXFxjZG90MTUzeyx9ODYrNDM5eyx9NlxcYXBwcm94NzQ3eyx9MzIkIG0kXjIkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 187 164\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cilindre recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,29.6)\"><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 0 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 1 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><rect x=\"-52.0\" y=\"0.0\" width=\"104.0\" height=\"104.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"none\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"0.0\" cy=\"0.0\" rx=\"52.0\" ry=\"15.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"2.5\" x2=\"0.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"2.5\" x2=\"52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"29.6\" x2=\"52.0\" y2=\"29.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"25.6\" x2=\"4.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"25.6\" x2=\"56.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"0.0\" x2=\"75.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"104.0\" x2=\"75.5\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"72.0\" y1=\"0.0\" x2=\"72.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"-4.0\" x2=\"76.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"100.0\" x2=\"76.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"26\" y=\"43.5\" text-anchor=\"middle\" class=\"fig-etq petita\">7 m</text><text x=\"92\" y=\"55.4\" text-anchor=\"middle\" class=\"fig-etq\">10 m</text></g></svg>"
  },
  {
   "id": "185b",
   "ex": 185,
   "ap": "b",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "",
   "enunciat": "Calcula l'àrea total d'un cilindre de diàmetre de la base $12$ m i altura $5$ m.",
   "opcions": [
    "$\\approx188{,}4$ m$^2$",
    "$\\approx414{,}48$ m$^2$",
    "$\\approx301{,}44$ m$^2$",
    "$\\approx1281{,}12$ m$^2$"
   ],
   "pistes": [
    "El radi és la meitat del diàmetre: $12:2=6$ m.",
    "Àrea de la base: $A_{\\text{base}}=\\pi r^2\\approx113{,}04$ m$^2$.",
    "Àrea lateral: $A_{\\text{lateral}}=2\\pi rh\\approx188{,}4$ m$^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJBcXVlc3QgdmFsb3Igw6lzIG5vbcOpcyBsJ8OgcmVhIGxhdGVyYWw6IGVuY2FyYSBmYWx0YSBzdW1hci1oaSBsZXMgZHVlcyBiYXNlcyBjaXJjdWxhcnMuIiwgIiIsICJTZW1ibGEgcXVlIG5vbcOpcyBoYXMgY29tcHRhdCBVTkEgYmFzZSBjaXJjdWxhciBlbiBsbG9jIGRlIGR1ZXMuIiwgIlNlbWJsYSBxdWUgaGFzIGZldCBzZXJ2aXIgZWwgZGnDoG1ldHJlICgkMTIkIG0pIGRpcmVjdGFtZW50IGNvbSBhIHJhZGk6IGVsIHJhZGkgw6lzIGxhIG1laXRhdCBkZWwgZGnDoG1ldHJlLCAkNiQgbS4iXSwgImVyciI6IFsiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiLCAiRkFDVE9SX09CTElEQVQiLCAiTUVJVEFUX09CTElEQURBIl0sICJyZXMiOiBbIiRyPTEyOjI9NiQgbSIsICIkQV97XFx0ZXh0e2Jhc2V9fT1cXHBpXFxjZG90Nl4yXFxhcHByb3gxMTN7LH0wNCQgbSReMiQiLCAiJEFfe1xcdGV4dHtsYXRlcmFsfX09MlxccGlcXGNkb3Q2XFxjZG90NVxcYXBwcm94MTg4eyx9NCQgbSReMiQiLCAiJEFfe1xcdGV4dHt0b3RhbH19XFxhcHByb3gyXFxjZG90MTEzeyx9MDQrMTg4eyx9NFxcYXBwcm94NDE0eyx9NDgkIG0kXjIkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 178 164\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cilindre recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,29.6)\"><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 0 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 1 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><rect x=\"-52.0\" y=\"0.0\" width=\"104.0\" height=\"104.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"none\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"0.0\" cy=\"0.0\" rx=\"52.0\" ry=\"15.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"-52.0\" y1=\"2.5\" x2=\"-52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"2.5\" x2=\"52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-52.0\" y1=\"29.6\" x2=\"52.0\" y2=\"29.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-56.0\" y1=\"25.6\" x2=\"-48.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"25.6\" x2=\"56.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"0.0\" x2=\"75.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"104.0\" x2=\"75.5\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"72.0\" y1=\"0.0\" x2=\"72.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"-4.0\" x2=\"76.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"100.0\" x2=\"76.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"0\" y=\"43.5\" text-anchor=\"middle\" class=\"fig-etq petita\">12 m</text><text x=\"87\" y=\"55.4\" text-anchor=\"middle\" class=\"fig-etq\">5 m</text></g></svg>"
  },
  {
   "id": "188",
   "ex": 188,
   "ap": "",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "",
   "enunciat": "Un con té $4$ cm de radi de la base i $15$ cm de generatriu. Calcula la longitud de l'arc que descriu la base en desplegar la superfície lateral del con (és a dir, la longitud de la circumferència de la base).",
   "opcions": [
    "$\\approx94{,}2$ cm",
    "$19$ cm",
    "$\\approx25{,}12$ cm",
    "$\\approx12{,}56$ cm"
   ],
   "pistes": [
    "La circumferència de la base d'un con té radi igual al radi del con, $4$ cm (la generatriu no hi intervé).",
    "Longitud: $L=2\\pi r$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJBcXVlc3QgdmFsb3IgZmEgc2VydmlyIGxhIGdlbmVyYXRyaXUgKCQxNSQgY20pIGNvbSBhIHJhZGk6IGxhIGxvbmdpdHVkIGRlIGxhIGNpcmN1bWZlcsOobmNpYSBkZSBsYSBiYXNlIGRlcMOobiBkZWwgcmFkaSBkZSBsYSBiYXNlICgkNCQgY20pLCBubyBkZSBsYSBnZW5lcmF0cml1LiIsICJIYXMgc3VtYXQgZWwgcmFkaSBpIGxhIGdlbmVyYXRyaXUsICQ0KzE1JC4gTGEgbG9uZ2l0dWQgZGUgbGEgY2lyY3VtZmVyw6huY2lhIMOpcyAkMlxccGkgciQuIiwgIiIsICJUJ2hhcyBkZWl4YXQgZWwgJDIkOiBsYSBsb25naXR1ZCDDqXMgJDJcXHBpIHIkLCBubyAkXFxwaSByJC4iXSwgImVyciI6IFsiRkFDVE9SX09CTElEQVQiLCAiUFJPRFVDVEVfUEVSX1NVTUEiLCAiIiwgIkZBQ1RPUl9PQkxJREFUIl0sICJyZXMiOiBbIiRMPTJcXHBpIHI9MlxcY2RvdDN7LH0xNFxcY2RvdDQkIiwgIiRMXFxhcHByb3gyNXssfTEyJCBjbSJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 168 156\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Con recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,14.0)\"><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 0 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 1 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,0.0 -52.0,112.0 52.0,112.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 0 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 1 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"0.0\" y1=\"112.0\" x2=\"52.0\" y2=\"112.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"109.5\" x2=\"0.0\" y2=\"78.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"109.5\" x2=\"52.0\" y2=\"78.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"82.4\" x2=\"52.0\" y2=\"82.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"86.4\" x2=\"4.0\" y2=\"78.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"86.4\" x2=\"56.0\" y2=\"78.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"52.0\" y2=\"112.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-crida\" x1=\"26.0\" y1=\"82.4\" x2=\"58.8\" y2=\"110.9\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.55\"/><text x=\"73.2\" y=\"119.5\" text-anchor=\"middle\" class=\"fig-etq\">4 cm</text><text x=\"49.6\" y=\"48.4\" text-anchor=\"middle\" class=\"fig-etq\">15 cm</text></g></svg>"
  },
  {
   "id": "184",
   "ex": 184,
   "ap": "",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "",
   "enunciat": "Un cilindre té $9$ cm d'altura i $6$ cm de diàmetre de la base. En dibuixar-ne el desenvolupament pla, el rectangle lateral té una amplada igual a la longitud de la circumferència de la base. Calcula aquesta longitud.",
   "opcions": [
    "$54$ cm",
    "$\\approx9{,}42$ cm",
    "$\\approx28{,}26$ cm",
    "$\\approx18{,}84$ cm"
   ],
   "pistes": [
    "El diàmetre és $6$ cm, així que el radi és $3$ cm.",
    "La longitud de la circumferència és $L=2\\pi r$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgbXVsdGlwbGljYXQgbCdhbHR1cmEgcGVsIGRpw6BtZXRyZSwgJDlcXGNkb3Q2JC4gTGEgbG9uZ2l0dWQgZGUgbGEgY2lyY3VtZmVyw6huY2lhIMOpcyAkXFxwaVxcY2RvdDYkLiIsICJIYXMgZmV0IHNlcnZpciBlbCByYWRpICgkMyQgY20pIGVuIGxsb2MgZGVsIGRpw6BtZXRyZSBhIGxhIGbDs3JtdWxhOiBsYSBsb25naXR1ZCDDqXMgJEw9MlxccGkgcj1cXHBpIGQkLCBjb21wcm92YSBxdWUgbXVsdGlwbGlxdWVzIHBlciAkMiQgZWwgcmFkaSwgbyBkaXJlY3RhbWVudCBwZWwgZGnDoG1ldHJlLiIsICJIYXMgZmV0IHNlcnZpciBsJ2FsdHVyYSwgJDkkIGNtLiBMYSBsb25naXR1ZCBzdXJ0IGRlbCBkacOgbWV0cmU6ICRcXHBpXFxjZG90NiQuIiwgIiJdLCAiZXJyIjogWyJQSV9PQkxJREFUIiwgIkZBQ1RPUl9PQkxJREFUIiwgIkRBREVTX01BTF9UUklBREVTIiwgIiJdLCAicmVzIjogWyIkTD0yXFxwaSByPTJcXGNkb3Qzeyx9MTRcXGNkb3QzJCIsICIkTFxcYXBwcm94MTh7LH04NCQgY20iXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 187 164\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cilindre recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,29.6)\"><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 0 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 1 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><rect x=\"-52.0\" y=\"0.0\" width=\"104.0\" height=\"104.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"none\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"0.0\" cy=\"0.0\" rx=\"52.0\" ry=\"15.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"-52.0\" y1=\"2.5\" x2=\"-52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"2.5\" x2=\"52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-52.0\" y1=\"29.6\" x2=\"52.0\" y2=\"29.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-56.0\" y1=\"25.6\" x2=\"-48.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"25.6\" x2=\"56.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"0.0\" x2=\"75.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"104.0\" x2=\"75.5\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"72.0\" y1=\"0.0\" x2=\"72.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"-4.0\" x2=\"76.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"100.0\" x2=\"76.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"0\" y=\"43.5\" text-anchor=\"middle\" class=\"fig-etq petita\">6 cm</text><text x=\"92\" y=\"55.4\" text-anchor=\"middle\" class=\"fig-etq\">9 cm</text></g></svg>"
  },
  {
   "id": "189",
   "ex": 189,
   "ap": "",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "",
   "enunciat": "Calcula l'àrea total d'un con de $8$ cm de diàmetre de la base i $12$ cm de generatriu.",
   "opcions": [
    "$\\approx200{,}96$ cm$^2$",
    "$\\approx50{,}24$ cm$^2$",
    "$\\approx502{,}4$ cm$^2$",
    "$\\approx150{,}72$ cm$^2$"
   ],
   "pistes": [
    "El radi de la base és la meitat del diàmetre: $4$ cm.",
    "$A_{\\text{base}}=\\pi r^2\\approx50{,}24$ cm$^2$; $A_{\\text{lateral}}=\\pi rg\\approx150{,}72$ cm$^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiQXF1ZXN0YSDDqXMgbm9tw6lzIGwnw6ByZWEgZGUgbGEgYmFzZTogZW5jYXJhIGZhbHRhIHN1bWFyLWhpIGwnw6ByZWEgbGF0ZXJhbC4iLCAiU2VtYmxhIHF1ZSBoYXMgZmV0IHNlcnZpciBlbCBkacOgbWV0cmUgKCQ4JCBjbSkgZGlyZWN0YW1lbnQgY29tIGEgcmFkaTogZWwgcmFkaSBkZSBsYSBiYXNlIMOpcyBsYSBtZWl0YXQgZGVsIGRpw6BtZXRyZSwgJDQkIGNtLiIsICJBcXVlc3QgdmFsb3Igw6lzIG5vbcOpcyBsJ8OgcmVhIGxhdGVyYWw6IGVuY2FyYSBmYWx0YSBzdW1hci1oaSBsJ8OgcmVhIGRlIGxhIGJhc2UgY2lyY3VsYXIuIl0sICJlcnIiOiBbIiIsICJTVU1BX0RFX1BBUlRTX0lOQ09NUExFVEEiLCAiRkFDVE9SX09CTElEQVQiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyJdLCAicmVzIjogWyIkcj04OjI9NCQgY20iLCAiJEFfe1xcdGV4dHtiYXNlfX09XFxwaVxcY2RvdDReMlxcYXBwcm94NTB7LH0yNCQgY20kXjIkIiwgIiRBX3tcXHRleHR7bGF0ZXJhbH19PVxccGlcXGNkb3Q0XFxjZG90MTJcXGFwcHJveDE1MHssfTcyJCBjbSReMiQiLCAiJEFfe1xcdGV4dHt0b3RhbH19XFxhcHByb3g1MHssfTI0KzE1MHssfTcyXFxhcHByb3gyMDB7LH05NiQgY20kXjIkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 148 156\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Con recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,14.0)\"><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 0 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 1 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,0.0 -52.0,112.0 52.0,112.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 0 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 1 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"-52.0\" y1=\"112.0\" x2=\"52.0\" y2=\"112.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"-52.0\" y1=\"109.5\" x2=\"-52.0\" y2=\"78.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"109.5\" x2=\"52.0\" y2=\"78.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-52.0\" y1=\"82.4\" x2=\"52.0\" y2=\"82.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-56.0\" y1=\"86.4\" x2=\"-48.0\" y2=\"78.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"86.4\" x2=\"56.0\" y2=\"78.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"52.0\" y2=\"112.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><text x=\"0\" y=\"74.8\" text-anchor=\"middle\" class=\"fig-etq\">8 cm</text><text x=\"49.6\" y=\"48.4\" text-anchor=\"middle\" class=\"fig-etq\">12 cm</text></g></svg>"
  },
  {
   "id": "190",
   "ex": 190,
   "ap": "",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "",
   "enunciat": "Un con té $13$ cm de generatriu i $5$ cm de radi de la base. Calcula la seva altura.",
   "opcions": [
    "$\\approx13{,}93$ cm",
    "$8$ cm",
    "$12$ cm",
    "$18$ cm"
   ],
   "pistes": [
    "En un con, la generatriu $g$, el radi $r$ i l'altura $h$ compleixen $g^2=r^2+h^2$ (Pitàgores).",
    "Aïlla $h$: $h=\\sqrt{g^2-r^2}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgc3VtYXQgZWxzIHF1YWRyYXRzLiBMYSBnZW5lcmF0cml1IMOpcyBsYSBoaXBvdGVudXNhOiBlbHMgcXVhZHJhdHMgZXMgcmVzdGVuLiIsICJBcXVlc3QgdmFsb3Igc3VydCBkZSAkMTMtNSQ6IGxhIHJlbGFjacOzIGNvcnJlY3RhIGVudHJlIGFsdHVyYSwgcmFkaSBpIGdlbmVyYXRyaXUgw6lzIHBpdGFnw7JyaWNhLCAkZ14yPXJeMitoXjIkLCBubyB1bmEgc2ltcGxlIHJlc3RhLiIsICIiLCAiSGFzIHN1bWF0IGdlbmVyYXRyaXUgaSByYWRpICgkMTMrNSQpIGVuIGxsb2MgZCdhcGxpY2FyIFBpdMOgZ29yZXM6IGwnYWx0dXJhLCBlbCByYWRpIGkgbGEgZ2VuZXJhdHJpdSBmb3JtZW4gdW4gdHJpYW5nbGUgcmVjdGFuZ2xlIGFtYiBsYSBnZW5lcmF0cml1IGNvbSBhIGhpcG90ZW51c2EuIl0sICJlcnIiOiBbIlNJR05FX1BJVEFHT1JFUyIsICJTSUdORV9URVJNRV9JTkRFUEVOREVOVCIsICIiLCAiU0lHTkVfVEVSTUVfSU5ERVBFTkRFTlQiXSwgInJlcyI6IFsiJGg9XFxzcXJ0ezEzXjItNV4yfT1cXHNxcnR7MTY5LTI1fT1cXHNxcnR7MTQ0fSQiLCAiJGg9MTIkIGNtIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 168 156\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Con recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,14.0)\"><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 0 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 1 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,0.0 -52.0,112.0 52.0,112.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 0 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 1 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"0.0\" y1=\"112.0\" x2=\"52.0\" y2=\"112.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"109.5\" x2=\"0.0\" y2=\"78.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"109.5\" x2=\"52.0\" y2=\"78.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"82.4\" x2=\"52.0\" y2=\"82.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"86.4\" x2=\"4.0\" y2=\"78.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"86.4\" x2=\"56.0\" y2=\"78.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"52.0\" y2=\"112.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-crida\" x1=\"26.0\" y1=\"82.4\" x2=\"58.8\" y2=\"110.9\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.55\"/><text x=\"73.2\" y=\"119.5\" text-anchor=\"middle\" class=\"fig-etq\">5 cm</text><text x=\"49.6\" y=\"48.4\" text-anchor=\"middle\" class=\"fig-etq\">13 cm</text></g></svg>"
  },
  {
   "id": "191",
   "ex": 191,
   "ap": "",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 3,
   "encapcalament": "",
   "enunciat": "L'àrea d'una esfera és $803{,}84$ cm$^2$. Calcula el seu radi.",
   "opcions": [
    "$16$ cm",
    "$8$ cm",
    "$64$ cm",
    "$\\approx200{,}96$ cm"
   ],
   "pistes": [
    "L'àrea d'una esfera és $A=4\\pi r^2$.",
    "Aïlla $r^2=\\dfrac{A}{4\\pi}$ i fes l'arrel quadrada."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgZGl2aWRpdCBub23DqXMgZW50cmUgJFxccGkkLiBGYWx0YSBkaXZpZGlyIGVudHJlICQ0JC4iLCAiIiwgIkFxdWVzdCDDqXMgZWwgdmFsb3IgZGUgJHJeMiQgKCQ4MDN7LH04NDo0XFxwaSQpLCBubyBkZSAkciQ6IGVuY2FyYSBmYWx0YSBmZXIgbCdhcnJlbCBxdWFkcmFkYS4iLCAiSGFzIGRpdmlkaXQgbm9tw6lzIGVudHJlICQ0JC4gRmFsdGEgZGl2aWRpciBlbnRyZSAkXFxwaSQgaSBmZXIgbCdhcnJlbC4iXSwgImVyciI6IFsiRkFDVE9SX09CTElEQVQiLCAiIiwgIkFSUkVMX09CTElEQURBIiwgIlBBU19JTlRFUk1FRElfUEVSX1JFU1BPU1RBIl0sICJyZXMiOiBbIiRyXjI9XFxkZnJhY3s4MDN7LH04NH17NFxcY2RvdDN7LH0xNH09NjQkIiwgIiRyPVxcc3FydHs2NH09OCQgY20iXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 161 144\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Esfera amb el radi marcat.</title><g transform=\"translate(72.0,72.0)\"><circle cx=\"0.0\" cy=\"0.0\" r=\"58.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"0.0\" cy=\"0.0\" rx=\"58.0\" ry=\"17.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"58.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-crida\" x1=\"29.0\" y1=\"0.0\" x2=\"64.8\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.55\"/><text x=\"71\" y=\"2.9\" text-anchor=\"middle\" class=\"fig-etq petita\">r</text></g></svg>"
  },
  {
   "id": "186",
   "ex": 186,
   "ap": "",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "L'àrea lateral d'un cilindre de radi $10$ cm és $756{,}6$ cm$^2$. Calcula la seva altura.",
   "opcions": [
    "$75{,}66$ cm",
    "$\\approx240{,}96$ cm",
    "$\\approx12{,}05$ cm",
    "$\\approx24{,}10$ cm"
   ],
   "pistes": [
    "L'àrea lateral d'un cilindre és $A_{\\text{lateral}}=2\\pi rh$.",
    "Aïlla $h$: $h=\\dfrac{A_{\\text{lateral}}}{2\\pi r}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJObyBoYXMgZGl2aWRpdCBwZWwgcHJvZHVjdGUgY29tcGxldCAkMlxccGkgciQ6IGNhbCBkaXZpZGlyICQ3NTZ7LH02JCBlbnRyZSAkMlxcY2RvdDN7LH0xNFxcY2RvdDEwJCwgbm8gbm9tw6lzIGVudHJlICQxMCQuIiwgIkhhcyBkaXZpZGl0IG5vbcOpcyBlbnRyZSAkXFxwaSQuIEZhbHRhIGRpdmlkaXIgZW50cmUgJDJyPTIwJC4iLCAiIiwgIkFxdWVzdCB2YWxvciBzdXJ0IGRlIGRpdmlkaXIgbm9tw6lzIGVudHJlICRcXHBpIHIkIGVuIGxsb2MgZGUgJDJcXHBpIHIkOiByZWNvcmRhIGVsIGZhY3RvciAkMiQgZGUgbCfDoHJlYSBsYXRlcmFsIGRlbCBjaWxpbmRyZS4iXSwgImVyciI6IFsiT1JEUkVfTVVMVElQTElDQUNJT19ESVZJU0lPIiwgIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iLCAiIiwgIkZBQ1RPUl9PQkxJREFUIl0sICJyZXMiOiBbIiRoPVxcZGZyYWN7NzU2eyx9Nn17MlxcY2RvdDN7LH0xNFxcY2RvdDEwfSQiLCAiJGhcXGFwcHJveDEyeyx9MDUkIGNtIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 167 164\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cilindre recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,29.6)\"><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 0 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 1 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><rect x=\"-52.0\" y=\"0.0\" width=\"104.0\" height=\"104.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"none\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"0.0\" cy=\"0.0\" rx=\"52.0\" ry=\"15.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"2.5\" x2=\"0.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"2.5\" x2=\"52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"29.6\" x2=\"52.0\" y2=\"29.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"25.6\" x2=\"4.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"25.6\" x2=\"56.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"0.0\" x2=\"75.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"104.0\" x2=\"75.5\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"72.0\" y1=\"0.0\" x2=\"72.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"-4.0\" x2=\"76.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"100.0\" x2=\"76.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"26\" y=\"43.5\" text-anchor=\"middle\" class=\"fig-etq petita\">10 cm</text><text x=\"83\" y=\"55.4\" text-anchor=\"middle\" class=\"fig-etq\">h</text></g></svg>"
  },
  {
   "id": "187",
   "ex": 187,
   "ap": "",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "L'àrea total d'un cilindre és $471$ cm$^2$ i la seva altura és el doble del radi. Calcula el radi i l'altura del cilindre.",
   "opcions": [
    "$r=25$ cm, $h=50$ cm",
    "$r=5$ cm, $h=10$ cm",
    "$r\\approx6{,}12$ cm, $h\\approx12{,}25$ cm",
    "$r=10$ cm, $h=5$ cm"
   ],
   "pistes": [
    "Amb $h=2r$: $A_{\\text{total}}=2\\pi r^2+2\\pi r\\cdot2r=6\\pi r^2$.",
    "Aïlla $r^2=\\dfrac{471}{6\\pi}$ i fes l'arrel quadrada."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgdHJvYmF0ICRyXjI9MjUkLiBFbmNhcmEgZmFsdGEgZmVyIGwnYXJyZWwuIiwgIiIsICJUJ2hhcyBkZWl4YXQgbGVzIGR1ZXMgYmFzZXMgaSBoYXMgZmV0ICQ0XFxwaSByXjI9NDcxJC4gTCfDoHJlYSB0b3RhbCDDqXMgJDJcXHBpIHJeMis0XFxwaSByXjI9NlxccGkgcl4yJC4iLCAiSGFzIGludGVyY2FudmlhdCBlbHMgcGFwZXJzIGRlbCByYWRpIGkgbCdhbHR1cmE6IGwnZW51bmNpYXQgZGl1IHF1ZSBsJ2FsdHVyYSDDqXMgZWwgRE9CTEUgZGVsIHJhZGksIG5vIGFsIHJldsOpcy4iXSwgImVyciI6IFsiQVJSRUxfT0JMSURBREEiLCAiIiwgIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iLCAiUEFQRVJTX0lOVEVSQ0FOVklBVFMiXSwgInJlcyI6IFsiJDZcXHBpIHJeMj00NzEgXFxSaWdodGFycm93IHJeMj1cXGRmcmFjezQ3MX17NlxcY2RvdDN7LH0xNH09MjUkIiwgIiRyPVxcc3FydHsyNX09NSQgY20gJFxcUmlnaHRhcnJvdyBoPTJcXGNkb3Q1PTEwJCBjbSJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 171 164\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cilindre recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,29.6)\"><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 0 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 1 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><rect x=\"-52.0\" y=\"0.0\" width=\"104.0\" height=\"104.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"none\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"0.0\" cy=\"0.0\" rx=\"52.0\" ry=\"15.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"2.5\" x2=\"0.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"2.5\" x2=\"52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"29.6\" x2=\"52.0\" y2=\"29.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"25.6\" x2=\"4.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"25.6\" x2=\"56.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"0.0\" x2=\"75.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"104.0\" x2=\"75.5\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"72.0\" y1=\"0.0\" x2=\"72.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"-4.0\" x2=\"76.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"100.0\" x2=\"76.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"26\" y=\"43.5\" text-anchor=\"middle\" class=\"fig-etq petita\">r</text><text x=\"83\" y=\"55.4\" text-anchor=\"middle\" class=\"fig-etq\">2r</text></g></svg>"
  },
  {
   "id": "193a",
   "ex": 193,
   "ap": "a",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Un cilindre té radi $10$ cm i altura $10$ cm. Es vol construir un con amb el mateix radi de base.",
   "enunciat": "Un cilindre té radi $10$ cm i altura $10$ cm. Es vol construir un con amb el mateix radi de base. Quina generatriu ha de tenir el con perquè la seva àrea lateral coincideixi amb l'àrea lateral del cilindre?",
   "opcions": [
    "$20$ cm",
    "$40$ cm",
    "$62{,}8$ cm",
    "$10$ cm"
   ],
   "pistes": [
    "Àrea lateral del cilindre: $A_{\\text{lateral,cil}}=2\\pi rh\\approx628$ cm$^2$.",
    "Iguala-la a l'àrea lateral del con, $\\pi rg$, i aïlla $g$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIHByZXMgbCfDoHJlYSBsYXRlcmFsIGRlbCBjb24gY29tICRcXGRmcmFje1xccGkgcmd9ezJ9JC4gw4lzICRcXHBpIHJnJCwgc2Vuc2UgZGl2aWRpci4iLCAiVCdoYXMgZGVpeGF0ICRcXHBpJCBlbiB1biBkZWxzIGNvc3RhdHM6ICQ2Mjg9MTBnJC4gTCdlcXVhY2nDsyDDqXMgJDYyOD1cXHBpXFxjZG90MTBcXGNkb3QgZyQuIiwgIkFxdWVzdCB2YWxvciDDqXMgZWwgcmFkaSwgbm8gbGEgZ2VuZXJhdHJpdSBxdWUgZmEgcXVlIGNvaW5jaWRlaXhpbiBsZXMgw6ByZWVzIGxhdGVyYWxzOiBjYWwgaWd1YWxhciAkMlxccGkgcmhfe1xcdGV4dHtjaWx9fT1cXHBpIHJnJCBpIGHDr2xsYXIgJGckLiJdLCAiZXJyIjogWyIiLCAiUFJPRFVDVEVfTUFMIiwgIlBJX09CTElEQVQiLCAiUEFTX0lOVEVSTUVESV9QRVJfUkVTUE9TVEEiXSwgInJlcyI6IFsiJDJcXHBpXFxjZG90MTBcXGNkb3QxMD1cXHBpXFxjZG90MTBcXGNkb3QgZyQiLCAiJGc9XFxkZnJhY3syXFxjZG90MTBcXGNkb3QxMH17MTB9PTIwJCBjbSJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 197 164\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cilindre recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,29.6)\"><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 0 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 1 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><rect x=\"-52.0\" y=\"0.0\" width=\"104.0\" height=\"104.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"none\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"0.0\" cy=\"0.0\" rx=\"52.0\" ry=\"15.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"2.5\" x2=\"0.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"2.5\" x2=\"52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"29.6\" x2=\"52.0\" y2=\"29.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"25.6\" x2=\"4.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"25.6\" x2=\"56.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"0.0\" x2=\"75.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"104.0\" x2=\"75.5\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"72.0\" y1=\"0.0\" x2=\"72.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"-4.0\" x2=\"76.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"100.0\" x2=\"76.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"26\" y=\"43.5\" text-anchor=\"middle\" class=\"fig-etq petita\">10 cm</text><text x=\"98\" y=\"55.4\" text-anchor=\"middle\" class=\"fig-etq\">10 cm</text></g></svg>"
  },
  {
   "id": "193b",
   "ex": 193,
   "ap": "b",
   "bloc": "cossos_rodons",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Un cilindre té radi $10$ cm i altura $10$ cm. Es vol construir un con amb el mateix radi de base.",
   "enunciat": "Un cilindre té radi $10$ cm i altura $10$ cm. Es vol construir un con amb el mateix radi de base. Quina generatriu ha de tenir el con perquè la seva àrea total coincideixi amb l'àrea total del cilindre?",
   "opcions": [
    "$30$ cm",
    "$60$ cm",
    "$40$ cm",
    "$20$ cm"
   ],
   "pistes": [
    "Àrea total del cilindre: $A_{\\text{total,cil}}=2\\pi r^2+2\\pi rh\\approx1256$ cm$^2$.",
    "Iguala-la a l'àrea total del con, $\\pi r^2+\\pi rg$, i aïlla $g$: com que les dues tenen una base $\\pi r^2$ igual, es simplifica a $\\pi rg=2\\pi r^2+2\\pi rh-\\pi r^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIHByZXMgbCfDoHJlYSBsYXRlcmFsIGRlbCBjb24gY29tICRcXGRmcmFje1xccGkgcmd9ezJ9JC4gw4lzICRcXHBpIHJnJCwgc2Vuc2UgZGl2aWRpci4iLCAiVCdoYXMgZGVpeGF0IGxhIGJhc2UgZGVsIGNvbjogJDEyNTY9XFxwaVxcY2RvdDEwXFxjZG90IGckLiBMJ8OgcmVhIHRvdGFsIGRlbCBjb24gw6lzICRcXHBpIHJeMitcXHBpIHJnJC4iLCAiQXF1ZXN0IMOpcyBlbCB2YWxvciBkZSBsJ2FwYXJ0YXQgYW50ZXJpb3IgKGlndWFsYW50IG5vbcOpcyBsZXMgw6ByZWVzIGxhdGVyYWxzKTogYXF1w60gY2FsIGlndWFsYXIgbGVzIMOgcmVlcyBUT1RBTFMsIHF1ZSB0YW1iw6kgaW5jbG91ZW4gbGVzIGJhc2VzIGNpcmN1bGFycy4iXSwgImVyciI6IFsiIiwgIlBST0RVQ1RFX01BTCIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iXSwgInJlcyI6IFsiJFxccGlcXGNkb3QxMF4yK1xccGlcXGNkb3QxMFxcY2RvdCBnPTJcXHBpXFxjZG90MTBeMisyXFxwaVxcY2RvdDEwXFxjZG90MTAkIiwgIiQxMGc9MlxcY2RvdDEwXjIrMlxcY2RvdDEwXFxjZG90MTAtMTBeMj0zMDAkIiwgIiRnPTMwJCBjbSJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 197 164\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cilindre recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,29.6)\"><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 0 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 1 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><rect x=\"-52.0\" y=\"0.0\" width=\"104.0\" height=\"104.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"none\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"0.0\" cy=\"0.0\" rx=\"52.0\" ry=\"15.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"2.5\" x2=\"0.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"2.5\" x2=\"52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"29.6\" x2=\"52.0\" y2=\"29.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"25.6\" x2=\"4.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"25.6\" x2=\"56.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"0.0\" x2=\"75.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"104.0\" x2=\"75.5\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"72.0\" y1=\"0.0\" x2=\"72.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"-4.0\" x2=\"76.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"100.0\" x2=\"76.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"26\" y=\"43.5\" text-anchor=\"middle\" class=\"fig-etq petita\">10 cm</text><text x=\"98\" y=\"55.4\" text-anchor=\"middle\" class=\"fig-etq\">10 cm</text></g></svg>"
  },
  {
   "id": "365a",
   "ex": 365,
   "ap": "a",
   "bloc": "volums_aplicacions",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula el volum d'aquest ortoedre (prisma de base rectangular). Recorda: $V=a\\cdot b\\cdot c$.",
   "enunciat": "Arestes de $2$ cm, $3$ cm i $4$ cm.",
   "opcions": [
    "$9$ cm$^3$",
    "$8$ cm$^3$",
    "$24$ cm$^3$",
    "$52$ cm$^2$"
   ],
   "pistes": [
    "Multiplica les tres arestes.",
    "$2\\cdot3=6$, i $6\\cdot4$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgc3VtYXQgbGVzIGFyZXN0ZXMuIEVsIHZvbHVtIMOpcyBlbCBQUk9EVUNURTogJDJcXGNkb3QzXFxjZG90NCQuIiwgIkhhcyBkaXZpZGl0IHBlciAkMyQuIEVsIHRlcsOnIGRlbCB2b2x1bSB2YSBub23DqXMgYW1iIHBpcsOgbWlkZXMgaSBjb25zLiBQcmlzbWVzLCBjaWxpbmRyZXMgaSBjdWJzIHPDs24gYmFzZSBwZXIgYWx0dXJhLCBzZW5zZSBkaXZpZGlyLiIsICIiLCAiSGFzIGNhbGN1bGF0IGwnw6ByZWEgdG90YWwgKGxhIHN1cGVyZsOtY2llIGRlIGxlcyBjYXJlcykuIEVzIGRlbWFuYSBlbCB2b2x1bSwgZW4gY20kXjMkLiJdLCAiZXJyIjogWyJQUk9EVUNURV9QRVJfU1VNQSIsICJGQUNUT1JfVFJFU19WT0xVTSIsICIiLCAiRElNRU5TSU9fRVhQT05FTlRfTUFMIl0sICJyZXMiOiBbIiRWPTJcXGNkb3QzXFxjZG90ND0yNCQgY20kXjMkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 180 231\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Ortoedre d'arestes 2 cm, 3 cm i 4 cm, en perspectiva.</title><g transform=\"translate(64.6,73.8)\"><polygon points=\"0.0,0.0 55.0,0.0 55.0,110.0 0.0,110.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,0.0 46.0,-46.0 101.0,-46.0 55.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"55.0,0.0 101.0,-46.0 101.0,64.0 55.0,110.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"112.5\" x2=\"0.0\" y2=\"129.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"55.0\" y1=\"112.5\" x2=\"55.0\" y2=\"129.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"126.0\" x2=\"55.0\" y2=\"126.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"122.0\" x2=\"4.0\" y2=\"130.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"51.0\" y1=\"122.0\" x2=\"59.0\" y2=\"130.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"0.0\" x2=\"-19.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"110.0\" x2=\"-19.5\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-16.0\" y1=\"0.0\" x2=\"-16.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-12.0\" y1=\"-4.0\" x2=\"-20.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-12.0\" y1=\"106.0\" x2=\"-20.0\" y2=\"114.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"53.2\" y1=\"-1.8\" x2=\"42.6\" y2=\"-12.4\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"99.2\" y1=\"-47.8\" x2=\"88.6\" y2=\"-58.4\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"45.1\" y1=\"-9.9\" x2=\"91.1\" y2=\"-55.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"45.1\" y1=\"-4.2\" x2=\"45.1\" y2=\"-15.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"91.1\" y1=\"-50.2\" x2=\"91.1\" y2=\"-61.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"27.5\" y=\"140.4\" text-anchor=\"middle\" class=\"fig-etq\">2 cm</text><text x=\"-36\" y=\"58.4\" text-anchor=\"middle\" class=\"fig-etq\">4 cm</text><text x=\"68.5\" y=\"-51.6\" text-anchor=\"middle\" class=\"fig-etq petita\">3 cm</text></g></svg>"
  },
  {
   "id": "365b",
   "ex": 365,
   "ap": "b",
   "bloc": "volums_aplicacions",
   "tipus": "A",
   "dif": 1,
   "encapcalament": "Calcula el volum d'aquest ortoedre (prisma de base rectangular). Recorda: $V=a\\cdot b\\cdot c$.",
   "enunciat": "Arestes de $5$ cm, $2$ cm i $10$ cm.",
   "opcions": [
    "$\\approx33{,}33$ cm$^3$",
    "$100$ cm$^3$",
    "$160$ cm$^2$",
    "$17$ cm$^3$"
   ],
   "pistes": [
    "Multiplica les tres arestes.",
    "$5\\cdot2=10$, i $10\\cdot10$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgZGl2aWRpdCBwZXIgJDMkLiBFbCB0ZXLDpyBkZWwgdm9sdW0gdmEgbm9tw6lzIGFtYiBwaXLDoG1pZGVzIGkgY29ucy4gUHJpc21lcywgY2lsaW5kcmVzIGkgY3VicyBzw7NuIGJhc2UgcGVyIGFsdHVyYSwgc2Vuc2UgZGl2aWRpci4iLCAiIiwgIkhhcyBjYWxjdWxhdCBsJ8OgcmVhIHRvdGFsIChsYSBzdXBlcmbDrWNpZSBkZSBsZXMgY2FyZXMpLiBFcyBkZW1hbmEgZWwgdm9sdW0sIGVuIGNtJF4zJC4iLCAiSGFzIHN1bWF0IGxlcyBhcmVzdGVzLiBFbCB2b2x1bSDDqXMgZWwgUFJPRFVDVEU6ICQ1XFxjZG90MlxcY2RvdDEwJC4iXSwgImVyciI6IFsiRkFDVE9SX1RSRVNfVk9MVU0iLCAiIiwgIkRJTUVOU0lPX0VYUE9ORU5UX01BTCIsICJQUk9EVUNURV9QRVJfU1VNQSJdLCAicmVzIjogWyIkVj01XFxjZG90MlxcY2RvdDEwPTEwMCQgY20kXjMkIl19",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 166 208\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Ortoedre d'arestes 5 cm, 2 cm i 10 cm, en perspectiva.</title><g transform=\"translate(74.3,50.8)\"><polygon points=\"0.0,0.0 55.0,0.0 55.0,110.0 0.0,110.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,0.0 22.0,-22.0 77.0,-22.0 55.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"55.0,0.0 77.0,-22.0 77.0,88.0 55.0,110.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"112.5\" x2=\"0.0\" y2=\"129.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"55.0\" y1=\"112.5\" x2=\"55.0\" y2=\"129.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"126.0\" x2=\"55.0\" y2=\"126.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"122.0\" x2=\"4.0\" y2=\"130.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"51.0\" y1=\"122.0\" x2=\"59.0\" y2=\"130.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"0.0\" x2=\"-19.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"110.0\" x2=\"-19.5\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-16.0\" y1=\"0.0\" x2=\"-16.0\" y2=\"110.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-12.0\" y1=\"-4.0\" x2=\"-20.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-12.0\" y1=\"106.0\" x2=\"-20.0\" y2=\"114.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"53.2\" y1=\"-1.8\" x2=\"42.6\" y2=\"-12.4\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"75.2\" y1=\"-23.8\" x2=\"64.6\" y2=\"-34.4\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"45.1\" y1=\"-9.9\" x2=\"67.1\" y2=\"-31.9\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"45.1\" y1=\"-4.2\" x2=\"45.1\" y2=\"-15.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"67.1\" y1=\"-26.2\" x2=\"67.1\" y2=\"-37.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"27.5\" y=\"140.4\" text-anchor=\"middle\" class=\"fig-etq\">5 cm</text><text x=\"-42\" y=\"58.4\" text-anchor=\"middle\" class=\"fig-etq\">10 cm</text><text x=\"45.5\" y=\"-28.6\" text-anchor=\"middle\" class=\"fig-etq petita\">2 cm</text></g></svg>"
  },
  {
   "id": "195a",
   "ex": 195,
   "ap": "a",
   "bloc": "volums_aplicacions",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula el volum d'aquest cos geomètric:",
   "enunciat": "Calcula el volum d'aquest cos geomètric: una piràmide quadrangular regular de costat de base $4$ cm i altura $2$ cm.",
   "opcions": [
    "$\\approx5{,}33$ cm$^3$",
    "$32$ cm$^3$",
    "$\\approx2{,}67$ cm$^3$",
    "$\\approx10{,}67$ cm$^3$"
   ],
   "pistes": [
    "Àrea de la base: $A_{\\text{base}}=4^2=16$ cm$^2$.",
    "Volum d'una piràmide: $V=\\dfrac{A_{\\text{base}}\\cdot h}{3}$."
   ],
   "nota": "D'aquest exercici hi ha els apartats a, c, e i f: els altres eren cossos que no es poden identificar amb seguretat sense la figura.",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgZmV0ICQ0XFxjZG90MiQgZW4gY29tcHRlcyBkZSAkNF4yJC4gTGEgYmFzZSBmYSAkMTYkIGNtJF4yJC4iLCAiTm8gaGFzIGRpdmlkaXQgZW50cmUgJDMkOiBlbCB2b2x1bSBkJ3VuYSBwaXLDoG1pZGUgw6lzICRWPVxcZGZyYWN7QV97XFx0ZXh0e2Jhc2V9fVxcY2RvdCBofXszfSQsIG5vICRBX3tcXHRleHR7YmFzZX19XFxjZG90IGgkIHNlbnNlIGRpdmlkaXIuIiwgIkhhcyBwcmVzIGVsIGNvc3RhdCwgJDQkLCBjb20gc2kgZm9zIGwnw6ByZWEgZGUgbGEgYmFzZS4gTGEgYmFzZSBmYSAkNF4yPTE2JCBjbSReMiQuIiwgIiJdLCAiZXJyIjogWyJQT1RFTkNJQV9DT01fUFJPRFVDVEUiLCAiRkFDVE9SX1RSRVNfVk9MVU0iLCAiRkFDVE9SX09CTElEQVQiLCAiIl0sICJyZXMiOiBbIiRWPVxcZGZyYWN7MTZcXGNkb3QyfXszfSQiLCAiJFZcXGFwcHJveDEweyx9NjckIGNtJF4zJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 174 184\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base quadrangular regular, en perspectiva.</title><g transform=\"translate(109.8,126.0)\"><polygon points=\"0.0,-15.0 50.0,0.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 50.0,0.0 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"1.6\"/><path d=\"M 11.0 0.0 L 11.0 -11.0 L 0.0 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"-112.0\" x2=\"-71.5\" y2=\"-112.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"0.0\" x2=\"-71.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-68.0\" y1=\"-112.0\" x2=\"-68.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-116.0\" x2=\"-72.0\" y2=\"-108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-64.0\" y1=\"-4.0\" x2=\"-72.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"50.7\" y1=\"2.4\" x2=\"55.6\" y2=\"18.7\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.7\" y1=\"17.4\" x2=\"5.6\" y2=\"33.7\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.6\" y1=\"15.3\" x2=\"4.6\" y2=\"30.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"57.3\" y1=\"10.3\" x2=\"51.9\" y2=\"20.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"7.3\" y1=\"25.3\" x2=\"1.9\" y2=\"35.3\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"-83\" y=\"-53.1\" text-anchor=\"middle\" class=\"fig-etq petita\">2 cm</text><text x=\"33.9\" y=\"40.6\" text-anchor=\"middle\" class=\"fig-etq\">4 cm</text></g></svg>"
  },
  {
   "id": "195c",
   "ex": 195,
   "ap": "c",
   "bloc": "volums_aplicacions",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula el volum d'aquest cos geomètric:",
   "enunciat": "Calcula el volum d'aquest cos geomètric: un cilindre de radi $4$ cm i altura $4$ cm.",
   "opcions": [
    "$\\approx200{,}96$ cm$^3$",
    "$\\approx100{,}48$ cm$^3$",
    "$\\approx66{,}99$ cm$^3$",
    "$\\approx50{,}24$ cm$^3$"
   ],
   "pistes": [
    "Àrea de la base: $A_{\\text{base}}=\\pi r^2\\approx50{,}24$ cm$^2$.",
    "Volum d'un cilindre: $V=A_{\\text{base}}\\cdot h$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiQXF1ZXN0YSDDqXMgbCfDoHJlYSBsYXRlcmFsLCAkMlxccGlcXGNkb3Q0XFxjZG90NCQuIEVsIHZvbHVtIMOpcyAkXFxwaVxcY2RvdDReMlxcY2RvdDQkLiIsICJIYXMgZGl2aWRpdCBlbnRyZSAkMyQ6IGVsIHZvbHVtIGQndW4gQ0lMSU5EUkUgbm8gZXMgZGl2aWRlaXggZW50cmUgJDMkIChhaXjDsiBub23DqXMgcGFzc2EgYW1iIHBpcsOgbWlkZXMgaSBjb25zKS4iLCAiQXF1ZXN0IHZhbG9yIMOpcyBsJ8OgcmVhIGRlIGxhIGJhc2UsIG5vIGVsIHZvbHVtOiBlbmNhcmEgZmFsdGEgbXVsdGlwbGljYXItbGEgcGVyIGwnYWx0dXJhLiJdLCAiZXJyIjogWyIiLCAiRElNRU5TSU9fRVhQT05FTlRfTUFMIiwgIkZBQ1RPUl9UUkVTX1ZPTFVNIiwgIkZBQ1RPUl9PQkxJREFUIl0sICJyZXMiOiBbIiRWPVxccGlcXGNkb3Q0XjJcXGNkb3Q0JCIsICIkVlxcYXBwcm94MjAweyx9OTYkIGNtJF4zJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 187 164\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cilindre recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,29.6)\"><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 0 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 104.0 A 52.0 15.6 0 0 1 52.0 104.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><rect x=\"-52.0\" y=\"0.0\" width=\"104.0\" height=\"104.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"none\"/><line x1=\"-52.0\" y1=\"0.0\" x2=\"-52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"52.0\" y1=\"0.0\" x2=\"52.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"2\"/><ellipse cx=\"0.0\" cy=\"0.0\" rx=\"52.0\" ry=\"15.6\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"52.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"2.5\" x2=\"0.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"2.5\" x2=\"52.0\" y2=\"33.1\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"29.6\" x2=\"52.0\" y2=\"29.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"25.6\" x2=\"4.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"25.6\" x2=\"56.0\" y2=\"33.6\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"0.0\" x2=\"75.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"54.5\" y1=\"104.0\" x2=\"75.5\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"72.0\" y1=\"0.0\" x2=\"72.0\" y2=\"104.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"-4.0\" x2=\"76.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"68.0\" y1=\"100.0\" x2=\"76.0\" y2=\"108.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"26\" y=\"43.5\" text-anchor=\"middle\" class=\"fig-etq petita\">4 cm</text><text x=\"92\" y=\"55.4\" text-anchor=\"middle\" class=\"fig-etq\">4 cm</text></g></svg>"
  },
  {
   "id": "195e",
   "ex": 195,
   "ap": "e",
   "bloc": "volums_aplicacions",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula el volum d'aquest cos geomètric:",
   "enunciat": "Calcula el volum d'aquest cos geomètric: un con de radi $1{,}5$ cm i altura $5$ cm.",
   "opcions": [
    "$\\approx17{,}66$ cm$^3$",
    "$\\approx7{,}85$ cm$^3$",
    "$\\approx35{,}33$ cm$^3$",
    "$\\approx11{,}78$ cm$^3$"
   ],
   "pistes": [
    "Àrea de la base: $A_{\\text{base}}=\\pi r^2\\approx7{,}07$ cm$^2$.",
    "Volum d'un con: $V=\\dfrac{A_{\\text{base}}\\cdot h}{3}$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDMsICJkaWFnIjogWyJIYXMgZGl2aWRpdCBwZXIgJDIkLiBFbiB1biBjb24gZXMgZGl2aWRlaXggcGVyICQzJC4iLCAiTCfDoHJlYSBkZSBsYSBiYXNlIMOpcyAkXFxwaVxcY2RvdDF7LH01XjJcXGFwcHJveDd7LH0wNyQgY20kXjIkLCBubyAkXFxwaVxcY2RvdDF7LH01XFxhcHByb3g0eyx9NzEkIGNtJF4yJDogY29tcHJvdmEgcXVlIGhhcyBlbGV2YXQgZWwgcmFkaSBhbCBxdWFkcmF0LiIsICJObyBoYXMgZGl2aWRpdCBlbnRyZSAkMyQ6IGVsIHZvbHVtIGQndW4gY29uIMOpcyAkVj1cXGRmcmFje0Ffe1xcdGV4dHtiYXNlfX1cXGNkb3QgaH17M30kLCBubyAkQV97XFx0ZXh0e2Jhc2V9fVxcY2RvdCBoJCBzZW5zZSBkaXZpZGlyLiIsICIiXSwgImVyciI6IFsiT1JEUkVfTVVMVElQTElDQUNJT19ESVZJU0lPIiwgIkZBQ1RPUl9PQkxJREFUIiwgIkZBQ1RPUl9UUkVTX1ZPTFVNIiwgIiJdLCAicmVzIjogWyIkVj1cXGRmcmFje1xccGlcXGNkb3Qxeyx9NV4yXFxjZG90NX17M30kIiwgIiRWXFxhcHByb3gxMXssfTc4JCBjbSReMyQiXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 182 156\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Con recte, dibuixat en perspectiva.</title><g transform=\"translate(66.0,14.0)\"><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 0 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 1 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,0.0 -52.0,112.0 52.0,112.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 0 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M -52.0 112.0 A 52.0 15.6 0 0 1 52.0 112.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"0.0\" y1=\"112.0\" x2=\"52.0\" y2=\"112.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"109.5\" x2=\"0.0\" y2=\"78.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"52.0\" y1=\"109.5\" x2=\"52.0\" y2=\"78.9\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"82.4\" x2=\"52.0\" y2=\"82.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"86.4\" x2=\"4.0\" y2=\"78.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"48.0\" y1=\"86.4\" x2=\"56.0\" y2=\"78.4\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line x1=\"0.0\" y1=\"0.0\" x2=\"0.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><path d=\"M 11.0 112.0 L 11.0 101.0 L 0.0 101.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"0.0\" x2=\"-21.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-2.5\" y1=\"112.0\" x2=\"-21.5\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"-18.0\" y1=\"0.0\" x2=\"-18.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-14.0\" y1=\"-4.0\" x2=\"-22.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-14.0\" y1=\"108.0\" x2=\"-22.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-crida\" x1=\"26.0\" y1=\"82.4\" x2=\"59.4\" y2=\"115.6\" stroke=\"currentColor\" stroke-width=\"1\" stroke-opacity=\"0.55\"/><text x=\"79.7\" y=\"124.2\" text-anchor=\"middle\" class=\"fig-etq\">1,5 cm</text><text x=\"-33\" y=\"32.1\" text-anchor=\"middle\" class=\"fig-etq petita\">5 cm</text></g></svg>"
  },
  {
   "id": "195f",
   "ex": 195,
   "ap": "f",
   "bloc": "volums_aplicacions",
   "tipus": "A",
   "dif": 2,
   "encapcalament": "Calcula el volum d'aquest cos geomètric:",
   "enunciat": "Calcula el volum d'aquest cos geomètric: un cub d'aresta $4$ cm.",
   "opcions": [
    "$96$ cm$^3$",
    "$64$ cm$^3$",
    "$48$ cm$^3$",
    "$16$ cm$^3$"
   ],
   "pistes": [
    "El volum d'un cub d'aresta $L$ és $V=L^3$.",
    "$4^3$ vol dir $4\\cdot4\\cdot4$. Compte: $4^2$ seria l'àrea d'una cara, i $6\\cdot4^2$, l'àrea de tot el cub."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJBcXVlc3RhIMOpcyBsJ8OgcmVhIHRvdGFsLCAkNlxcY2RvdDReMiQuIEVsIHZvbHVtIMOpcyAkNF4zJC4iLCAiIiwgIkhhcyBmZXQgJDReMlxcY2RvdDMkLiBFbCBjdWIgw6lzICQ0XFxjZG90NFxcY2RvdDQkLiIsICJBcXVlc3QgdmFsb3Igw6lzICQ0XjIkLCBubyAkNF4zJDogZWwgdm9sdW0gZCd1biBjdWIgw6lzICRWPUxeMyQsIG5vICRMXjIkLiJdLCAiZXJyIjogWyJESU1FTlNJT19FWFBPTkVOVF9NQUwiLCAiIiwgIlBPVEVOQ0lBX0NPTV9QUk9EVUNURSIsICJESU1FTlNJT19FWFBPTkVOVF9NQUwiXSwgInJlcyI6IFsiJFY9NF4zPTRcXGNkb3Q0XFxjZG90NCQiLCAiJFY9NjQkIGNtJF4zJCJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 158 191\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cub d'aresta 4 cm, dibuixat en perspectiva.</title><g transform=\"translate(14.0,48.0)\"><polygon points=\"0.0,0.0 96.0,0.0 96.0,96.0 0.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,0.0 34.0,-34.0 130.0,-34.0 96.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"96.0,0.0 130.0,-34.0 130.0,62.0 96.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"96.0\" x2=\"34.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"34.0\" y2=\"-34.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"130.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"98.5\" x2=\"0.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"96.0\" y1=\"98.5\" x2=\"96.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"112.0\" x2=\"96.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"108.0\" x2=\"4.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"92.0\" y1=\"108.0\" x2=\"100.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"48\" y=\"126.4\" text-anchor=\"middle\" class=\"fig-etq\">4 cm</text></g></svg>"
  },
  {
   "id": "196a",
   "ex": 196,
   "ap": "a",
   "bloc": "volums_aplicacions",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Es vol pintar una habitació de $4$ m per $6$ m i $3$ m d'altura, incloent-hi el sostre (però no el terra). Un pot de pintura cobreix $30$ m$^2$.",
   "enunciat": "Es vol pintar una habitació de $4$ m per $6$ m i $3$ m d'altura, incloent-hi el sostre (però no el terra). Un pot de pintura cobreix $30$ m$^2$. Quants pots de pintura calen com a mínim?",
   "opcions": [
    "$2{,}8$ pots",
    "$3$ pots",
    "$2$ pots",
    "$4$ pots"
   ],
   "pistes": [
    "Superfície de les parets: $2(4\\cdot3)+2(6\\cdot3)=60$ m$^2$.",
    "Superfície del sostre: $4\\cdot6=24$ m$^2$; total $84$ m$^2$ (el terra no es pinta).",
    "Nombre de pots: $84:30=2{,}8$, i com que amb $2$ pots no n'hi ha prou, cal arrodonir cap amunt."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJFbCBub21icmUgZGUgcG90cyBoYSBkZSBzZXIgdW4gbm9tYnJlIGVudGVyOiBjb20gcXVlICQyeyx9OCQgcG90cyBubyBiYXN0ZW4gcGVyIGNvYnJpciB0b3RhIGxhIHN1cGVyZsOtY2llLCBjYWwgYXJyb2RvbmlyIGNhcCBBTVVOVCwgYSAkMyQuIiwgIiIsICJBbWIgJDIkIHBvdHMgZXMgcGludGVuICQ2MCQgbSReMiQsIHF1ZSBzw7NuIG5vbcOpcyBsZXMgcGFyZXRzLiBGYWx0YSBlbCBzb3N0cmUsICQyNCQgbSReMiQuIiwgIlNlbWJsYSBxdWUgaGFzIGNvbXB0YXQgYWxndW5hIHN1cGVyZsOtY2llIGRlIG3DqXMgKHBlciBleGVtcGxlLCBlbCB0ZXJyYSwgcXVlIGwnZW51bmNpYXQgZXhjbG91IGV4cGzDrWNpdGFtZW50KTogcmV2aXNhIHF1aW5lcyBjYXJlcyBzJ2hhbiBkZSBwaW50YXIuIl0sICJlcnIiOiBbIkFSUk9ET05JTUVOVF9DT05URVhUIiwgIiIsICJURVJNRV9PQkxJREFUX09QRVJBQ0lPIiwgIkZBQ1RPUl9PQkxJREFUIl0sICJyZXMiOiBbIiRBX3tcXHRleHR7cGFyZXRzfX09Mig0XFxjZG90MykrMig2XFxjZG90Myk9NjAkIG0kXjIkIiwgIiRBX3tcXHRleHR7c29zdHJlfX09NFxcY2RvdDY9MjQkIG0kXjIkIiwgIiRBX3tcXHRleHR7dG90YWx9fT02MCsyND04NCQgbSReMiQiLCAiJDg0OjMwPTJ7LH04IFxcUmlnaHRhcnJvdyQgY2FsZW4gJDMkIHBvdHMiXX0="
  },
  {
   "id": "196b",
   "ex": 196,
   "ap": "b",
   "bloc": "volums_aplicacions",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "Es vol pintar una habitació de $4$ m per $6$ m i $3$ m d'altura, incloent-hi el sostre (però no el terra). Un pot de pintura cobreix $30$ m$^2$.",
   "enunciat": "Es vol pintar una habitació de $4$ m per $6$ m i $3$ m d'altura, incloent-hi el sostre (però no el terra). Un pot de pintura cobreix $30$ m$^2$. Si finalment es fan servir $4$ pots per repartir-hi tota la superfície a parts iguals, quants metres quadrats cobrirà cada pot?",
   "opcions": [
    "$28$ m$^2$",
    "$6$ m$^2$",
    "$21$ m$^2$",
    "$30$ m$^2$"
   ],
   "pistes": [
    "La superfície total a pintar és $84$ m$^2$ (calculada a l'apartat anterior).",
    "Reparteix-la entre els $4$ pots: $84:4$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDIsICJkaWFnIjogWyJIYXMgcmVwYXJ0aXQgZW50cmUgJDMkIHBvdHMsIGkgYXJhIGVuIHPDs24gJDQkLiIsICJIYXMgcmVwYXJ0aXQgbm9tw6lzIGVsIHNvc3RyZSwgJDI0JCBtJF4yJC4gTGEgc3VwZXJmw61jaWUgdG90YWwgw6lzICQ4NCQgbSReMiQuIiwgIiIsICJBcXVlc3RhIMOpcyBsYSBjb2JlcnR1cmEgZXN0w6BuZGFyZCBkJ3VuIHBvdCAoJDMwJCBtJF4yJCksIG5vIGVsIHJlc3VsdGF0IGRlIHJlcGFydGlyIGVscyAkODQkIG0kXjIkIHRvdGFscyBlbnRyZSAkNCQgcG90cy4iXSwgImVyciI6IFsiREFERVNfTUFMX1RSSUFERVMiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyIsICIiLCAiUEFTX0lOVEVSTUVESV9QRVJfUkVTUE9TVEEiXSwgInJlcyI6IFsiJDg0OjQ9MjEkIiwgIiQyMSQgbSReMiQgcGVyIHBvdCJdfQ=="
  },
  {
   "id": "197",
   "ex": 197,
   "ap": "",
   "bloc": "volums_aplicacions",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "La piràmide de Kheops té una base quadrada d'aresta $215{,}25$ m i una apotema (de la piràmide) de $179{,}37$ m. Calcula la seva altura.",
   "opcions": [
    "$\\approx143{,}49$ m",
    "$71{,}75$ m",
    "$\\approx209{,}18$ m",
    "$\\approx107{,}63$ m"
   ],
   "pistes": [
    "L'apotema de la base és la meitat de l'aresta: $215{,}25:2=107{,}625$ m.",
    "L'altura, l'apotema de la base i l'apotema de la piràmide formen un triangle rectangle: $a_{\\text{piràmide}}^2=a_{\\text{base}}^2+h^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiSGFzIHJlc3RhdCBsZXMgbG9uZ2l0dWRzLCAkMTc5eyx9MzctMTA3eyx9NjMkLiBQcmltZXIgY2FsIGZlciBlbHMgcXVhZHJhdHMsIGkgYWwgZmluYWwgbCdhcnJlbC4iLCAiSGFzIHN1bWF0IGVscyBxdWFkcmF0cy4gTCdhcG90ZW1hIGRlIGxhIHBpcsOgbWlkZSDDqXMgbGEgaGlwb3RlbnVzYTogZWxzIHF1YWRyYXRzIGVzIHJlc3Rlbi4iLCAiQXF1ZXN0YSDDqXMgbGEgbWVpdGF0IGRlIGwnYXJlc3RhIGRlIGxhIGJhc2UuIEZhbHRhIGZlciBQaXTDoGdvcmVzIGFtYiBsJ2Fwb3RlbWEgZGUgbGEgcGlyw6BtaWRlLiJdLCAiZXJyIjogWyIiLCAiU1VNQV9DQVRFVFNfU0VOU0VfUVVBRFJBVCIsICJTSUdORV9QSVRBR09SRVMiLCAiUEFTX0lOVEVSTUVESV9QRVJfUkVTUE9TVEEiXSwgInJlcyI6IFsiJGg9XFxzcXJ0ezE3OXssfTM3XjItMTA3eyx9NjI1XjJ9JCIsICIkaFxcYXBwcm94MTQzeyx9NDkkIG0iXX0=",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 315 172\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Piràmide recta de base quadrangular regular, en perspectiva. Al costat, una cara lateral en veritable magnitud.</title><g transform=\"translate(64.0,126.0)\"><polygon points=\"0.0,-15.0 50.0,0.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><polygon points=\"0.0,-112.0 50.0,0.0 0.0,15.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,-112.0 0.0,15.0 -50.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"0.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"-112.0\" x2=\"-50.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"116.0,-76.7 70.0,0.0 162.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"116.0\" y1=\"-76.7\" x2=\"116.0\" y2=\"0.0\" stroke=\"var(--fig-marca, #B3453C)\" stroke-width=\"2\"/><path d=\"M 127.0 0.0 L 127.0 -11.0 L 116.0 -11.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\"/><line class=\"fig-cota\" x1=\"118.5\" y1=\"-76.7\" x2=\"181.5\" y2=\"-76.7\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"118.5\" y1=\"0.0\" x2=\"181.5\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"178.0\" y1=\"-76.7\" x2=\"178.0\" y2=\"0.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"174.0\" y1=\"-80.7\" x2=\"182.0\" y2=\"-72.7\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"174.0\" y1=\"-4.0\" x2=\"182.0\" y2=\"4.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"70.0\" y1=\"2.5\" x2=\"70.0\" y2=\"18.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"162.0\" y1=\"2.5\" x2=\"162.0\" y2=\"18.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"70.0\" y1=\"15.0\" x2=\"162.0\" y2=\"15.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"66.0\" y1=\"11.0\" x2=\"74.0\" y2=\"19.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"158.0\" y1=\"11.0\" x2=\"166.0\" y2=\"19.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"211\" y=\"-35.4\" text-anchor=\"middle\" class=\"fig-etq petita\">179,37 m</text><text x=\"116\" y=\"29.4\" text-anchor=\"middle\" class=\"fig-etq\">215,25 m</text><text x=\"116\" y=\"-83.7\" text-anchor=\"middle\" class=\"fig-etq fig-etq-nom petita\">una cara</text></g></svg>"
  },
  {
   "id": "198",
   "ex": 198,
   "ap": "",
   "bloc": "volums_aplicacions",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "Una torre té la forma d'un cub de $10$ m d'aresta (sense la cara de dalt, que fa de base de la teulada) coronat per una teulada piramidal de base quadrada igual a la del cub i $12$ m d'altura. Calcula l'àrea total de la superfície exterior de la torre (parets del cub, terra del cub i teulada, sense la cara compartida entre cub i teulada).",
   "opcions": [
    "$760$ m$^2$",
    "$500$ m$^2$",
    "$860$ m$^2$",
    "$660$ m$^2$"
   ],
   "pistes": [
    "Parets del cub (4 cares laterals): $4\\cdot10^2=400$ m$^2$; terra del cub: $10^2=100$ m$^2$.",
    "Apotema de la teulada (Pitàgores, amb altura $12$ m i apotema de la base $5$ m): $\\sqrt{12^2+5^2}=13$ m; àrea lateral de la teulada: $\\dfrac{40\\cdot13}{2}=260$ m$^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDAsICJkaWFnIjogWyIiLCAiRmFsdGEgbGEgdGV1bGFkYTogcXVhdHJlIHRyaWFuZ2xlcywgJDI2MCQgbSReMiQgZW4gdG90YWwuIiwgIlNlbWJsYSBxdWUgaGFzIGNvbXB0YXQgdGFtYsOpIGxhIGNhcmEgZGUgZGFsdCBkZWwgY3ViIChxdWUgcXVlZGEgdGFwYWRhIHBlciBsYSB0ZXVsYWRhIGkgbm8gZm9ybWEgcGFydCBkZSBsYSBzdXBlcmbDrWNpZSBleHRlcmlvcik6IGwnZW51bmNpYXQgZGl1IGV4cGzDrWNpdGFtZW50IHF1ZSBubyBzJ2hhIGRlIGNvbXB0YXIuIiwgIlQnaGFzIGRlaXhhdCBlbCB0ZXJyYSBkZWwgY3ViLCAkMTAwJCBtJF4yJC4iXSwgImVyciI6IFsiIiwgIlRFUk1FX09CTElEQVRfT1BFUkFDSU8iLCAiRkFDVE9SX09CTElEQVQiLCAiVEVSTUVfT0JMSURBVF9PUEVSQUNJTyJdLCAicmVzIjogWyIkQV97XFx0ZXh0e3BhcmV0c319PTRcXGNkb3QxMF4yPTQwMCQgbSReMiQiLCAiJEFfe1xcdGV4dHt0ZXJyYX19PTEwXjI9MTAwJCBtJF4yJCIsICIkYV97XFx0ZXh0e3RldWxhZGF9fT1cXHNxcnR7MTJeMis1XjJ9PTEzJCBtIiwgIiRBX3tcXHRleHR7dGV1bGFkYX19PVxcZGZyYWN7NDBcXGNkb3QxM317Mn09MjYwJCBtJF4yJCIsICIkQV97XFx0ZXh0e3RvdGFsfX09NDAwKzEwMCsyNjA9NzYwJCBtJF4yJCJdfQ=="
  },
  {
   "id": "199",
   "ex": 199,
   "ap": "",
   "bloc": "volums_aplicacions",
   "tipus": "A",
   "dif": 4,
   "encapcalament": "",
   "enunciat": "Un cub i una esfera tenen el mateix volum, $125$ cm$^3$. Es vol saber quin dels dos té l'àrea total més petita (és a dir, amb quina forma caldria menys material per construir un dipòsit d'aquest volum). Calcula l'àrea total del cub per començar a comparar-ho.",
   "opcions": [
    "$75$ cm$^2$",
    "$150$ cm$^2$",
    "$125$ cm$^2$",
    "$25$ cm$^2$"
   ],
   "pistes": [
    "Aresta del cub: $V=L^3=125 \\Rightarrow L=\\sqrt[3]{125}=5$ cm.",
    "Àrea total del cub: $A=6L^2$."
   ],
   "nota": "",
   "clau": "eyJvayI6IDEsICJkaWFnIjogWyJIYXMgY29tcHRhdCB0cmVzIGNhcmVzLCBpIGVsIGN1YiBlbiB0w6kgc2lzLiIsICIiLCAiQXF1ZXN0IMOpcyBlbCB2b2x1bSwgbm8gbCfDoHJlYSB0b3RhbDogcHJpbWVyIGNhbCBhw69sbGFyIGwnYXJlc3RhICRMPVxcc3FydFszXXsxMjV9PTUkIGNtIGkgZGVzcHLDqXMgY2FsY3VsYXIgJDZMXjIkLiIsICJBcXVlc3RhIMOpcyBsJ8OgcmVhIGQnVU5BIHNvbGEgY2FyYSAoJDVeMiQpLCBubyBkZSBsZXMgJDYkIGNhcmVzIGRlbCBjdWIuIl0sICJlcnIiOiBbIkZBQ1RPUl9PQkxJREFUIiwgIiIsICJBUlJFTF9PQkxJREFEQSIsICJGQUNUT1JfT0JMSURBVCJdLCAicmVzIjogWyIkTD1cXHNxcnRbM117MTI1fT01JCBjbSIsICIkQT02XFxjZG90NV4yJCIsICIkQT0xNTAkIGNtJF4yJCIsICIoUGVyIGNvbXBhcmFyOiBsJ2VzZmVyYSBkZWwgbWF0ZWl4IHZvbHVtIHTDqSByYWRpICRyPVxcc3FydFszXXtcXGZyYWN7M1xcY2RvdDEyNX17NFxccGl9fVxcYXBwcm94M3ssfTEwJCBjbSBpIMOgcmVhICQ0XFxwaSByXjJcXGFwcHJveDEyMHssfTg4JCBjbSReMiQsIG1lbm9yIHF1ZSBsYSBkZWwgY3ViOiBhIGlndWFsdGF0IGRlIHZvbHVtLCBsJ2VzZmVyYSBuZWNlc3NpdGEgbWVueXMgbWF0ZXJpYWwuKSJdfQ==",
   "figura": "<svg class=\"figura\" viewBox=\"0 0 158 191\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><title>Cub d'aresta ?, dibuixat en perspectiva.</title><g transform=\"translate(14.0,48.0)\"><polygon points=\"0.0,0.0 96.0,0.0 96.0,96.0 0.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"0.0,0.0 34.0,-34.0 130.0,-34.0 96.0,0.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><polygon points=\"96.0,0.0 130.0,-34.0 130.0,62.0 96.0,96.0\" fill=\"var(--fig-plena, #E9F0F6)\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"0.0\" y1=\"96.0\" x2=\"34.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"34.0\" y2=\"-34.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line x1=\"34.0\" y1=\"62.0\" x2=\"130.0\" y2=\"62.0\" stroke=\"currentColor\" stroke-width=\"1.1\" stroke-dasharray=\"4 3\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"98.5\" x2=\"0.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"96.0\" y1=\"98.5\" x2=\"96.0\" y2=\"115.5\" stroke=\"currentColor\" stroke-width=\"0.9\" stroke-opacity=\"0.65\"/><line class=\"fig-cota\" x1=\"0.0\" y1=\"112.0\" x2=\"96.0\" y2=\"112.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"-4.0\" y1=\"108.0\" x2=\"4.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><line class=\"fig-cota\" x1=\"92.0\" y1=\"108.0\" x2=\"100.0\" y2=\"116.0\" stroke=\"currentColor\" stroke-width=\"1.1\"/><text x=\"48\" y=\"126.4\" text-anchor=\"middle\" class=\"fig-etq\">?</text></g></svg>"
  }
 ]
};
