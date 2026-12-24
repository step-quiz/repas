# -*- coding: utf-8 -*-
"""c_potencies.py — Full 2: Potències.

Genera els 76 ítems dels exercicis 35-46 del full font (im2.tex), organitzats
en 4 blocs:
  basiques    (35-37)  potències de la mateixa base i potència d'un producte
  negatiu     (38-40)  exponent negatiu i equacions amb potències
  verifica    (41-43)  troba l'error, cert o fals, potència d'una potència
  combinades  (44-46)  potència d'una potència combinada i bases diferents

Com a c_enters.py: cap resposta s'escriu a mà — es calculen amb ev() (Fraction
exacte) o, quan la tasca demana "una sola potència" i no un valor, l'exponent
final es calcula amb aritmètica normal de Python i es formata amb pot().
"""
from lib import Q, D, DT, ev, tex, dificultats

# --------------------------------------------------------------------
# Dificultat de cada exercici (1 trivial, 2 directa, 3 encadenada,
# 4 completa). Vegeu l'escala completa i la frontera entre nivells
# a lib.py.
# Full 2 · potències
# Vegeu l'escala completa a lib.py. L'itinerari fa servir aquest camp
# per graduar el recorregut, de manera que canviar-hi un número canvia
# l'ordre en què l'alumne es troba els exercicis.
# --------------------------------------------------------------------
dificultats({
     35: 2,  # una sola propietat, base repetida; 43, potència d'una potència
     36: 3,  # encadena producte i quocient de potències
     37: 3,  # potència d'un producte i d'un quocient, amb fraccions i decimals
     38: 3,  # exponents negatius encadenats
     39: 3,  # a l'inrevés: quina potència falta perquè la igualtat sigui certa
     40: 4,  # a l'inrevés i amb incògnita a l'exponent: cal plantejar una equació
     41: 4,  # trobar l'error d'una cadena i corregir-lo
     42: 3,  # decidir si la igualtat és certa i dir per què
     43: 2,
     44: 3,
     45: 4,  # cal unificar bases diferents abans d'aplicar cap propietat
     46: 4,  # incògnita dins d'una cadena de dues propietats
})


B1 = "basiques"
B2 = "negatiu"
B3 = "verifica"
B4 = "combinades"


def pot(base, exp, bare=None):
    """LaTeX d'una potència única base^exp (exp és un enter, pot ser negatiu
    o 0). Si exp==1, es mostra només la base — o `bare`, si la versió sense
    parèntesi és diferent (com als exercicis amb base fraccionària)."""
    if exp == 1:
        return bare if bare is not None else base
    return r"%s^{%d}" % (base, exp)


# =====================================================================
# BLOC 1 — CÀLCUL DE POTÈNCIES (exercicis 35-37)
# =====================================================================

E35 = "Troba el valor d'aquestes potències."

Q("35a", 35, "a", B1, tipus="A",
  enunciat=r"$2^5\cdot 2^3$",
  correcta=ev("2**5*2**3"),
  distractors=[DT(ev("2**15"), "EXPONENTS_MULTIPLICATS"),
   D(tex(ev("8**2")), "BASE_EXPONENT_INTERCANVIATS",
     "Has canviat de lloc la base i l'exponent: no és el mateix $2^8$ que $8^2$."),
   DT(ev("2**(5-3)"), "EXPONENTS_RESTATS_PRODUCTE")],
  pistes=["És un producte de potències de la mateixa base: els exponents se sumen.",
   "$2^5\\cdot 2^3=2^{5+3}=2^8$. Ara calcula $2^8$."],
  resolucio=["$2^5\\cdot 2^3=2^{5+3}=2^8=256$"],
  ex_text=E35)

Q("35b", 35, "b", B1, tipus="A",
  enunciat=r"$2^5:2^3$",
  correcta=ev("2**5/2**3"),
  distractors=[DT(ev("2**8"), "EXPONENTS_SUMATS_QUOCIENT"),
   D(tex(ev("2**(3-5)")), "ORDRE_RESTA",
     "Has restat l'exponent del divisor menys el del dividend, i és a l'inrevés."),
   D(tex(ev("1**2")), "BASE_ALTERADA",
     "La base es queda igual, $2$; no es divideixen les bases entre elles.")],
  pistes=["És un quocient de potències de la mateixa base: els exponents es resten.",
   "$2^5:2^3=2^{5-3}=2^2$. Ara calcula $2^2$."],
  resolucio=["$2^5:2^3=2^{5-3}=2^2=4$"],
  ex_text=E35)

Q("35c", 35, "c", B1, tipus="A",
  enunciat=r"$3^7\cdot 3^2\cdot 3^4$",
  correcta=ev("3**7*3**2*3**4"),
  distractors=[D(ev("3**(7+(2*4))"), "EXPONENTS_MULTIPLICATS",
     "Has multiplicat $2\\cdot 4$. En multiplicar potències de la mateixa "
     "base, els exponents se SUMEN, no es multipliquen: $a^m\\cdot "
     "a^n=a^{m+n}$."),
   D(ev("3**(7+2)"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el factor $3^4$."),
   D(tex(ev("13**3")), "BASE_EXPONENT_INTERCANVIATS",
     "Un cop simplificat a $3^{13}$, has canviat de lloc la base i l'exponent: $3^{13}\\ne 13^3$.")],
  pistes=["Els tres factors tenen la mateixa base: suma els tres exponents.",
   "$3^7\\cdot 3^2\\cdot 3^4=3^{7+2+4}=3^{13}$. Ara calcula $3^{13}$."],
  resolucio=["$3^7\\cdot 3^2\\cdot 3^4=3^{7+2+4}=3^{13}=1\\,594\\,323$"],
  ex_text=E35)

Q("35d", 35, "d", B1, tipus="A",
  enunciat=r"$(-4)^9\cdot(-4)^5\cdot(-4)$",
  correcta=ev("(-4)**9*(-4)**5*(-4)"),
  distractors=[D(tex(ev("(-4)**(9+5)")), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el tercer factor, $(-4)^1$: sense ell l'exponent final no és correcte."),
   DT(ev("4**15"), "PARITAT_EXPONENT"),
   D(tex(ev("15**-4")), "BASE_EXPONENT_INTERCANVIATS",
     "Un cop simplificat a $(-4)^{15}$, has canviat de lloc la base i l'exponent.")],
  pistes=["El tercer factor és $(-4)^1$, no te l'oblidis en sumar els exponents.",
   "$(-4)^9\\cdot(-4)^5\\cdot(-4)^1=(-4)^{15}$. Com que l'exponent és senar, el resultat és negatiu."],
  resolucio=["$(-4)^9\\cdot(-4)^5\\cdot(-4)=(-4)^{9+5+1}=(-4)^{15}=-1\\,073\\,741\\,824$"],
  ex_text=E35)

Q("35e", 35, "e", B1, tipus="A",
  enunciat=r"$(-4)^9:(-4)^5:(-4)$",
  correcta=ev("(-4)**9/(-4)**5/(-4)"),
  distractors=[D(ev("(-4)**5"), "ORDRE_DIVISIONS",
     "Has calculat $(-4)^5:(-4)$ primer, com si el segon i el tercer terme "
     "anessin junts. Les divisions es fan d'esquerra a dreta."),
   DT(ev("(-4)**15"), "EXPONENTS_SUMATS_QUOCIENT"),
   DT(ev("4**3"), "PARITAT_EXPONENT")],
  pistes=["Divisió de potències de la mateixa base seguida: resta els exponents "
   "d'esquerra a dreta, $9-5-1$.",
   "$(-4)^9:(-4)^5:(-4)=(-4)^{9-5-1}=(-4)^3$. Com que l'exponent és senar, el resultat és negatiu."],
  resolucio=["$(-4)^9:(-4)^5:(-4)=(-4)^{9-5-1}=(-4)^3=-64$"],
  ex_text=E35)

Q("35f", 35, "f", B1, tipus="A",
  enunciat=r"$(7\cdot 4)^0$",
  correcta=ev("(7*4)**0"),
  distractors=[DT(0, "EXPONENT_ZERO"),
   D(tex(ev("7*4")), "EXPONENT_IGNORAT",
     "Has ignorat l'exponent $0$ i has calculat només $7\\cdot 4$. Qualsevol base "
     "diferent de zero elevada a $0$ val $1$, sigui quina sigui la base."),
   DT(7, "POTENCIA_PRODUCTE_UN_FACTOR")],
  pistes=["No cal multiplicar $7\\cdot 4$ per a res: mira bé l'exponent.",
   "Qualsevol nombre (diferent de zero) elevat a $0$ val $1$."],
  resolucio=["$(7\\cdot 4)^0=1$, perquè qualsevol nombre diferent de zero elevat a $0$ val $1$"],
  ex_text=E35)


E36 = "Expressa el resultat amb una sola potència."

Q("36a", 36, "a", B1, tipus="A",
  enunciat=r"$(3^3\cdot 3^4\cdot 3^9):3^6$",
  correcta=pot("3", 3 + 4 + 9 - 6),
  distractors=[DT(pot("3", 3 + 4 + 9 + 6), "EXPONENTS_SUMATS_QUOCIENT"),
   D(pot("3", 3 + 4 - 6), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el factor $3^9$."),
   D(pot("3", (3 * 4 * 9) - 6), "EXPONENTS_MULTIPLICATS",
     "Has multiplicat els exponents del parèntesi, $3\\cdot 4\\cdot 9$. En "
     "multiplicar potències de la mateixa base, els exponents se SUMEN, no es "
     "multipliquen: $a^m\\cdot a^n=a^{m+n}$.")],
  pistes=["Multiplicar i dividir potències de la mateixa base: suma els exponents "
   "del numerador i resta el del divisor.",
   "$3^3\\cdot 3^4\\cdot 3^9=3^{3+4+9}=3^{16}$, i després $3^{16}:3^6=3^{16-6}$."],
  resolucio=[r"$(3^3\cdot 3^4\cdot 3^9):3^6=3^{3+4+9-6}=3^{10}$"],
  ex_text=E36)

Q("36b", 36, "b", B1, tipus="A",
  enunciat=r"$(-2)^4\cdot(-2)^6\cdot(-2)^5$",
  correcta=pot("(-2)", 4 + 6 + 5),
  distractors=[D(r"2^{15}", "BASE_SIGNE_PERDUT",
     "El resultat ha de conservar la base tal com era, $(-2)$, no $2$."),
   DT(pot("(-2)", 4 * 6 * 5), "EXPONENTS_MULTIPLICATS"),
   D(pot("(-2)", 4 + 6), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el factor $(-2)^5$.")],
  pistes=["Els tres factors tenen la mateixa base, $(-2)$: suma els tres exponents.",
   "$(-2)^4\\cdot(-2)^6\\cdot(-2)^5=(-2)^{4+6+5}$."],
  resolucio=[r"$(-2)^4\cdot(-2)^6\cdot(-2)^5=(-2)^{4+6+5}=(-2)^{15}$"],
  ex_text=E36)

Q("36c", 36, "c", B1, tipus="A",
  enunciat=r"$(-7)^8:(-7)^4\cdot(-7)^2$",
  correcta=pot("(-7)", 8 - 4 + 2),
  distractors=[D(pot("(-7)", 8 - (4 + 2)), "ORDRE_MULTIPLICACIO_DIVISIO",
     "Has fet primer la multiplicació. La divisió i la multiplicació tenen la "
     "mateixa prioritat: es fan d'esquerra a dreta."),
   DT(pot("(-7)", 8 + 4 + 2), "EXPONENTS_SUMATS_QUOCIENT"),
   D(pot("(-7)", 8 - 4), "FACTOR_OBLIDAT",
     "Has comptat el factor $(-7)^2$ com si no hi fos.")],
  pistes=["La divisió i la multiplicació tenen la mateixa prioritat: d'esquerra a dreta.",
   "$(-7)^8:(-7)^4\\cdot(-7)^2=(-7)^{8-4}\\cdot(-7)^2=(-7)^4\\cdot(-7)^2$."],
  resolucio=[r"$(-7)^8:(-7)^4\cdot(-7)^2=(-7)^{8-4+2}=(-7)^{6}$"],
  ex_text=E36)

Q("36d", 36, "d", B1, tipus="A",
  enunciat=r"$\left(\dfrac{5}{2}\right)^4\cdot\left(\dfrac{5}{2}\right)^3:\left(\dfrac{5}{2}\right)^6$",
  correcta=pot(r"(\dfrac{5}{2})", 4 + 3 - 6, bare=r"\dfrac{5}{2}"),
  distractors=[DT(pot(r"(\dfrac{5}{2})", 4 + 3 + 6), "EXPONENTS_SUMATS_QUOCIENT"),
   D(pot(r"(\dfrac{5}{2})", 4 * 3 - 6), "EXPONENTS_MULTIPLICATS",
     "Has multiplicat els dos primers exponents, $4\\cdot 3$. En multiplicar "
     "potències de la mateixa base, els exponents se SUMEN, no es "
     "multipliquen: $a^m\\cdot a^n=a^{m+n}$."),
   D(pot(r"(\dfrac{5}{2})", 4 - 6), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el factor $\\left(\\dfrac{5}{2}\\right)^3$.")],
  pistes=["Suma els exponents dels factors que multipliquen i resta el del que divideix.",
   "$4+3-6=1$: la potència amb exponent $1$ és la base tal qual."],
  resolucio=[r"$\left(\dfrac{5}{2}\right)^4\cdot\left(\dfrac{5}{2}\right)^3:\left(\dfrac{5}{2}\right)^6"
   r"=\left(\dfrac{5}{2}\right)^{4+3-6}=\left(\dfrac{5}{2}\right)^1=\dfrac{5}{2}$"],
  ex_text=E36)

BASE_E = r"(-\dfrac{1}{9})"
Q("36e", 36, "e", B1, tipus="A",
  enunciat=r"$\left[\left(-\dfrac{1}{9}\right)^2\cdot\left(-\dfrac{1}{9}\right)^3\right]"
  r":\left[\left(-\dfrac{1}{9}\right)^4:\left(-\dfrac{1}{9}\right)\right]$",
  correcta=pot(BASE_E, 2),
  distractors=[D(pot(BASE_E, 2 + 3 - 4 - 1), "ORDRE_DIVISIONS",
     "Has fet $5-4-1$. Primer es resol el claudàtor del denominador: "
     "$5-(4-1)$."),
   D(pot(BASE_E, (2 * 3) - (4 - 1)), "EXPONENTS_MULTIPLICATS",
     "Has multiplicat els exponents del primer claudàtor, $2\\cdot 3$. En "
     "multiplicar potències de la mateixa base, els exponents se SUMEN, no es "
     "multipliquen: $a^m\\cdot a^n=a^{m+n}$."),
   D(pot(BASE_E, (2 + 3) - 4), "FACTOR_OBLIDAT",
     "Al claudàtor del denominador t'has deixat pel camí "
     "$:\\left(-\\dfrac19\\right)^1$.")],
  pistes=["Resol primer cada claudàtor per separat i després combina els resultats.",
   "Numerador: $2+3=5$. Denominador: $4-1=3$. Resultat: $5-3=2$."],
  resolucio=[r"Numerador: $\left(-\dfrac19\right)^2\cdot\left(-\dfrac19\right)^3=\left(-\dfrac19\right)^5$. "
   r"Denominador: $\left(-\dfrac19\right)^4:\left(-\dfrac19\right)=\left(-\dfrac19\right)^3$. "
   r"Resultat: $\left(-\dfrac19\right)^5:\left(-\dfrac19\right)^3=\left(-\dfrac19\right)^2$"],
  ex_text=E36)

Q("36f", 36, "f", B1, tipus="A",
  enunciat=r"$(-5)^8:\left[(-5)^3:(-5)^2\right]$",
  correcta=pot("(-5)", 8 - (3 - 2)),
  distractors=[DT(pot("(-5)", 8 - 3 - 2), "ORDRE_DIVISIONS"),
   DT(pot("(-5)", 8 + (3 - 2)), "EXPONENTS_SUMATS_QUOCIENT"),
   D(r"5^{7}", "BASE_SIGNE_PERDUT",
     "El resultat ha de conservar la base tal com era, $(-5)$, no $5$.")],
  pistes=["Resol primer el claudàtor: $(-5)^3:(-5)^2$.",
   "El claudàtor val $(-5)^1$. Després, $8-1=7$."],
  resolucio=[r"$(-5)^3:(-5)^2=(-5)^1$, i $(-5)^8:(-5)^1=(-5)^{8-1}=(-5)^{7}$"],
  ex_text=E36)

Q("36g", 36, "g", B1, tipus="A",
  enunciat=r"$\left[6^9\cdot 6^5\right]:\left[6^4\cdot 6^7\right]$",
  correcta=pot("6", (9 + 5) - (4 + 7)),
  distractors=[DT(pot("6", (9 + 5) - 4 + 7), "ORDRE_DIVISIONS",
      extra="No has resolt el claudàtor del denominador abans de dividir."),
   D(pot("6", (9 + 5) - (4 * 7)), "EXPONENTS_MULTIPLICATS",
     "Has multiplicat els exponents del segon claudàtor, $4\\cdot 7$. En "
     "multiplicar potències de la mateixa base, els exponents se SUMEN, no es "
     "multipliquen: $a^m\\cdot a^n=a^{m+n}$."),
   D(pot("6", (9 + 5) - 4), "FACTOR_OBLIDAT",
     "Al claudàtor del denominador t'has deixat pel camí el factor $6^7$.")],
  pistes=["Resol primer cada claudàtor per separat i després resta els exponents.",
   "Numerador: $9+5=14$. Denominador: $4+7=11$. Resultat: $14-11=3$."],
  resolucio=[r"$6^9\cdot 6^5=6^{14}$ i $6^4\cdot 6^7=6^{11}$; $6^{14}:6^{11}=6^{14-11}=6^{3}$"],
  ex_text=E36)


E37 = "Aplica les propietats de les potències per resoldre les expressions."

Q("37a", 37, "a", B1, tipus="A",
  enunciat=r"$(7\cdot 3)^4$",
  correcta=ev("(7*3)**4"),
  distractors=[DT(ev("7*3**4"), "POTENCIA_PRODUCTE_UN_FACTOR"),
   DT(ev("(7+3)**4"), "POTENCIA_DE_SUMA"),
   D(tex(ev("7*3")), "EXPONENT_OBLIDAT",
     "T'has deixat l'exponent pel camí: cal elevar el producte a la quarta potència, "
     "no deixar-lo tal qual.")],
  pistes=["L'exponent afecta tots dos factors del producte: $(a\\cdot b)^n=a^n\\cdot b^n$.",
   "$(7\\cdot 3)^4=7^4\\cdot 3^4$, o directament $21^4$."],
  resolucio=["$(7\\cdot 3)^4=21^4=194\\,481$"],
  ex_text=E37)

Q("37b", 37, "b", B1, tipus="A",
  enunciat=r"$\left[(-5)\cdot 3\right]^5$",
  correcta=ev("((-5)*3)**5"),
  distractors=[DT(ev("(-5)*3**5"), "POTENCIA_PRODUCTE_UN_FACTOR"),
   D(tex(ev("759375")), "PARITAT_EXPONENT",
     "L'exponent $5$ és senar: el resultat s'ha de quedar negatiu."),
   DT(ev("((-5)+3)**5"), "POTENCIA_DE_SUMA")],
  pistes=["L'exponent afecta els dos factors del producte, i l'exponent $5$ és senar: "
   "el resultat és negatiu.",
   "$[(-5)\\cdot 3]^5=(-15)^5$."],
  resolucio=["$[(-5)\\cdot 3]^5=(-15)^5=-759\\,375$"],
  ex_text=E37)

Q("37c", 37, "c", B1, tipus="A",
  enunciat=r"$\left[\dfrac{4}{3}\cdot\left(-\dfrac{8}{6}\right)\right]^3$",
  correcta=ev("(4/3*(-8/6))**3"),
  distractors=[DT(ev("4/3*(-8/6)**3"), "POTENCIA_PRODUCTE_UN_FACTOR"),
   DT(ev("(4/3*(8/6))**3"), "SIGNE_PRODUCTE"),
   DT(ev("(4/3+(-8/6))**3"), "POTENCIA_DE_SUMA")],
  pistes=["Multiplica primer el que hi ha dins del claudàtor: $\\dfrac43\\cdot\\left(-\\dfrac86\\right)$.",
   "$\\dfrac43\\cdot\\left(-\\dfrac86\\right)=-\\dfrac{16}{9}$. Ara eleva-ho al cub."],
  resolucio=[r"$\dfrac43\cdot\left(-\dfrac86\right)=-\dfrac{16}{9}$, i "
   r"$\left(-\dfrac{16}{9}\right)^3=-\dfrac{4096}{729}$"],
  ex_text=E37)

Q("37d", 37, "d", B1, tipus="A",
  enunciat=r"$\left[(-8):5\right]^3$",
  correcta=ev("((-8)/5)**3"),
  distractors=[DT(ev("(-8)/5**3"), "POTENCIA_QUOCIENT_UN_FACTOR"),
   DT(ev("(8/5)**3"), "SIGNE_QUOCIENT"),
   D(ev("(5/(-8))**3"), "INVERTIDA",
     "Has invertit la fracció: $(-8):5=-\\dfrac{8}{5}$, amb el $8$ a dalt.")],
  pistes=["L'exponent afecta els dos termes del quocient, i l'exponent $3$ és senar: "
   "el resultat es queda negatiu.",
   "$[(-8):5]^3=\\left(-\\dfrac85\\right)^3$."],
  resolucio=[r"$[(-8):5]^3=\left(-\dfrac85\right)^3=-\dfrac{512}{125}$"],
  ex_text=E37)

Q("37e", 37, "e", B1, tipus="A",
  enunciat=r"$\left[(0{,}16):(-3)\right]^2$",
  correcta=ev("(4/25/(-3))**2"),
  distractors=[DT(ev("(4/25/(-3)**2)"), "POTENCIA_QUOCIENT_UN_FACTOR"),
   D(tex(ev("(16/10/(-3))**2")), "COMA_DECIMAL_DESPLAÇADA",
     "Un decimal amb dues xifres darrere la coma és sobre $100$, no sobre $10$: "
     "$0{,}16=\\dfrac{16}{100}$, no $\\dfrac{16}{10}$."),
   D(ev("((-3)/(4/25))**2"), "INVERTIDA",
     "Has invertit la fracció: es divideix entre $-3$, i el $3$ va a baix.")],
  pistes=["$0{,}16$ és la fracció $\\dfrac{16}{100}=\\dfrac{4}{25}$.",
   "$\\dfrac{4}{25}:(-3)=-\\dfrac{4}{75}$. Ara eleva-ho al quadrat (el resultat surt positiu)."],
  resolucio=[r"$0{,}16=\dfrac{4}{25}$; $\dfrac{4}{25}:(-3)=-\dfrac{4}{75}$; "
   r"$\left(-\dfrac{4}{75}\right)^2=\dfrac{16}{5625}$"],
  ex_text=E37)

Q("37f", 37, "f", B1, tipus="A",
  enunciat=r"$\left[\dfrac{4}{6}\cdot\left(-\dfrac{7}{3}\right)\right]^5$",
  correcta=ev("(4/6*(-7/3))**5"),
  distractors=[DT(ev("4/6*(-7/3)**5"), "POTENCIA_PRODUCTE_UN_FACTOR"),
   DT(ev("(4/6*(7/3))**5"), "SIGNE_PRODUCTE"),
   DT(ev("(4/6+(-7/3))**5"), "POTENCIA_DE_SUMA")],
  pistes=["Multiplica primer el que hi ha dins del claudàtor: $\\dfrac46\\cdot\\left(-\\dfrac73\\right)$.",
   "$\\dfrac46\\cdot\\left(-\\dfrac73\\right)=-\\dfrac{14}{9}$. Ara eleva-ho a la cinquena potència."],
  resolucio=[r"$\dfrac46\cdot\left(-\dfrac73\right)=-\dfrac{14}{9}$, i "
   r"$\left(-\dfrac{14}{9}\right)^5=-\dfrac{537824}{59049}$"],
  ex_text=E37)

Q("37g", 37, "g", B1, tipus="A",
  enunciat=r"$(-6)^2\cdot(-6)^4\cdot(-6)^{12}$",
  correcta=ev("(-6)**2*(-6)**4*(-6)**12"),
  distractors=[D(ev("(-6)**6"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el factor $(-6)^{12}$."),
   D(ev("(-6)**20"), "EXPONENTS_MULTIPLICATS",
     "Has multiplicat $2\\cdot 4$. En multiplicar potències de la mateixa "
     "base, els exponents se SUMEN, no es multipliquen: $a^m\\cdot "
     "a^n=a^{m+n}$."),
   DT(ev("(-6)**-6"), "EXPONENTS_RESTATS_PRODUCTE")],
  pistes=["Els tres factors tenen la mateixa base: suma els tres exponents ($2+4+12$).",
   "$(-6)^2\\cdot(-6)^4\\cdot(-6)^{12}=(-6)^{18}$. L'exponent és parell: el resultat és positiu."],
  resolucio=["$(-6)^2\\cdot(-6)^4\\cdot(-6)^{12}=(-6)^{2+4+12}=(-6)^{18}=101\\,559\\,956\\,668\\,416$"],
  ex_text=E37)

Q("37h", 37, "h", B1, tipus="A",
  enunciat=r"$(0{,}3)^2\cdot(0{,}3)^4$",
  correcta=ev("(3/10)**2*(3/10)**4"),
  distractors=[DT(ev("(3/10)**8"), "EXPONENTS_MULTIPLICATS"),
   D(tex(ev("(3/100)**6")), "COMA_DECIMAL_DESPLAÇADA",
     "Un decimal amb una xifra darrere la coma és sobre $10$, no sobre $100$: "
     "$0{,}3=\\dfrac{3}{10}$, no $\\dfrac{3}{100}$."),
   D(ev("(3/10)**4"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el factor $(0{,}3)^2$.")],
  pistes=["$0{,}3$ és la fracció $\\dfrac{3}{10}$.",
   "$(0{,}3)^2\\cdot(0{,}3)^4=(0{,}3)^{2+4}=(0{,}3)^6$."],
  resolucio=[r"$0{,}3=\dfrac{3}{10}$; $\left(\dfrac{3}{10}\right)^2\cdot\left(\dfrac{3}{10}\right)^4"
   r"=\left(\dfrac{3}{10}\right)^{6}=\dfrac{729}{1\,000\,000}$"],
  ex_text=E37)

Q("37i", 37, "i", B1, tipus="A",
  enunciat=r"$(-0{,}5)^6\cdot(-0{,}5)^{13}\cdot(-0{,}5)^{11}$",
  correcta=ev("(-1/2)**6*(-1/2)**13*(-1/2)**11"),
  distractors=[D(ev("(-1/2)**19"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el factor $(-0{,}5)^{11}$."),
   DT(ev("(-1/2)**4"), "EXPONENTS_RESTATS_PRODUCTE"),
   D(tex(ev("-1/1073741824")), "PARITAT_EXPONENT",
     "L'exponent final, $30$, és parell: el resultat és positiu, encara que la "
     "base sigui negativa.")],
  pistes=["$-0{,}5$ és la fracció $-\\dfrac12$. Suma els tres exponents: $6+13+11$.",
   "L'exponent final és $30$, que és parell: el resultat és positiu."],
  resolucio=[r"$-0{,}5=-\dfrac12$; $6+13+11=30$; $\left(-\dfrac12\right)^{30}=\dfrac{1}{1\,073\,741\,824}$"],
  ex_text=E37)

Q("37j", 37, "j", B1, tipus="A",
  enunciat=r"$\left(-\dfrac{3}{6}\right)^3\cdot\left(-\dfrac{3}{6}\right)^2$",
  correcta=ev("(-3/6)**3*(-3/6)**2"),
  distractors=[DT(ev("(-1/2)**6"), "EXPONENTS_MULTIPLICATS"),
   D(ev("(-1/2)**3"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el factor $\\left(-\\dfrac36\\right)^2$."),
   D(ev("1/32"), "PARITAT_EXPONENT",
     "L'exponent final, $5$, és senar: el resultat s'ha de quedar negatiu.")],
  pistes=["Simplifica primer la base: $-\\dfrac36=-\\dfrac12$.",
   "Suma els exponents: $3+2=5$, que és senar, de manera que el resultat és negatiu."],
  resolucio=[r"$-\dfrac36=-\dfrac12$; $\left(-\dfrac12\right)^3\cdot\left(-\dfrac12\right)^2"
   r"=\left(-\dfrac12\right)^{5}=-\dfrac{1}{32}$"],
  ex_text=E37)


# =====================================================================
# BLOC 2 — EXPONENT NEGATIU I EQUACIONS (exercicis 38-40)
# =====================================================================

E38 = "Resol les operacions."

Q("38a", 38, "a", B2, tipus="A",
  enunciat=r"$2^4\cdot 2^{-2}\cdot 2^3$",
  correcta=ev("2**4*2**-2*2**3"),
  distractors=[DT(ev("2**4*-(2**2)*2**3"), "EXPONENT_NEGATIU_SIGNE",
      extra="Has tractat $2^{-2}$ com $-2^2=-4$."),
   D(tex(ev("2**9")), "EXPONENT_NEGATIU_SIGNE",
     "Has ignorat el signe menys de l'exponent $-2$ en sumar: $4+2+3=9$ en comptes "
     "de $4-2+3=5$."),
   D("$\\dfrac{1}{32}$", "EXPONENTS_MULTIPLICATS",
     "Has multiplicat els dos primers exponents, $4\\cdot(-2)$. En multiplicar "
     "potències de la mateixa base, els exponents se SUMEN, no es "
     "multipliquen: $a^m\\cdot a^n=a^{m+n}$.")],
  pistes=["Suma els exponents tenint en compte el signe: $4+(-2)+3$.",
   "$2^4\\cdot 2^{-2}\\cdot 2^3=2^{4-2+3}=2^5$."],
  resolucio=["$2^4\\cdot 2^{-2}\\cdot 2^3=2^{4-2+3}=2^5=32$"],
  ex_text=E38)

Q("38b", 38, "b", B2, tipus="A",
  enunciat=r"$(2^{-2})^3\cdot 2^{-4}$",
  correcta=ev("(2**-2)**3*2**-4"),
  distractors=[DT(ev("2**(-2+3-4)"), "POTENCIA_POTENCIA_SUMADA"),
   D(tex(ev("(2**-2)**3*2**4")), "EXPONENT_NEGATIU_SIGNE",
     "Has ignorat el signe menys de l'exponent $-4$ del segon factor."),
   D(ev("(2**-2)**3"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el factor $2^{-4}$.")],
  pistes=["Potència d'una potència: multiplica els exponents, $-2\\cdot 3$.",
   "$(2^{-2})^3=2^{-6}$. Després, $2^{-6}\\cdot 2^{-4}=2^{-6-4}=2^{-10}$."],
  resolucio=["$(2^{-2})^3\\cdot 2^{-4}=2^{-6}\\cdot 2^{-4}=2^{-10}=\\dfrac{1}{1024}$"],
  ex_text=E38)

Q("38c", 38, "c", B2, tipus="A",
  enunciat=r"$(-3)^{-5}:(-3)^2\cdot(-3)^4$",
  correcta=ev("(-3)**-5/(-3)**2*(-3)**4"),
  distractors=[DT(ev("(-3)**(5-2+4)"), "EXPONENT_NEGATIU_SIGNE",
      extra="Has ignorat el signe menys de l'exponent $-5$."),
   DT(ev("(-3)**(-5+2+4)"), "EXPONENTS_SUMATS_QUOCIENT"),
   D(ev("(-3)**(-5-2-4)"), "REGLA_NOMES_QUOCIENT",
     "Has restat també l'últim exponent, però aquell factor multiplica, no "
     "divideix.")],
  pistes=["Combina els exponents amb el seu signe: $-5-2+4$.",
   "$(-3)^{-5}:(-3)^2\\cdot(-3)^4=(-3)^{-5-2+4}=(-3)^{-3}$."],
  resolucio=["$(-3)^{-5}:(-3)^2\\cdot(-3)^4=(-3)^{-5-2+4}=(-3)^{-3}=-\\dfrac{1}{27}$"],
  ex_text=E38)

Q("38d", 38, "d", B2, tipus="A",
  enunciat=r"$\left[(-3)^{-2}\right]^{-4}:(-3)^5$",
  correcta=ev("((-3)**-2)**-4/(-3)**5"),
  distractors=[D(ev("(-3)**(-2-4-5)"), "POTENCIA_POTENCIA_SUMADA",
     "Has sumat $-2$ i $-4$. En una potència d'una potència, els exponents es "
     "MULTIPLIQUEN, no se sumen: $(a^m)^n=a^{m\\cdot n}$."),
   D(tex(ev("(-3)**(-2*4)/(-3)**5")), "EXPONENT_NEGATIU_SIGNE",
     "Has ignorat el signe menys de l'exponent exterior, $-4$: $(-2)\\cdot(-4)=8$, no $-2\\cdot4=-8$."),
   DT(ev("(-3)**(-2*-4+5)"), "EXPONENTS_SUMATS_QUOCIENT")],
  pistes=["Potència d'una potència primer: $(-2)\\cdot(-4)$.",
   "$[(-3)^{-2}]^{-4}=(-3)^{8}$. Després, $(-3)^{8}:(-3)^5=(-3)^{8-5}$."],
  resolucio=["$[(-3)^{-2}]^{-4}=(-3)^{8}$, i $(-3)^{8}:(-3)^5=(-3)^{3}=-27$"],
  ex_text=E38)

Q("38e", 38, "e", B2, tipus="A",
  enunciat=r"$\left(\dfrac{1}{3}\right)^{-2}\cdot\left(\dfrac{1}{3}\right)^5:\left(\dfrac{1}{3}\right)^{-6}$",
  correcta=ev("(1/3)**-2*(1/3)**5/(1/3)**-6"),
  distractors=[D(tex(ev("(1/3)**(2+5+6)")), "EXPONENT_NEGATIU_SIGNE",
     "Has ignorat el signe menys del primer exponent, $-2$."),
   D(ev("(1/3)**(2+5-6)"), "EXPONENT_NEGATIU_SIGNE",
     "Has ignorat els signes menys de tots dos exponents: $2+5-6$ en comptes "
     "de $-2+5-(-6)$."),
   D(ev("(1/3)**(-2+5-6)"), "REGLA_NOMES_QUOCIENT",
     "Dividir per una potència d'exponent negatiu equival a sumar el seu "
     "exponent canviat de signe, no a restar-lo tal qual.")],
  pistes=["Dividir per una potència d'exponent negatiu equival a sumar-ne l'exponent canviat "
   "de signe: $-(-6)=+6$.",
   "$-2+5-(-6)=-2+5+6=9$."],
  resolucio=[r"$\left(\dfrac13\right)^{-2}\cdot\left(\dfrac13\right)^5:\left(\dfrac13\right)^{-6}"
   r"=\left(\dfrac13\right)^{-2+5+6}=\left(\dfrac13\right)^{9}=\dfrac{1}{19\,683}$"],
  ex_text=E38)

Q("38f", 38, "f", B2, tipus="A",
  enunciat=r"$\left(-\dfrac{1}{4}\right)^{-6}:\left[\left(-\dfrac{1}{4}\right)^2\right]^{-3}$",
  correcta=ev("(-1/4)**-6/((-1/4)**2)**-3"),
  distractors=[DT(ev("(-1/4)**(-6-(2+-3))"), "POTENCIA_POTENCIA_SUMADA",
      extra="Al claudàtor: has sumat $2$ i $-3$ en lloc de multiplicar-los."),
   DT(ev("(-1/4)**(-6+(2*-3))"), "EXPONENTS_SUMATS_QUOCIENT"),
   D(ev("(-1/4)**(2*-3)"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el primer factor, "
     "$\\left(-\\dfrac14\\right)^{-6}$.")],
  pistes=["Potència d'una potència al claudàtor: $2\\cdot(-3)=-6$.",
   "$\\left[\\left(-\\dfrac14\\right)^2\\right]^{-3}=\\left(-\\dfrac14\\right)^{-6}$. Ara "
   "divideix-ho per si mateix."],
  resolucio=[r"$\left[\left(-\dfrac14\right)^2\right]^{-3}=\left(-\dfrac14\right)^{-6}$, i "
   r"$\left(-\dfrac14\right)^{-6}:\left(-\dfrac14\right)^{-6}=\left(-\dfrac14\right)^{0}=1$"],
  ex_text=E38)

Q("38g", 38, "g", B2, tipus="A",
  enunciat=r"$3^{-6}:3^{-7}\cdot 3^2$",
  correcta=ev("3**-6/3**-7*3**2"),
  distractors=[D(ev("3**(-6-7+2)"), "REGLA_NOMES_QUOCIENT",
     "Dividir per una potència d'exponent negatiu equival a sumar-ne "
     "l'exponent canviat de signe, no a restar-lo tal qual."),
   D(tex(ev("3**(6-7+2)")), "EXPONENT_NEGATIU_SIGNE",
     "Has ignorat els signes menys de tots dos exponents: $6-7+2$ en comptes "
     "de $-6-(-7)+2$."),
   D(tex(ev("3**(-6+7-2)")), "ORDRE_MULTIPLICACIO_DIVISIO",
     "Has fet primer la multiplicació, $3^{-7}\\cdot 3^2$. La divisió i la "
     "multiplicació es fan d'esquerra a dreta.")],
  pistes=["Dividir per $3^{-7}$ equival a sumar-ne l'exponent canviat de signe: $-(-7)=+7$.",
   "$-6-(-7)+2=-6+7+2=3$."],
  resolucio=["$3^{-6}:3^{-7}\\cdot 3^2=3^{-6+7+2}=3^{3}=27$"],
  ex_text=E38)

Q("38h", 38, "h", B2, tipus="A",
  enunciat=r"$(-5)^6:(-5)^{-2}:(-5)^{-1}$",
  correcta=ev("(-5)**6/(-5)**-2/(-5)**-1"),
  distractors=[D(tex(ev("(-5)**(6-(-2))")), "FACTOR_OBLIDAT",
     "T'has deixat pel camí la darrera divisió, per $(-5)^{-1}$."),
   D(ev("(-5)**(6-2-1)"), "REGLA_NOMES_QUOCIENT",
     "Dividir per una potència d'exponent negatiu equival a sumar-ne "
     "l'exponent canviat de signe, no a restar-lo tal qual."),
   D(tex(ev("(-5)**(6-2+1)")), "ORDRE_RESTA",
     "Has canviat de signe només l'últim exponent, i cal fer-ho amb tots dos.")],
  pistes=["Dividir per una potència d'exponent negatiu equival a sumar-ne l'exponent canviat "
   "de signe.",
   "$6-(-2)-(-1)=6+2+1=9$."],
  resolucio=["$(-5)^6:(-5)^{-2}:(-5)^{-1}=(-5)^{6+2+1}=(-5)^{9}=-1\\,953\\,125$"],
  ex_text=E38)

Q("38i", 38, "i", B2, tipus="A",
  enunciat=r"$\left[(-6)^3\right]^{-5}\cdot\left[(-6)^{-5}\right]^4$",
  correcta=ev("((-6)**3)**-5*((-6)**-5)**4"),
  distractors=[D(ev("(-6)**((3+-5)+(-5+4))"), "POTENCIA_POTENCIA_SUMADA",
     "Has sumat els exponents a tots dos claudàtors. En una potència d'una "
     "potència, els exponents es MULTIPLIQUEN, no se sumen: "
     "$(a^m)^n=a^{m\\cdot n}$."),
   D(ev("((-6)**3)**-5"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el segon factor, $\\left[(-6)^{-5}\\right]^4$."),
   DT(ev("(-6)**((3*-5)-(-5*4))"), "EXPONENTS_RESTATS_PRODUCTE")],
  pistes=["Potència d'una potència a cada claudàtor: multiplica els exponents de cada un.",
   "$[(-6)^3]^{-5}=(-6)^{-15}$ i $[(-6)^{-5}]^4=(-6)^{-20}$. Suma'ls: $-15+(-20)$."],
  resolucio=[r"$[(-6)^3]^{-5}=(-6)^{-15}$, $[(-6)^{-5}]^4=(-6)^{-20}$, i "
   r"$(-6)^{-15}\cdot(-6)^{-20}=(-6)^{-35}$"],
  ex_text=E38)


E39 = "Completa amb la potència que falta perquè la igualtat sigui certa."

Q("39a", 39, "a", B2, tipus="A",
  enunciat=r"$2^3\cdot\square=2^8$",
  correcta=pot("2", 8 - 3),
  distractors=[DT(pot("2", 8 + 3), "EXPONENTS_SUMATS_QUOCIENT",
      extra="Per aïllar el factor que falta cal restar, no sumar."),
   D(pot("2", 8), "FACTOR_OBLIDAT",
     "Has copiat el segon membre tal qual, sense tenir en compte el factor "
     "$2^3$ que ja hi és."),
   DT(pot("2", 3 - 8), "ORDRE_RESTA")],
  pistes=["Si $2^3\\cdot\\square=2^8$, aleshores $\\square=2^8:2^3$.",
   "Dividir potències de la mateixa base resta els exponents. Deixa el "
   "resultat com una potència de base $2$."],
  resolucio=[r"$\square=2^8:2^3=2^{8-3}=2^5$"],
  ex_text=E39)

Q("39b", 39, "b", B2, tipus="A",
  enunciat=r"$(-4)^5\cdot\square=(-4)^{10}$",
  correcta=pot("(-4)", 10 - 5),
  distractors=[DT(pot("(-4)", 10 + 5), "EXPONENTS_SUMATS_QUOCIENT",
      extra="Per aïllar el factor que falta cal restar, no sumar."),
   D(pot("(-4)", 10), "FACTOR_OBLIDAT",
     "Has copiat el segon membre tal qual, sense tenir en compte el factor "
     "$(-4)^5$ que ja hi és."),
   D(r"4^{5}", "BASE_SIGNE_PERDUT",
     "El factor que falta ha de conservar la base tal com era, $(-4)$, no $4$.")],
  pistes=["Si $(-4)^5\\cdot\\square=(-4)^{10}$, aleshores $\\square=(-4)^{10}:(-4)^5$.",
   "Dividir potències de la mateixa base resta els exponents. Deixa el "
   "resultat com una potència de base $(-4)$."],
  resolucio=[r"$\square=(-4)^{10}:(-4)^5=(-4)^{10-5}=(-4)^5$"],
  ex_text=E39)

Q("39c", 39, "c", B2, tipus="A",
  enunciat=r"$\left(\dfrac{7}{2}\right)^6\cdot\square=\left(\dfrac{7}{2}\right)^7$",
  correcta=pot(r"(\dfrac{7}{2})", 7 - 6, bare=r"\dfrac{7}{2}"),
  distractors=[DT(pot(r"(\dfrac{7}{2})", 7 + 6), "EXPONENTS_SUMATS_QUOCIENT",
      extra="Per aïllar el factor que falta cal restar, no sumar."),
   D(pot(r"(\dfrac{7}{2})", 7), "FACTOR_OBLIDAT",
     "Has copiat el segon membre tal qual, sense tenir en compte el factor "
     "$\\left(\\dfrac72\\right)^6$ que ja hi és."),
   DT(pot(r"(\dfrac{7}{2})", 6 - 7), "ORDRE_RESTA")],
  pistes=["Si $\\left(\\dfrac72\\right)^6\\cdot\\square=\\left(\\dfrac72\\right)^7$, aleshores "
   "$\\square=\\left(\\dfrac72\\right)^7:\\left(\\dfrac72\\right)^6$.",
   "Dividir potències de la mateixa base resta els exponents. Si "
   "l'exponent queda $1$, la potència és la base mateixa."],
  resolucio=[r"$\square=\left(\dfrac72\right)^{7-6}=\left(\dfrac72\right)^1=\dfrac72$"],
  ex_text=E39)

Q("39d", 39, "d", B2, tipus="A",
  enunciat=r"$(-3)^{12}:\square=(-3)^6$",
  correcta=pot("(-3)", 12 - 6),
  distractors=[DT(pot("(-3)", 12 + 6), "EXPONENTS_SUMATS_QUOCIENT",
      extra="Per aïllar el divisor que falta cal restar exponents, no sumar-los."),
   D(pot("(-3)", 12), "FACTOR_OBLIDAT",
     "Has copiat el dividend tal qual, sense tenir en compte el resultat, "
     "$(-3)^6$."),
   DT(pot("(-3)", 6 - 12), "ORDRE_RESTA")],
  pistes=["Si $(-3)^{12}:\\square=(-3)^6$, aleshores $\\square=(-3)^{12}:(-3)^6$.",
   "Dividir potències de la mateixa base resta els exponents. Deixa el "
   "resultat com una potència de base $(-3)$."],
  resolucio=[r"$\square=(-3)^{12}:(-3)^6=(-3)^{12-6}=(-3)^6$"],
  ex_text=E39)

Q("39e", 39, "e", B2, tipus="A",
  enunciat=r"$\square:5^6=5$",
  correcta=pot("5", 6 + 1),
  distractors=[D(pot("5", 6), "FACTOR_OBLIDAT",
     "Has copiat el divisor tal qual, sense tenir en compte el resultat, "
     "$5^1$."),
   D(r"5^{-5}", "OPERACIO_INVERTIDA",
     "Per aïllar el dividend cal multiplicar $5^6\\cdot 5$, no dividir "
     "$5:5^6$."),
   D(pot("5", 6 - 1), "OPERACIO_INVERTIDA",
     "Per aïllar el dividend cal multiplicar $5^6\\cdot 5$, no dividir "
     "$5^6:5$.")],
  pistes=["Si $\\square:5^6=5$, aleshores $\\square=5^6\\cdot 5$.",
   "Multiplicar potències de la mateixa base suma els exponents. Recorda "
   "que $5$ és $5^1$."],
  resolucio=[r"$\square=5^6\cdot 5^1=5^{6+1}=5^7$"],
  ex_text=E39)

Q("39f", 39, "f", B2, tipus="A",
  enunciat=r"$\square:\left(-\dfrac{1}{3}\right)^6=\left(-\dfrac{1}{3}\right)^3$",
  correcta=pot(r"(-\dfrac{1}{3})", 6 + 3),
  distractors=[D(pot(r"(-\dfrac{1}{3})", 3), "FACTOR_OBLIDAT",
     "Has copiat el resultat tal qual, sense tenir en compte el divisor, "
     "$\\left(-\\dfrac13\\right)^6$."),
   D(pot(r"(-\dfrac{1}{3})", 3 - 6), "OPERACIO_INVERTIDA",
     "Per aïllar el dividend cal multiplicar, no dividir: els exponents se "
     "sumen, $3+6$."),
   D(r"(\dfrac{1}{3})^{9}", "BASE_SIGNE_PERDUT",
     "El factor que falta ha de conservar la base tal com era, $-\\dfrac13$, no $\\dfrac13$.")],
  pistes=["Si $\\square:\\left(-\\dfrac13\\right)^6=\\left(-\\dfrac13\\right)^3$, aleshores "
   "$\\square=\\left(-\\dfrac13\\right)^3\\cdot\\left(-\\dfrac13\\right)^6$.",
   "Multiplicar potències de la mateixa base suma els exponents. Deixa el "
   "resultat com una potència de base $-\\dfrac13$."],
  resolucio=[r"$\square=\left(-\dfrac13\right)^3\cdot\left(-\dfrac13\right)^6"
   r"=\left(-\dfrac13\right)^{3+6}=\left(-\dfrac13\right)^9$"],
  ex_text=E39)


E40 = "Esbrina el valor de $a$ perquè cada igualtat sigui certa."

Q("40a", 40, "a", B2, tipus="A",
  enunciat=r"$5^a\cdot 5^3=5^6$",
  correcta=3,
  distractors=[DT(2, "EQUACIO_EXPONENT_MULTIPLICAT"),
   D("6", "FACTOR_OBLIDAT",
     "Has agafat l'exponent del segon membre directament, sense tenir en compte que "
     "ja hi ha un factor $5^3$ al primer membre."),
   D("-3", "ORDRE_RESTA",
     "Has plantejat l'equació a l'inrevés: és $a+3=6$, no $3-6=a$.")],
  pistes=["Si les bases són iguals, els exponents han de complir $a+3=6$.",
   "Aïlla $a$: $a=6-3$."],
  resolucio=["$a+3=6\\Rightarrow a=6-3=3$"],
  ex_text=E40)

Q("40b", 40, "b", B2, tipus="A",
  enunciat=r"$(-2)^{5a}:(-2)^{2a}=(-2)^6$",
  correcta=2,
  distractors=[D(tex(ev("6/5")), "FACTOR_OBLIDAT",
     "Has plantejat $5a=6$, oblidant restar-hi el $2a$ del divisor."),
   D(tex(ev("6/7")), "EXPONENTS_SUMATS_QUOCIENT",
     "Has sumat els dos exponents en lloc de restar-los: és $5a-2a=6$, no $5a+2a=6$."),
   D("-2", "ORDRE_RESTA",
     "Has plantejat l'equació a l'inrevés: és $5a-2a=6$, no $2a-5a=6$.")],
  pistes=["Si les bases són iguals, els exponents han de complir $5a-2a=6$.",
   "$5a-2a=3a$. Aïlla $a$: $3a=6$."],
  resolucio=["$5a-2a=6\\Rightarrow 3a=6\\Rightarrow a=2$"],
  ex_text=E40)

Q("40c", 40, "c", B2, tipus="A",
  enunciat=r"$(-6)^a:(-6)^8=(-6)^0$",
  correcta=8,
  distractors=[D(0, "EXPONENT_ZERO",
     "Que el resultat sigui $(-6)^0$ no vol dir que $a$ hagi de ser $0$: cal "
     "resoldre l'equació dels exponents."),
   D("-8", "ORDRE_RESTA",
     "Comprova-ho: amb $a=-8$, l'exponent de l'esquerra és $-8-8=-16$, i ha de "
     "ser $0$."),
   D("16", "EQUACIO_EXPONENT_MULTIPLICAT",
     "Has doblat l'exponent $8$ en lloc de plantejar l'equació $a-8=0$.")],
  pistes=["Dividir potències de la mateixa base resta els exponents: "
   "$(-6)^a:(-6)^8=(-6)^{a-8}$.",
   "Perquè les dues bandes siguin iguals, l'exponent $a-8$ ha de valer el "
   "mateix que el de la dreta, $0$."],
  resolucio=["$a-8=0\\Rightarrow a=8$"],
  ex_text=E40)

Q("40d", 40, "d", B2, tipus="A",
  enunciat=r"$\left(\dfrac{5}{3}\right)^3\cdot\left(\dfrac{5}{3}\right)^{2a}=\left(\dfrac{5}{3}\right)^9$",
  correcta=3,
  distractors=[D(tex(ev("3/2")), "EQUACIO_EXPONENT_MULTIPLICAT",
     "Has plantejat $3\\cdot 2a=9$ en lloc de $3+2a=9$."),
   D(tex(ev("9/2")), "FACTOR_OBLIDAT",
     "Has plantejat $2a=9$, oblidant-te del $3$ que ja hi ha al primer membre."),
   D("-3", "ORDRE_RESTA",
     "Has plantejat l'equació a l'inrevés: és $2a=9-3$, no $2a=3-9$.")],
  pistes=["Si les bases són iguals, els exponents han de complir $3+2a=9$.",
   "$2a=9-3=6$. Aïlla $a$: $a=6:2$."],
  resolucio=["$3+2a=9\\Rightarrow 2a=6\\Rightarrow a=3$"],
  ex_text=E40)


# =====================================================================
# BLOC 3 — VERIFICA, CORREGEIX I SIMPLIFICA (exercicis 41-43)
# =====================================================================

E41 = ("Cada igualtat amaga un error. Troba'l i digues quin hauria de ser "
       "el resultat correcte.")

Q("41a", 41, "a", B3, tipus="B",
  enunciat=r"$3^2+3^3+3^5=3^{2+3+5}=3^{10}$",
  correcta="La regla de sumar exponents és per MULTIPLICAR potències de la mateixa base, no "
  "per sumar-les: aquí les potències se sumen, així que cal sumar els seus valors. "
  "$3^2+3^3+3^5=9+27+243=279$.",
  distractors=[D("L'error és el pas $3^{2+3+5}$: hauria de ser $3^{2+3+5}=3^{9}$, no $3^{10}$.", "SUMA_MAL_FETA",
     "El problema no és la suma dels exponents ($2+3+5=10$ sí que és "
     "correcta): el problema és que aquí no es poden sumar exponents, perquè "
     "les potències s'estan sumant, no multiplicant."),
   D("No hi ha cap error: el resultat és $3^{10}=59\\,049$.", "CAP_ERROR",
     "Sí que hi ha un error: $3^2+3^3+3^5$ és una suma, no un producte, i la regla "
     "de sumar exponents només val per a productes de potències de la mateixa base."),
   D("L'error és que la base final hauria de ser $9$ (la suma de $3+3+3$), no $3$.",
     "BASE_ALTERADA",
     "La base no és el problema: es queda com estava, $3$. El problema és que "
     "s'ha aplicat la regla del producte a una suma.")],
  pistes=["Comprova primer si les tres potències se sumen o es multipliquen a l'enunciat.",
   "La regla \"suma els exponents\" només val quan multipliques potències de la "
   "mateixa base. Aquí se sumen: cal calcular cada potència i sumar els resultats."],
  resolucio=["$3^2+3^3+3^5=9+27+243=279$"],
  ex_text=E41)

Q("41b", 41, "b", B3, tipus="B",
  enunciat=r"$3^2\cdot 3^3-3^5=3^{2+3}-3^5=3^5-3^5=3^0=1$",
  correcta="L'error és l'últim pas: $3^5-3^5=0$ (és la resta d'un nombre per ell mateix), no "
  "$3^{5-5}=3^0$. La regla de restar exponents és per DIVIDIR potències de la "
  "mateixa base, no per restar-les.",
  distractors=[D("L'error és el primer pas: $3^2\\cdot 3^3$ hauria de ser $3^{2\\cdot 3}=3^6$, "
     "no $3^{2+3}=3^5$.", "EXPONENTS_MULTIPLICATS",
     "Aquest pas és correcte: en multiplicar potències de la mateixa base, els "
     "exponents se sumen. L'error és més endavant."),
   D("No hi ha cap error: el resultat és $1$.", "CAP_ERROR",
     "Sí que hi ha un error: restar una potència d'ella mateixa dona $0$, no "
     "$3^0=1$. La regla de restar exponents és per a divisions, no per a restes."),
   D("L'error és que $3^0$ val $0$, no $1$.", "EXPONENT_ZERO",
     "$3^0$ sí que val $1$: aquesta part és certa. L'error és haver arribat fins "
     "aquí, perquè $3^5-3^5$ no es converteix en $3^0$.")],
  pistes=["El primer pas ($3^2\\cdot 3^3=3^5$) és correcte. Mira bé el segon.",
   "$3^5-3^5$ és una resta d'un nombre per ell mateix: sempre val $0$."],
  resolucio=["$3^2\\cdot 3^3-3^5=3^5-3^5=0$"],
  ex_text=E41)

Q("41c", 41, "c", B3, tipus="B",
  enunciat=r"$4^9:4^2\cdot 4^4=4^9:4^{2+4}=4^9:4^6=4^{9-6}=4^3$",
  correcta="L'error és el segon pas: la divisió i la multiplicació tenen la mateixa "
  "prioritat i es fan d'esquerra a dreta. $4^9:4^2\\cdot 4^4$ és "
  "$(4^9:4^2)\\cdot 4^4$, no $4^9:(4^2\\cdot 4^4)$.",
  distractors=[D("L'error és el primer pas: no es poden combinar $4^9$, $4^2$ "
     "i $4^4$ perquè hi ha una divisió pel mig.", "REGLA_NOMES_PRODUCTE",
     "Sí que es poden combinar: en dividir potències de la mateixa base es "
     "resten els exponents, i en multiplicar-les se sumen. El problema és "
     "l'ordre en què s'han agrupat."),
   D("No hi ha cap error: el resultat és $4^3=64$.", "CAP_ERROR",
     "Sí que hi ha un error: s'ha agrupat $4^2\\cdot 4^4$ com si anessin junts, "
     "quan en realitat cal fer les operacions d'esquerra a dreta."),
   D("L'error és l'últim pas: $4^{9-6}$ hauria de ser $4^{9-6}=4^{15}$, no $4^3$.",
     "EXPONENTS_SUMATS_QUOCIENT",
     "$9-6=3$ és correcte: aquest pas no té error. L'error és més amunt, en com "
     "s'han agrupat les operacions.")],
  pistes=["La divisió i la multiplicació tenen la mateixa prioritat. Com s'han "
   "d'agrupar d'esquerra a dreta?",
   "$4^9:4^2\\cdot 4^4=(4^9:4^2)\\cdot 4^4=4^7\\cdot 4^4$."],
  resolucio=["$4^9:4^2\\cdot 4^4=(4^9:4^2)\\cdot 4^4=4^{7}\\cdot 4^{4}=4^{11}$"],
  ex_text=E41)

Q("41d", 41, "d", B3, tipus="B",
  enunciat=r"$(-2)^6\cdot(-2)^3=\left[(-2)\cdot(-2)\right]^{6+3}=4^9$",
  correcta="L'error és haver canviat la base: en multiplicar potències de la mateixa base, "
  "la base es queda igual. És $(-2)^{6+3}=(-2)^9$, no es converteix en cap altre "
  "nombre.",
  distractors=[D("L'error és l'exponent: hauria de ser $(-2)^{6\\cdot 3}$, no $(-2)^{6+3}$.",
     "POTENCIA_POTENCIA_SUMADA",
     "Sumar els exponents és correcte aquí: és un producte de potències de la "
     "mateixa base, no una potència d'una potència. L'error és a la base."),
   D("No hi ha cap error: el resultat és $4^9=262\\,144$.", "CAP_ERROR",
     "Sí que hi ha un error: la base $-2$ s'ha convertit en $4$ sense cap motiu. "
     "En multiplicar potències de la mateixa base, la base no canvia."),
   D("L'error és que l'exponent final hauria de ser positiu perquè les dues bases "
     "són negatives: $(-4)^9$.", "PARITAT_EXPONENT",
     "El problema no és el signe de la base combinada: és que no s'ha de combinar "
     "cap base. La base es queda tal com era, $-2$.")],
  pistes=["En multiplicar potències de la mateixa base, què li passa a la base?",
   "La base es queda igual, $-2$; només se sumen els exponents."],
  resolucio=["$(-2)^6\\cdot(-2)^3=(-2)^{6+3}=(-2)^9=-512$"],
  ex_text=E41)

Q("41e", 41, "e", B3, tipus="B",
  enunciat=r"$-3^2\cdot 3^2=(-3)^{2+2}=(-3)^4=3^4$",
  correcta="L'error és el primer pas: $-3^2$ vol dir $-(3^2)=-9$, no $(-3)^2=9$, perquè no "
  "hi ha parèntesi al voltant del $-3$. El resultat final ha de conservar el "
  "signe negatiu: $-3^4$, no $3^4$.",
  distractors=[D("L'error és l'exponent final: hauria de ser $(-3)^{2\\cdot 2}$, no "
     "$(-3)^{2+2}$.", "EXPONENTS_MULTIPLICATS",
     "Sumar els exponents és correcte quan multipliques potències de la mateixa "
     "base. L'error és més amunt, en com s'ha llegit la primera potència."),
   D("No hi ha cap error: el resultat és $3^4=81$.", "CAP_ERROR",
     "Sí que hi ha un error: $-3^2$ és $-9$, no $9$, perquè el signe menys no "
     "forma part de la base. El resultat final s'ha de quedar negatiu."),
   D("L'error és que el resultat final hauria de ser $9^4$, combinant les dues "
     "bases.", "BASE_ALTERADA",
     "La base no s'ha de combinar amb cap altre nombre: el problema és de signe, "
     "no de base.")],
  pistes=["Sense parèntesi, el signe menys no forma part de la base: $-3^2=-(3^2)$.",
   "$-3^2\\cdot 3^2=(-9)\\cdot 9=-81$."],
  resolucio=["$-3^2\\cdot 3^2=(-9)\\cdot 9=-81=-3^4$"],
  ex_text=E41)

Q("41f", 41, "f", B3, tipus="B",
  enunciat=r"$2\cdot(-3)^2=\left[2\cdot(-3)\right]^2=(-6)^2=6^2$",
  correcta="L'error és el segon pas: l'exponent $2$ només afecta el $(-3)$, perquè és "
  "l'únic que l'acompanyava a l'enunciat. No es pot repartir cap al $2$, que no "
  "en tenia.",
  distractors=[D("L'error és el primer pas: $(-3)^2$ hauria de ser $-9$, no $9$.",
     "PARITAT_EXPONENT",
     "$(-3)^2=9$ sí que és correcte: l'exponent $2$ és parell. L'error és a un "
     "altre pas."),
   D("No hi ha cap error: el resultat és $6^2=36$.", "CAP_ERROR",
     "Sí que hi ha un error: l'exponent de $(-3)^2$ s'ha repartit cap al $2$, que "
     "no en tenia. El $2$ i el $(-3)^2$ s'han de multiplicar tal com estan."),
   D("L'error és que el resultat final s'hauria d'escriure com $-6^2$, amb el "
     "signe negatiu fora.", "MENYS_SENSE_PARENTESI",
     "El problema no és de signe: és que l'exponent mai hauria d'haver-se "
     "repartit cap al $2$.")],
  pistes=["L'exponent $2$ només afecta el número que té just al costat: el $(-3)$.",
   "Calcula primer $(-3)^2=9$. Després multiplica per $2$."],
  resolucio=["$2\\cdot(-3)^2=2\\cdot 9=18$"],
  ex_text=E41)

Q("41g", 41, "g", B3, tipus="B",
  enunciat=r"$8^5\cdot 8^7=(8+8)^{5+7}=16^{12}$",
  correcta="L'error és haver canviat la base: en multiplicar potències de la mateixa base, "
  "la base es queda igual. És $8^{5+7}=8^{12}$, no es converteix en $16$.",
  distractors=[D("L'error és l'exponent: hauria de ser $8^{5\\cdot 7}$, no $8^{5+7}$.",
     "POTENCIA_POTENCIA_SUMADA",
     "Sumar els exponents és correcte aquí: és un producte de potències de la "
     "mateixa base. L'error és a la base."),
   D("No hi ha cap error: el resultat és $16^{12}$.", "CAP_ERROR",
     "Sí que hi ha un error: la base $8$ s'ha convertit en $16$ sense cap motiu. "
     "En multiplicar potències de la mateixa base, la base no canvia."),
   D("L'error és que els exponents s'haurien de restar, no sumar: $8^{5-7}$.",
     "REGLA_NOMES_QUOCIENT",
     "Sumar els exponents és correcte quan multipliques potències de la mateixa "
     "base. El problema és a la base, no als exponents.")],
  pistes=["En multiplicar potències de la mateixa base, què li passa a la base?",
   "La base es queda igual, $8$; només se sumen els exponents."],
  resolucio=["$8^5\\cdot 8^7=8^{5+7}=8^{12}$"],
  ex_text=E41)

Q("41h", 41, "h", B3, tipus="B",
  enunciat=r"$3^1\cdot 3^0=3^{1\cdot 0}=3^0=1$",
  correcta="L'error és el primer pas: en multiplicar potències de la mateixa base, els "
  "exponents se SUMEN, no es multipliquen. És $3^{1+0}=3^1$, no $3^{1\\cdot 0}$.",
  distractors=[D("L'error és que $3^0$ val $0$, no $1$.", "EXPONENT_ZERO",
     "$3^0=1$ sí que és correcte: aquesta part és certa. L'error és més amunt, "
     "en com s'han combinat els exponents."),
   D("No hi ha cap error: el resultat és $1$.", "CAP_ERROR",
     "Sí que hi ha un error: els exponents s'han multiplicat en lloc de sumar-se. "
     "$3^1\\cdot 3^0=3^{1+0}=3^1=3$, no $1$."),
   D("L'error és la base: hauria de quedar $9^1$, no $3^0$.", "BASE_ALTERADA",
     "La base no és el problema: es queda igual, $3$. El problema és l'operació "
     "que s'ha fet amb els exponents.")],
  pistes=["Quan multipliques potències de la mateixa base, què els fas als exponents: "
   "sumar-los o multiplicar-los?",
   "$3^1\\cdot 3^0=3^{1+0}=3^1$."],
  resolucio=["$3^1\\cdot 3^0=3^{1+0}=3^1=3$"],
  ex_text=E41)


E42 = "Digues si cada igualtat és certa o falsa, i per què."

Q("42a", 42, "a", B3, tipus="B",
  enunciat=r"$9^{-1}=-9$",
  correcta="Fals: $9^{-1}=\\dfrac19$, l'invers de $9$, no el seu oposat $-9$.",
  distractors=[D("Cert: un exponent negatiu fa que el resultat sigui negatiu.",
     "EXPONENT_NEGATIU_SIGNE",
     "Un exponent negatiu no fa que el resultat sigui negatiu, sinó que en fa "
     "l'invers: $9^{-1}=\\dfrac19$, un nombre positiu."),
   D("Fals: $9^{-1}=0$, perquè un exponent negatiu sempre dona $0$.", "VEREDICTE_INVERTIT",
     "El veredicte («fals») és correcte, però no per aquest motiu: "
     "$9^{-1}=\\dfrac19$, no $0$."),
   D("Fals: $9^{-1}=-\\dfrac19$, l'oposat de l'invers de $9$.",
     "VEREDICTE_INVERTIT",
     "El veredicte és correcte, però $9^{-1}$ és l'invers de $9$ ($\\dfrac19$), "
     "sense canviar-li el signe.")],
  pistes=["Un exponent negatiu no fa \"negatiu\" el resultat: en fa l'invers.",
   "$9^{-1}=\\dfrac{1}{9^1}=\\dfrac19$."],
  resolucio=["$9^{-1}=\\dfrac19$, que no és $-9$: la igualtat és falsa"],
  ex_text=E42)

Q("42b", 42, "b", B3, tipus="B",
  enunciat=r"$(-2)^{-4}=2^4$",
  correcta="Fals: $(-2)^{-4}=\\dfrac{1}{(-2)^4}=\\dfrac1{16}$, i $2^4=16$: un "
  "és l'invers de l'altre.",
  distractors=[D("Cert: com que l'exponent $-4$ és parell, els dos costats donen el mateix.",
     "VEREDICTE_INVERTIT",
     "Que l'exponent sigui parell fa que $(-2)^{-4}$ sigui positiu, però continua "
     "sent l'invers de $16$ ($\\dfrac1{16}$), no $16$."),
   D("Fals: $(-2)^{-4}=-16$, i $2^4=16$; els signes són diferents.", "EXPONENT_NEGATIU_SIGNE",
     "El veredicte («fals») és correcte, però no pel signe: $(-2)^{-4}$ és "
     "positiu, $\\dfrac1{16}$, no $-16$. El problema és que un és invers i "
     "l'altre no."),
   D("Cert: $(-2)^{-4}$ i $2^4$ tenen la mateixa base en valor absolut, i "
     "l'exponent no hi afecta.", "VEREDICTE_INVERTIT",
     "L'exponent sí que hi afecta: $-4$ fa que el resultat sigui l'invers de "
     "$16$, no $16$.")],
  pistes=["Calcula per separat cada costat: $(-2)^{-4}$ i $2^4$.",
   "$(-2)^{-4}=\\dfrac{1}{(-2)^4}=\\dfrac1{16}$, mentre que $2^4=16$."],
  resolucio=["$(-2)^{-4}=\\dfrac1{16}$ i $2^4=16$: no són iguals, la igualtat és falsa"],
  ex_text=E42)

Q("42c", 42, "c", B3, tipus="B",
  enunciat=r"$(-3)^{-6}=3^{-6}$",
  correcta="Cert: l'exponent $6$ és parell, així que $(-3)^{-6}=\\dfrac{1}{(-3)^6}"
  "=\\dfrac{1}{3^6}=3^{-6}$.",
  distractors=[D("Fals: $(-3)^{-6}$ és negatiu perquè la base és negativa, i $3^{-6}$ és "
     "positiu.", "PARITAT_EXPONENT",
     "$(-3)^{-6}$ no és negatiu: com que $6$ és parell, $(-3)^6$ ja és positiu, "
     "i el seu invers també ho és."),
   D("Fals: un exponent negatiu sempre canvia el signe del resultat, així que "
     "no poden ser iguals.", "EXPONENT_NEGATIU_SIGNE",
     "Un exponent negatiu no canvia el signe del resultat: en fa l'invers. Aquí "
     "els dos costats donen el mateix nombre positiu, $\\dfrac1{729}$."),
   D("Cert, però només perquè els dos costats donen $0$.", "VEREDICTE_INVERTIT",
     "El veredicte («cert») és correcte, però no perquè donin $0$: tots dos "
     "costats valen $\\dfrac{1}{729}$.")],
  pistes=["Calcula per separat cada costat, tenint en compte que $6$ és parell.",
   "$(-3)^{-6}=\\dfrac1{(-3)^6}$, i $(-3)^6=3^6$ perquè l'exponent és parell."],
  resolucio=["$(-3)^{-6}=\\dfrac1{(-3)^6}=\\dfrac1{3^6}=3^{-6}$: la igualtat és certa"],
  ex_text=E42)

Q("42d", 42, "d", B3, tipus="B",
  enunciat=r"$(-3)^{-3}=(-3)^{-2}\cdot 3^{-1}$",
  correcta="Fals: $(-3)^{-3}=-\\dfrac1{27}$, però $(-3)^{-2}\\cdot 3^{-1}=\\dfrac19\\cdot"
  "\\dfrac13=\\dfrac1{27}$ (positiu): els signes no coincideixen perquè el segon "
  "factor de la dreta té base $3$, no $-3$.",
  distractors=[D("Cert: com que $-2$ i $-1$ sumen $-3$, la igualtat es compleix per la regla "
     "del producte de potències.", "BASES_DIFERENTS_COMBINADES",
     "La regla de sumar exponents només val si la base és la mateixa als dos "
     "factors, i aquí una és $-3$ i l'altra és $3$: no es poden combinar així."),
   D("Fals: perquè $-2$ i $-1$ no sumen $-3$.", "VEREDICTE_INVERTIT",
     "El veredicte («fals») és correcte, però $-2+(-1)$ sí que fa $-3$: el "
     "problema no és aquesta suma, és que les bases dels dos factors no "
     "coincideixen."),
   D("Cert: totes dues bases són $-3$, encara que una es vegi escrita com $3$.",
     "VEREDICTE_INVERTIT",
     "Les bases no són iguals: una és $-3$ i l'altra és $3$, i això sí que "
     "importa per al signe del resultat.")],
  pistes=["Calcula per separat cada costat: no donis per fet que les bases de la dreta "
   "són totes $-3$.",
   "$(-3)^{-3}=-\\dfrac1{27}$. $(-3)^{-2}\\cdot 3^{-1}=\\dfrac19\\cdot\\dfrac13"
   "=\\dfrac1{27}$."],
  resolucio=["$(-3)^{-3}=-\\dfrac1{27}$ i $(-3)^{-2}\\cdot 3^{-1}=\\dfrac1{27}$: els "
   "signes no coincideixen, la igualtat és falsa"],
  ex_text=E42)

Q("42e", 42, "e", B3, tipus="B",
  enunciat=r"$4^{-3}=(-4)^{-1}\cdot(-4)^4$",
  correcta="Fals: $4^{-3}=\\dfrac1{64}$, però $(-4)^{-1}\\cdot(-4)^4=(-4)^{-1+4}=(-4)^3"
  "=-64$: ni el signe ni el valor coincideixen.",
  distractors=[D("Cert: com que $-1+4=3$, els dos costats tenen el mateix "
     "exponent.", "VEREDICTE_INVERTIT",
     "$3$ i $-3$ no són el mateix exponent: la dreta dona $(-4)^3=-64$, i "
     "l'esquerra dona $4^{-3}=\\dfrac1{64}$."),
   D("Fals: perquè les bases $4$ i $-4$ no es poden combinar entre elles amb la "
     "regla de les potències.", "BASES_DIFERENTS_COMBINADES",
     "El veredicte («fals») és correcte, però els dos factors de la dreta "
     "comparteixen base ($-4$) i sí que es poden combinar entre ells; el "
     "problema és que el resultat no coincideix amb el de l'esquerra, que té "
     "base $4$."),
   D("Cert: totes dues expressions donen un nombre negatiu.", "VEREDICTE_INVERTIT",
     "$4^{-3}=\\dfrac1{64}$ és positiu, no negatiu: les dues expressions ni "
     "tan sols tenen el mateix signe.")],
  pistes=["Calcula per separat cada costat.",
   "$4^{-3}=\\dfrac1{64}$. $(-4)^{-1}\\cdot(-4)^4=(-4)^{-1+4}=(-4)^3=-64$."],
  resolucio=["$4^{-3}=\\dfrac1{64}$ i $(-4)^{-1}\\cdot(-4)^4=-64$: no coincideixen, la "
   "igualtat és falsa"],
  ex_text=E42)

Q("42f", 42, "f", B3, tipus="B",
  enunciat=r"$(2^{-5})^{-1}=2^{-6}$",
  correcta="Fals: $(2^{-5})^{-1}=2^{(-5)\\cdot(-1)}=2^5=32$, no $2^{-6}$: en una potència "
  "d'una potència els exponents es multipliquen, no se sumen.",
  distractors=[D("Cert: $(-5)+(-1)=-6$, que coincideix amb l'exponent del segon membre.",
     "POTENCIA_POTENCIA_SUMADA",
     "En una potència d'una potència els exponents es multipliquen, no se "
     "sumen: $(-5)\\cdot(-1)=5$, no $-6$."),
   D("Fals: perquè cap potència amb exponent negatiu es pot elevar a un altre "
     "exponent negatiu.", "VEREDICTE_INVERTIT",
     "El veredicte («fals») és correcte, però sí que es pot elevar una "
     "potència d'exponent negatiu a un altre exponent negatiu: dona "
     "$(2^{-5})^{-1}=2^5=32$."),
   D("Cert: els dos exponents són negatius, i per això el resultat també té "
     "l'exponent negatiu.", "VEREDICTE_INVERTIT",
     "L'exponent del resultat és positiu: $(-5)\\cdot(-1)=5$, i "
     "$(2^{-5})^{-1}=2^5=32$.")],
  pistes=["En una potència d'una potència, què es fa amb els exponents: sumar-los o "
   "multiplicar-los?",
   "$(2^{-5})^{-1}=2^{(-5)\\cdot(-1)}=2^5$."],
  resolucio=["$(2^{-5})^{-1}=2^{(-5)\\cdot(-1)}=2^5=32$, no $2^{-6}$: la igualtat és falsa"],
  ex_text=E42)


Q("43a", 43, "a", B3, tipus="A",
  enunciat=r"$(2^3)^4$",
  correcta=pot("2", 3 * 4),
  distractors=[DT(pot("2", 3 + 4), "POTENCIA_POTENCIA_SUMADA"),
   D(pot("2", 3), "FACTOR_OBLIDAT",
     "Has ignorat l'exponent exterior, $4$."),
   D(tex(ev("12**2")), "BASE_EXPONENT_INTERCANVIATS",
     "Un cop simplificat a $2^{12}$, has canviat de lloc la base i l'exponent.")],
  pistes=["Potència d'una potència: multiplica els exponents, no els sumis.",
   "Compte: no sumis els exponents ni elevis l'un a l'altre. La base es "
   "queda tal com és, amb el seu signe."],
  resolucio=["$(2^3)^4=2^{3\\cdot 4}=2^{12}$"],
  ex_text="Expressa com a potència única.")

Q("43b", 43, "b", B3, tipus="A",
  enunciat=r"$\left[(-3)^3\right]^2$",
  correcta=pot("(-3)", 3 * 2),
  distractors=[DT(pot("(-3)", 3 + 2), "POTENCIA_POTENCIA_SUMADA"),
   D(pot("(-3)", 3), "FACTOR_OBLIDAT",
     "Has ignorat l'exponent exterior, $2$."),
   D("$(-3)^{9}$", "POTENCIA_POTENCIA_SUMADA",
     "Has calculat l'exponent com $3^2=9$. En una potència d'una potència, els "
     "exponents es multipliquen: $3\\cdot2$.")],
  pistes=["Potència d'una potència: multiplica els exponents, no els sumis.",
   "Compte: no sumis els exponents ni elevis l'un a l'altre. La base es "
   "queda tal com és, amb el seu signe."],
  resolucio=["$[(-3)^3]^2=(-3)^{3\\cdot 2}=(-3)^{6}$"],
  ex_text="Expressa com a potència única.")

Q("43c", 43, "c", B3, tipus="A",
  enunciat=r"$\left[-6^4\right]^3$",
  correcta=r"-6^{12}",
  distractors=[D(r"6^{12}", "MENYS_SENSE_PARENTESI",
     "Sense parèntesi, el $-6^4$ de dins vol dir $-(6^4)$, no $(-6)^4$: la base és "
     "$6$, i el signe menys és apart. Com que l'exponent exterior és senar, el "
     "resultat final s'ha de quedar negatiu."),
   DT(r"-6^{7}", "POTENCIA_POTENCIA_SUMADA"),
   D(r"-6^{4}", "FACTOR_OBLIDAT",
     "Has ignorat l'exponent exterior, $3$.")],
  pistes=["$-6^4$ vol dir $-(6^4)$: la base és $6$, amb un signe menys al davant.",
   "$\\left[-(6^4)\\right]^3=-\\left[(6^4)^3\\right]=-6^{4\\cdot 3}$ (l'exponent exterior "
   "és senar, així que el signe es queda)."],
  resolucio=[r"$-6^4=-(6^4)$; $\left[-(6^4)\right]^3=-\left(6^{4\cdot 3}\right)=-6^{12}$"],
  ex_text="Expressa com a potència única.")

Q("43d", 43, "d", B3, tipus="A",
  enunciat=r"$\left[\left(\dfrac{1}{3}\right)^2\right]^4$",
  correcta=pot(r"(\dfrac{1}{3})", 2 * 4),
  distractors=[DT(pot(r"(\dfrac{1}{3})", 2 + 4), "POTENCIA_POTENCIA_SUMADA"),
   D(pot(r"(\dfrac{1}{3})", 2), "FACTOR_OBLIDAT",
     "Has ignorat l'exponent exterior, $4$."),
   D(r"3^{8}", "INVERTIDA",
     "Has invertit la fracció de la base: es queda $\\dfrac13$, no es converteix "
     "en $3$.")],
  pistes=["Potència d'una potència: multiplica els exponents, no els sumis.",
   "Compte: no sumis els exponents ni elevis l'un a l'altre. La base es "
   "queda tal com és, amb el seu signe."],
  resolucio=[r"$\left[\left(\dfrac13\right)^2\right]^4=\left(\dfrac13\right)^{2\cdot 4}"
   r"=\left(\dfrac13\right)^{8}$"],
  ex_text="Expressa com a potència única.")

Q("43e", 43, "e", B3, tipus="A",
  enunciat=r"$\left[\left(-\dfrac{3}{5}\right)^3\right]^5$",
  correcta=pot(r"(-\dfrac{3}{5})", 3 * 5),
  distractors=[DT(pot(r"(-\dfrac{3}{5})", 3 + 5), "POTENCIA_POTENCIA_SUMADA"),
   D(pot(r"(-\dfrac{3}{5})", 3), "FACTOR_OBLIDAT",
     "Has ignorat l'exponent exterior, $5$."),
   D(r"(\dfrac{3}{5})^{15}", "BASE_SIGNE_PERDUT",
     "El resultat ha de conservar la base tal com era, $-\\dfrac35$, no $\\dfrac35$: "
     "l'exponent final, $15$, és senar.")],
  pistes=["Potència d'una potència: multiplica els exponents, no els sumis.",
   "Compte: no sumis els exponents ni elevis l'un a l'altre. La base es "
   "queda tal com és, amb el seu signe."],
  resolucio=[r"$\left[\left(-\dfrac35\right)^3\right]^5=\left(-\dfrac35\right)^{3\cdot 5}"
   r"=\left(-\dfrac35\right)^{15}$"],
  ex_text="Expressa com a potència única.")

Q("43f", 43, "f", B3, tipus="A",
  enunciat=r"$\left[-5^2\right]^4$",
  correcta=r"5^{8}",
  distractors=[D(r"-5^{8}", "PARITAT_EXPONENT",
     "$-5^2$ val $-(5^2)$, un nombre negatiu, però l'exponent exterior, $4$, és "
     "parell: el signe negatiu desapareix en elevar-lo a un exponent parell."),
   D(r"-5^{2}", "FACTOR_OBLIDAT",
     "Has ignorat l'exponent exterior, $4$."),
   DT(r"-5^{6}", "POTENCIA_POTENCIA_SUMADA")],
  pistes=["$-5^2$ vol dir $-(5^2)$, un nombre negatiu. L'exponent exterior, $4$, és "
   "parell.",
   "Un nombre negatiu elevat a un exponent parell dona positiu: el signe "
   "desapareix."],
  resolucio=[r"$-5^2=-(5^2)$, negatiu; $\left[-(5^2)\right]^4$ té exponent exterior parell, "
   r"així que el resultat és positiu: $5^{2\cdot 4}=5^{8}$"],
  ex_text="Expressa com a potència única.")


# =====================================================================
# BLOC 4 — COMBINA POTÈNCIES (exercicis 44-46)
# =====================================================================

E44 = "Calcula el valor de cada expressió."

Q("44a", 44, "a", B4, tipus="A",
  enunciat=r"$\left[(-3)^2\right]^2\cdot\left[(-3)^3\right]^3$",
  correcta=ev("((-3)**2)**2*((-3)**3)**3"),
  distractors=[DT(ev("(-3)**(2+2)*(-3)**(3+3)"), "POTENCIA_POTENCIA_SUMADA"),
   D(ev("((-3)**3)**3"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el factor $\\left[(-3)^2\\right]^2$."),
   DT(ev("3**(2*2+3*3)"), "BASE_SIGNE_PERDUT")],
  pistes=["Potència d'una potència a cada claudàtor: multiplica els exponents de cada un.",
   "$[(-3)^2]^2=(-3)^4$ i $[(-3)^3]^3=(-3)^9$. Multiplica'ls: suma els exponents, "
   "$4+9=13$, senar."],
  resolucio=[r"$[(-3)^2]^2=(-3)^4$, $[(-3)^3]^3=(-3)^9$, i "
   r"$(-3)^4\cdot(-3)^9=(-3)^{13}=-1\,594\,323$"],
  ex_text=E44)

Q("44b", 44, "b", B4, tipus="A",
  enunciat=r"$\left[5^8\right]^2:\left[(-5)^4\right]^3$",
  correcta=ev("(5**8)**2/((-5)**4)**3"),
  distractors=[DT(ev("5**(8+2)/(-5)**(4+3)"), "POTENCIA_POTENCIA_SUMADA"),
   D(ev("(5**8)**2"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el divisor, $\\left[(-5)^4\\right]^3$."),
   DT(ev("5**((8*2)+(4*3))"), "EXPONENTS_SUMATS_QUOCIENT")],
  pistes=["Potència d'una potència a cada claudàtor: multiplica els exponents de cada un.",
   "$[5^8]^2=5^{16}$ i $[(-5)^4]^3=(-5)^{12}=5^{12}$ (l'exponent $12$ és parell). "
   "Divideix: resta els exponents."],
  resolucio=[r"$[5^8]^2=5^{16}$, $[(-5)^4]^3=(-5)^{12}=5^{12}$, i $5^{16}:5^{12}=5^{4}=625$"],
  ex_text=E44)


E45 = "Resol."

Q("45a", 45, "a", B4, tipus="A",
  enunciat=r"$(-2)^{-4}\cdot\left[(-2)^2\right]^3$",
  correcta=ev("(-2)**-4*((-2)**2)**3"),
  distractors=[D(tex(ev("-(2**4)*((-2)**2)**3")), "EXPONENT_NEGATIU_SIGNE",
     "Has tractat $(-2)^{-4}$ com $-(2^4)=-16$, en lloc de com l'invers, "
     "$\\dfrac{1}{16}$."),
   D(ev("((-2)**2)**3"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el primer factor, $(-2)^{-4}$."),
   D(tex(ev("(-2)**(-4+2+3)")), "POTENCIA_POTENCIA_SUMADA",
     "Al claudàtor has sumat els exponents $2$ i $3$ en lloc de multiplicar-los "
     "primer.")],
  pistes=["Potència d'una potència primer: $\\left[(-2)^2\\right]^3=(-2)^{2\\cdot 3}=(-2)^6$.",
   "$(-2)^{-4}\\cdot(-2)^6=(-2)^{-4+6}=(-2)^2$."],
  resolucio=[r"$\left[(-2)^2\right]^3=(-2)^6$, i $(-2)^{-4}\cdot(-2)^6=(-2)^{2}=4$"],
  ex_text=E45)

Q("45b", 45, "b", B4, tipus="A",
  enunciat=r"$3^4\cdot\left[(-3)^2\right]^{-2}$",
  correcta=ev("3**4*((-3)**2)**-2"),
  distractors=[D(tex(ev("3**4*-(((-3)**2)**2)")), "EXPONENT_NEGATIU_SIGNE",
     "Has tractat $\\left[(-3)^2\\right]^{-2}$ com l'oposat de $\\left[(-3)^2\\right]^2$, "
     "en lloc de com el seu invers."),
   D(tex(ev("3**4*(-3)**(2+-2)")), "POTENCIA_POTENCIA_SUMADA",
     "Al claudàtor has sumat els exponents $2$ i $-2$ en lloc de multiplicar-los."),
   D(ev("((-3)**2)**-2"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el primer factor, $3^4$.")],
  pistes=["Potència d'una potència primer: $\\left[(-3)^2\\right]^{-2}=(-3)^{2\\cdot(-2)}=(-3)^{-4}$.",
   "$3^4\\cdot(-3)^{-4}$: com que $(-3)^{-4}=3^{-4}$ (exponent $-4$, parell), "
   "$3^4\\cdot 3^{-4}=3^0$."],
  resolucio=[r"$\left[(-3)^2\right]^{-2}=(-3)^{-4}=3^{-4}$, i $3^4\cdot 3^{-4}=3^{0}=1$"],
  ex_text=E45)

Q("45c", 45, "c", B4, tipus="A",
  enunciat=r"$(-8)^3\cdot 2^{-4}$",
  correcta=ev("(-8)**3*2**-4"),
  distractors=[D(tex(ev("-(2**4)*(-8)**3")), "EXPONENT_NEGATIU_SIGNE",
     "Has tractat $2^{-4}$ com $-(2^4)=-16$, en lloc de com l'invers, "
     "$\\dfrac{1}{16}$."),
   D(tex(ev("512*2**-4")), "PARITAT_EXPONENT",
     "$(-8)^3$ es queda negatiu: l'exponent $3$ és senar, així que el signe no "
     "desapareix."),
   DT(ev("(-8*2)**(3-4)"), "BASES_DIFERENTS_COMBINADES")],
  pistes=["$-8$ i $2$ són bases diferents: no es poden combinar amb la regla de les "
   "potències. Calcula cada potència per separat.",
   "$(-8)^3=-512$ (l'exponent $3$ és senar). $2^{-4}=\\dfrac1{16}$."],
  resolucio=["$(-8)^3=-512$ i $2^{-4}=\\dfrac1{16}$; $-512\\cdot\\dfrac1{16}=-32$"],
  ex_text=E45)

Q("45d", 45, "d", B4, tipus="A",
  enunciat=r"$(-2)^{-3}\cdot 2^{-3}$",
  correcta=ev("(-2)**-3*2**-3"),
  distractors=[D(tex(ev("-((-2)**3)*-(2**3)")), "EXPONENT_NEGATIU_SIGNE",
     "Has tractat els exponents negatius com un canvi de signe del valor, en "
     "lloc de com l'invers."),
   DT(ev("((-2)*2)**(-3-3)"), "BASES_DIFERENTS_COMBINADES"),
   D(ev("(-2)**-3"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el segon factor, $2^{-3}$.")],
  pistes=["$-2$ i $2$ són bases diferents: calcula cada potència per separat.",
   "$(-2)^{-3}=-\\dfrac18$ (l'exponent $3$ de dins és senar). $2^{-3}=\\dfrac18$."],
  resolucio=["$(-2)^{-3}=-\\dfrac18$ i $2^{-3}=\\dfrac18$; $-\\dfrac18\\cdot\\dfrac18=-\\dfrac1{64}$"],
  ex_text=E45)

Q("45e", 45, "e", B4, tipus="A",
  enunciat=r"$-2^{-3}\cdot\left(-2^{-4}\right)$",
  correcta=ev("-(2**-3)*-(2**-4)"),
  distractors=[D(tex(ev("-(2**-3)*(-2)**-4")), "MENYS_SENSE_PARENTESI",
     "Al segon factor, $-2^{-4}$ vol dir $-(2^{-4})$: la base és $2$, i el signe "
     "menys és apart, no forma part de la base."),
   D(tex(ev("-(2**3)*-(2**-4)")), "EXPONENT_NEGATIU_SIGNE",
     "Has tractat $2^{-3}$ com $2^3$, oblidant que un exponent negatiu vol dir "
     "l'invers."),
   D(ev("-(2**-3)"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el segon factor, $-2^{-4}$.")],
  pistes=["$-2^{-3}$ i $-2^{-4}$ volen dir $-(2^{-3})$ i $-(2^{-4})$: la base és $2$ als "
   "dos, amb un signe menys apart.",
   "$-(2^{-3})=-\\dfrac18$ i $-(2^{-4})=-\\dfrac1{16}$. El producte de dos "
   "negatius és positiu."],
  resolucio=[r"$-2^{-3}=-\dfrac18$ i $-2^{-4}=-\dfrac1{16}$; "
   r"$\left(-\dfrac18\right)\cdot\left(-\dfrac1{16}\right)=\dfrac1{128}$"],
  ex_text=E45)

Q("45f", 45, "f", B4, tipus="A",
  enunciat=r"$\left(-2^6\right)\cdot\left(-2^{-6}\right)$",
  correcta=ev("-(2**6)*-(2**-6)"),
  distractors=[D(tex(ev("(-2)**6*-(2**-6)")), "MENYS_SENSE_PARENTESI",
     "Al primer factor, $-2^6$ vol dir $-(2^6)$: la base és $2$, i el signe "
     "menys és apart, no forma part de la base."),
   D(tex(ev("-(2**6)*-(2**6)")), "EXPONENT_NEGATIU_SIGNE",
     "Has tractat $2^{-6}$ com $2^6$, oblidant que un exponent negatiu vol dir "
     "l'invers."),
   D(ev("-(2**6)"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el segon factor, $-2^{-6}$.")],
  pistes=["$-2^6$ i $-2^{-6}$ volen dir $-(2^6)$ i $-(2^{-6})$: la base és $2$ als dos.",
   "$-(2^6)=-64$ i $-(2^{-6})=-\\dfrac1{64}$. El producte de dos negatius és "
   "positiu."],
  resolucio=[r"$-2^6=-64$ i $-2^{-6}=-\dfrac1{64}$; $(-64)\cdot\left(-\dfrac1{64}\right)=1$"],
  ex_text=E45)

Q("45g", 45, "g", B4, tipus="A",
  enunciat=r"$(-3)^4\cdot\left(-3^4\right)$",
  correcta=ev("(-3)**4*-(3**4)"),
  distractors=[D(tex(ev("(-3)**4*(-3)**4")), "MENYS_SENSE_PARENTESI",
     "Al segon factor, $-3^4$ vol dir $-(3^4)$: la base és $3$, i el signe "
     "menys és apart. No és el mateix que $(-3)^4$."),
   D(ev("-(3**4)"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el primer factor, $(-3)^4$."),
   D(ev("(-3)**4"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el segon factor, $-3^4$.")],
  pistes=["$(-3)^4$ té la base $-3$ (amb parèntesi); $-3^4$ vol dir $-(3^4)$, base $3$ "
   "amb un signe menys apart.",
   "$(-3)^4=81$ (positiu, exponent parell). $-3^4=-81$ (negatiu)."],
  resolucio=["$(-3)^4=81$ i $-3^4=-81$; $81\\cdot(-81)=-6561$"],
  ex_text=E45)

Q("45h", 45, "h", B4, tipus="A",
  enunciat=r"$4^{-3}\cdot 2^{-2}$",
  correcta=ev("4**-3*2**-2"),
  distractors=[D(tex(ev("-(4**3)*-(2**2)")), "EXPONENT_NEGATIU_SIGNE",
     "Has tractat els exponents negatius com un canvi de signe del valor, en "
     "lloc de com l'invers."),
   DT(ev("(4*2)**(-3-2)"), "BASES_DIFERENTS_COMBINADES"),
   D(ev("4**-3"), "FACTOR_OBLIDAT",
     "T'has deixat pel camí el segon factor, $2^{-2}$.")],
  pistes=["$4$ i $2$ són bases diferents: calcula cada potència per separat.",
   "$4^{-3}=\\dfrac1{64}$. $2^{-2}=\\dfrac14$."],
  resolucio=["$4^{-3}=\\dfrac1{64}$ i $2^{-2}=\\dfrac14$; $\\dfrac1{64}\\cdot\\dfrac14=\\dfrac1{256}$"],
  ex_text=E45)


E46 = "Completa les igualtats."

Q("46a", 46, "a", B4, tipus="A",
  enunciat=r"$\left[(-5)^3\right]^{\square}:(-5)^7=(-5)^5$",
  correcta=4,
  distractors=[D("9", "POTENCIA_POTENCIA_SUMADA",
     "Has plantejat l'exponent del claudàtor com $3+\\square$ en lloc de "
     "$3\\cdot\\square$: en una potència d'una potència, els exponents es "
     "multipliquen."),
   D(tex(ev("5/3")), "FACTOR_OBLIDAT",
     "Has plantejat $3\\square=5$, oblidant restar-hi el $7$ del divisor."),
   D(tex(ev("2/3")), "ORDRE_RESTA",
     "Has plantejat l'equació a l'inrevés: és $3\\square-7=5$, no $7-5=3\\square$.")],
  pistes=["Potència d'una potència: l'exponent del claudàtor és $3\\cdot\\square$. "
   "Planteja l'equació dels exponents: $3\\square-7=5$.",
   "$3\\square=5+7=12$. Aïlla $\\square$: $\\square=12:3$."],
  resolucio=["$3\\square-7=5\\Rightarrow 3\\square=12\\Rightarrow \\square=4$"],
  ex_text=E46)

Q("46b", 46, "b", B4, tipus="A",
  enunciat=r"$(\square^2)^5\cdot\square^3=(-3)^{13}$",
  correcta=-3,
  distractors=[D("3", "PARITAT_EXPONENT",
     "Amb exponent senar, el signe de la base es conserva en el "
     "resultat: $3^{13}$ és positiu i $(-3)^{13}$ és negatiu, no són "
     "iguals. La base ha de ser $-3$."),
   D("-13", "BASE_EXPONENT_INTERCANVIATS",
     "Has confós l'exponent final, $13$, amb la base que falta."),
   D("13", "BASE_EXPONENT_INTERCANVIATS",
     "Has confós l'exponent final, $13$, amb la base que falta.")],
  pistes=["$(\\square^2)^5\\cdot\\square^3=\\square^{10}\\cdot\\square^3=\\square^{13}$.",
   "Ara compara $\\square^{13}$ amb $(-3)^{13}$: tenen el mateix exponent. "
   "Compte amb el signe: amb exponent senar, el signe de la base es "
   "conserva."],
  resolucio=["$(\\square^2)^5\\cdot\\square^3=\\square^{10+3}=\\square^{13}=(-3)^{13}\\Rightarrow"
   "\\square=-3$"],
  ex_text=E46)

Q("46c", 46, "c", B4, tipus="A",
  enunciat=r"$\left(7^3\right)^5:7^{\square}=1$",
  correcta=15,
  distractors=[D(0, "EXPONENT_ZERO",
     "Que el resultat sigui $1$ no vol dir que $\\square$ hagi de ser $0$: cal "
     "resoldre l'equació dels exponents."),
   D("3", "FACTOR_OBLIDAT",
     "Has ignorat l'exponent exterior del claudàtor, $5$: $(7^3)^5=7^{15}$, no "
     "$7^3$."),
   D("8", "POTENCIA_POTENCIA_SUMADA",
     "Has calculat l'exponent del claudàtor com $3+5=8$ en lloc de $3\\cdot 5=15$.")],
  pistes=["Potència d'una potència: calcula primer l'exponent de $(7^3)^5$ "
   "(els exponents es multipliquen).",
   "Fixa't que $1=7^0$. Dividir potències de la mateixa base resta els "
   "exponents: planteja l'equació que han de complir."],
  resolucio=["$(7^3)^5=7^{15}$; $15-\\square=0\\Rightarrow \\square=15$"],
  ex_text=E46)

Q("46d", 46, "d", B4, tipus="A",
  enunciat=r"$11^9\cdot\left(11^2\right)^3=11^{\square}$",
  correcta=15,
  distractors=[D("14", "POTENCIA_POTENCIA_SUMADA",
     "Has calculat l'exponent del claudàtor com $2+3=5$ en lloc de $2\\cdot 3=6$."),
   D("54", "EXPONENTS_MULTIPLICATS",
     "Has multiplicat $9$ pels $6$ del claudàtor en lloc de sumar-los."),
   D("6", "FACTOR_OBLIDAT",
     "T'has deixat pel camí el primer factor, $11^9$.")],
  pistes=["Potència d'una potència primer: $(11^2)^3=11^{2\\cdot 3}=11^6$.",
   "$11^9\\cdot 11^6=11^{9+6}$."],
  resolucio=["$(11^2)^3=11^6$; $11^9\\cdot 11^6=11^{9+6}=11^{15}\\Rightarrow \\square=15$"],
  ex_text=E46)


# =====================================================================
# NIVELL TRIVIAL (exercicis 321-324)
# =====================================================================
# Els dos blocs `negatiu` i `combinades` obrien directament amb tres
# factors i dues propietats a la vegada. Enlloc del full no es feia servir
# la definició d'exponent negatiu tota sola, ni una potència d'una potència
# tota sola, de manera que no hi havia cap manera de saber si el que falla
# és la definició o la combinació.

dificultats({
    321: 1,  # la definició a^-n = 1/a^n i prou
    322: 1,  # aïllar l'exponent quan la potència es reconeix de vista
    323: 1,  # (a^m)^n en un sol pas
    324: 1,  # un sol producte o un sol quocient de la mateixa base
})


E321 = "Escriu aquesta potència en forma de fracció."

Q("321a", 321, "a", B2, tipus="A",
  enunciat=r"$2^{-3}$",
  correcta=ev("2**-3"),
  distractors=[D("-8", "EXPONENT_NEGATIU_SIGNE",
     "El signe menys és de l'EXPONENT, no del resultat: $2^{-3}$ no és $-2^3$. "
     "Un exponent negatiu vol dir «l'invers», i l'invers de $8$ és $\\dfrac{1}{8}$."),
   D(ev("-1/8"), "SIGNE_FINAL",
     "La fracció és la bona, però el signe hi sobra: $2^{-3}=\\dfrac{1}{2^3}$, i "
     "tant el $1$ com el $2^3$ són positius."),
   D(ev("1/6"), "EXPONENT_COM_PRODUCTE",
     "Has multiplicat la base per l'exponent ($2\\cdot 3=6$). L'exponent diu "
     "quantes vegades es repeteix el factor: $2^3=2\\cdot 2\\cdot 2=8$.")],
  pistes=["Un exponent negatiu vol dir l'invers: $a^{-n}=\\dfrac{1}{a^{n}}$.",
   "Primer calcula $2^3$ i després posa-l'hi a sota d'un $1$."],
  resolucio=[r"$2^{-3}=\dfrac{1}{2^{3}}=\dfrac{1}{8}$"],
  ex_text=E321)

Q("321b", 321, "b", B2, tipus="A",
  enunciat=r"$5^{-1}$",
  correcta=ev("5**-1"),
  distractors=[D("-5", "EXPONENT_NEGATIU_SIGNE",
     "El menys és de l'exponent: $5^{-1}$ no és $-5$."),
   D("5", "FACTOR_INVERS_OBLIDAT",
     "Has calculat $5^1=5$ i has deixat de banda el signe de l'exponent, que "
     "és justament el que fa girar la fracció."),
   D(ev("1/25"), "EXPONENT_MULTIPLICAT",
     "L'exponent és $-1$, no $-2$: a sota hi va $5^1=5$, no $5^2=25$.")],
  pistes=["$a^{-1}$ és l'invers de $a$.",
   "$5^{-1}=\\dfrac{1}{5^{1}}$."],
  resolucio=[r"$5^{-1}=\dfrac{1}{5}$"],
  ex_text=E321)

Q("321c", 321, "c", B2, tipus="A",
  enunciat=r"$(-2)^{-2}$",
  correcta=ev("(-2)**-2"),
  distractors=[D(ev("-1/4"), "PARITAT_EXPONENT",
     "L'exponent $-2$ és PARELL, i una base negativa elevada a exponent parell "
     "dona positiu: $(-2)^2=+4$, i per tant $\\dfrac{1}{4}$."),
   D("-4", "EXPONENT_NEGATIU_SIGNE",
     "Has tractat el menys de l'exponent com si fos del resultat, i a sobre hi "
     "has perdut la fracció."),
   D("4", "FACTOR_INVERS_OBLIDAT",
     "Has calculat $(-2)^2=4$ i t'has deixat el signe de l'exponent, que és el "
     "que converteix el $4$ en $\\dfrac{1}{4}$.")],
  pistes=["Separa les dues coses: el signe de la BASE i el signe de l'EXPONENT.",
   "$(-2)^{-2}=\\dfrac{1}{(-2)^{2}}$, i $(-2)^2$ és positiu perquè l'exponent és parell."],
  resolucio=[r"$(-2)^{-2}=\dfrac{1}{(-2)^{2}}=\dfrac{1}{4}$"],
  ex_text=E321)

Q("321d", 321, "d", B2, tipus="A",
  enunciat=r"$10^{-2}$",
  correcta=ev("10**-2"),
  distractors=[D(r"$0{,}001$", "POTENCIA_10",
     "T'has desplaçat una xifra de més: $10^{-2}$ és $0{,}01$, amb dos zeros "
     "comptant el de davant de la coma. $0{,}001$ seria $10^{-3}$."),
   D("-100", "EXPONENT_NEGATIU_SIGNE",
     "El menys és de l'exponent, no del resultat."),
   D(ev("1/20"), "EXPONENT_COM_PRODUCTE",
     "Has multiplicat $10\\cdot 2$. A sota hi va $10^2=100$.")],
  pistes=["Un exponent negatiu vol dir l'invers: $a^{-n}=\\dfrac{1}{a^{n}}$.",
   "Aquí la base és $10$ i l'exponent, $-2$: a sota hi va $10^2$."],
  resolucio=[r"$10^{-2}=\dfrac{1}{10^{2}}=\dfrac{1}{100}=0{,}01$"],
  ex_text=E321)


E322 = "Troba el valor de $x$."

Q("322a", 322, "a", B2, tipus="A",
  enunciat=r"$2^x = 8$",
  correcta="$x=3$",
  distractors=[D("$x=4$", "BASE_EXPONENT_INTERCANVIATS",
     "Has buscat el número que MULTIPLICAT per $2$ fa $8$. Aquí $2$ no "
     "multiplica, es repeteix: $2\\cdot 2\\cdot 2=8$, o sigui tres vegades."),
   D("$x=2$", "BASE_MAL_TRIADA",
     "El $2$ és la base, no la resposta. La pregunta és quantes vegades s'ha "
     "de repetir."),
   D("$x=8$", "EQUACIO_EXPONENT_MULTIPLICAT",
     "Has copiat el resultat com a exponent. $2^8$ són $256$, no $8$.")],
  pistes=["Escriu $8$ com una potència de base $2$.",
   "$8=2\\cdot 2\\cdot 2=2^3$."],
  resolucio=[r"$8=2^{3}\Rightarrow 2^{x}=2^{3}\Rightarrow x=3$"],
  ex_text=E322)

Q("322b", 322, "b", B2, tipus="A",
  enunciat=r"$3^x = \dfrac{1}{9}$",
  correcta="$x=-2$",
  distractors=[D("$x=2$", "EXPONENT_NEGATIU_SIGNE",
     "Has trobat bé el $2$ (perquè $9=3^2$), però el resultat és $\\dfrac{1}{9}$ "
     "i no $9$: és l'INVERS, i això és el que posa el signe menys a l'exponent."),
   D("$x=-3$", "BASE_MAL_TRIADA",
     "$9$ és $3^2$, no $3^3$. $3^3$ serien $27$."),
   D(r"$x=\dfrac{1}{2}$", "OPERACIO_INVERSA",
     "La fracció és al RESULTAT, no a l'exponent: l'exponent és un enter "
     "negatiu.")],
  pistes=["Un resultat que és una fracció amb $1$ a dalt demana un exponent negatiu.",
   "$\\dfrac{1}{9}=\\dfrac{1}{3^{2}}=3^{-2}$."],
  resolucio=[r"$\dfrac{1}{9}=3^{-2}\Rightarrow x=-2$"],
  ex_text=E322)

Q("322c", 322, "c", B2, tipus="A",
  enunciat=r"$5^x = 1$",
  correcta="$x=0$",
  distractors=[D("$x=1$", "EXPONENT_ZERO",
     "Has llegit la regla al revés. $5^1=5$; el que val $1$ és $5^0$."),
   D("$x=5$", "BASE_EXPONENT_INTERCANVIATS",
     "Has repetit la base. $5^5$ són $3125$."),
   D("$x=-1$", "EXPONENT_NEGATIU_SIGNE",
     "$5^{-1}=\\dfrac{1}{5}$, que no és $1$.")],
  pistes=["Hi ha una potència que val $1$ sigui quina sigui la base.",
   "Qualsevol número diferent de zero elevat a $0$ val $1$."],
  resolucio=[r"$5^{0}=1\Rightarrow x=0$"],
  ex_text=E322)

Q("322d", 322, "d", B2, tipus="A",
  enunciat=r"$10^x = 1000$",
  correcta="$x=3$",
  distractors=[D("$x=100$", "POTENCIA_10",
     "Has donat un número, no l'exponent. La pregunta és quants zeros té "
     "$1000$: tres."),
   D("$x=4$", "EXPONENT_SENSE_DESPLACAR",
     "Has comptat les XIFRES de $1000$, que són quatre. L'exponent compta els "
     "ZEROS, que són tres."),
   D("$x=2$", "EXPONENT_SENSE_DESPLACAR",
     "$10^2=100$, que té dos zeros. $1000$ en té tres.")],
  pistes=["A les potències de $10$, l'exponent és el nombre de zeros.",
   "$1000$ té tres zeros."],
  resolucio=[r"$1000=10^{3}\Rightarrow x=3$"],
  ex_text=E322)


E323 = "Desenvolupa i escriu-ho com una sola potència."

Q("323a", 323, "a", B4, tipus="A",
  enunciat=r"$(2^3)^2$",
  correcta="$" + pot("2", 6) + "$",
  distractors=[D("$" + pot("2", 5) + "$", "POTENCIA_POTENCIA_SUMADA",
     "Has sumat els exponents ($3+2$). Als productes de la mateixa base se "
     "sumen; a una potència d'una potència es MULTIPLIQUEN, perquè $(2^3)^2$ "
     "vol dir $2^3\\cdot 2^3$."),
   D("$" + pot("2", 9) + "$", "EXPONENT_MULTIPLICAT",
     "Has multiplicat $3\\cdot 3$. L'exponent de fora és $2$, no $3$."),
   D("$" + pot("2", 8) + "$", "POTENCIA_APLICADA_MALAMENT",
     "Revisa quins dos números s'han de multiplicar: són el $3$ de dins i el "
     "$2$ de fora.")],
  pistes=["$(a^m)^n$: els exponents es multipliquen.",
   "$(2^3)^2$ vol dir $2^3\\cdot 2^3$: compta quants $2$ es multipliquen "
   "en total."],
  resolucio=[r"$(2^{3})^{2}=2^{3\cdot 2}=2^{6}$"],
  ex_text=E323)

Q("323b", 323, "b", B4, tipus="A",
  enunciat=r"$(5^2)^3$",
  correcta="$" + pot("5", 6) + "$",
  distractors=[D("$" + pot("5", 5) + "$", "POTENCIA_POTENCIA_SUMADA",
     "Has sumat $2+3$ en lloc de multiplicar."),
   D("$" + pot("5", 8) + "$", "EXPONENT_MULTIPLICAT",
     "Revisa la multiplicació: $2\\cdot 3=6$."),
   D("$" + pot("5", 9) + "$", "POTENCIA_APLICADA_MALAMENT",
     "Has elevat l'exponent de fora al quadrat en lloc de multiplicar-lo pel "
     "de dins.")],
  pistes=["Els exponents es multipliquen.",
   "$(5^2)^3$ vol dir $5^2\\cdot 5^2\\cdot 5^2$: compta quants $5$ es "
   "multipliquen en total."],
  resolucio=[r"$(5^{2})^{3}=5^{2\cdot 3}=5^{6}$"],
  ex_text=E323)

Q("323c", 323, "c", B4, tipus="A",
  enunciat=r"$\left[(-2)^3\right]^2$",
  correcta=ev("((-2)**3)**2"),
  distractors=[D("-64", "PARITAT_EXPONENT",
     "L'exponent final és $3\\cdot 2=6$, que és PARELL, i una base negativa "
     "elevada a exponent parell dona positiu."),
   D("-32", "POTENCIA_POTENCIA_SUMADA",
     "Has sumat els exponents ($3+2=5$) en lloc de multiplicar-los. Amb "
     "exponent $5$, que és senar, el signe surt negatiu i per això et dona "
     "$-32$."),
   D("36", "EXPONENT_COM_PRODUCTE",
     "Has multiplicat la base pels exponents. La base es repeteix, no es "
     "multiplica pels exponents.")],
  pistes=["Primer l'exponent: es multipliquen, $3\\cdot 2=6$.",
   "Amb l'exponent final decideix el signe: parell dona positiu."],
  resolucio=[r"$\left[(-2)^{3}\right]^{2}=(-2)^{3\cdot 2}=(-2)^{6}=64$"],
  ex_text=E323,
  nota_interna="Exponents 3 i 2 a posta: amb 2 i 2, sumar i multiplicar donen "
               "el mateix i el distractor POTENCIA_POTENCIA_SUMADA no "
               "detectaria res.")


E324 = "Fes les operacions i escriu-ho com una sola potència."

Q("324a", 324, "a", B4, tipus="A",
  enunciat=r"$3^2\cdot 3^4$",
  correcta="$" + pot("3", 6) + "$",
  distractors=[D("$" + pot("3", 8) + "$", "EXPONENTS_MULTIPLICATS",
     "Has multiplicat els exponents. En un PRODUCTE de la mateixa base se "
     "sumen: $3^2\\cdot 3^4$ són dos tresos i quatre tresos, sis en total."),
   D("$9^{6}$", "BASE_ALTERADA",
     "La base no es toca: es queda en $3$. Només es toquen els exponents."),
   D("$" + pot("3", 2) + "$", "EXPONENTS_RESTATS_PRODUCTE",
     "Els exponents es resten quan es DIVIDEIX, no quan es multiplica.")],
  pistes=["Producte de potències de la mateixa base: els exponents se sumen.",
   "$3^2\\cdot 3^4$ són dos tresos per quatre tresos: quants tresos hi ha "
   "en total? La base no canvia."],
  resolucio=[r"$3^{2}\cdot 3^{4}=3^{2+4}=3^{6}$"],
  ex_text=E324)

Q("324b", 324, "b", B4, tipus="A",
  enunciat=r"$2^7 : 2^4$",
  correcta="$" + pot("2", 3) + "$",
  distractors=[D("$" + pot("2", 11) + "$", "EXPONENTS_SUMATS_QUOCIENT",
     "Has sumat els exponents. En un QUOCIENT es resten: $7-4$."),
   D("$" + pot("2", 28) + "$", "EXPONENTS_MULTIPLICATS",
     "Els exponents només es multipliquen a una potència d'una potència."),
   D("$1^{3}$", "BASE_ALTERADA",
     "La base no es divideix: es queda en $2$. Només es resten els exponents.")],
  pistes=["Quocient de potències de la mateixa base: els exponents es resten.",
   "Dels set dosos de dalt, quatre se simplifiquen amb els quatre de baix. "
   "La base no canvia."],
  resolucio=[r"$2^{7}:2^{4}=2^{7-4}=2^{3}$"],
  ex_text=E324)


# =====================================================================
# NIVELL TRIVIAL (exercicis 344-345)
# =====================================================================
# «Càlcul de potències» obria amb productes que, a més de combinar els
# exponents, s'havien d'acabar calculant ($2^5\cdot2^3=256$): si l'alumne
# falla, potser és la propietat o potser és la multiplicació. «Verifica»
# obria amb una potència d'una potència sense dir si es comprovava res.
# Aquí, una sola propietat cada vegada i el resultat es deixa en potència.

dificultats({
    344: 1,  # producte de potències de la mateixa base, en forma de potència
    345: 1,  # cert o fals d'una sola propietat
})


E344 = ("Expressa aquest producte com una sola potència. Recorda: "
        r"$a^m\cdot a^n=a^{m+n}$.")

Q("344a", 344, "a", B1, tipus="A",
  enunciat=r"$2^3\cdot 2^4$",
  correcta=r"$2^{7}$",
  distractors=[DT(r"$2^{12}$", "EXPONENTS_MULTIPLICATS"),
   DT(r"$4^{7}$", "BASE_ALTERADA",
      extra="La base és $2$ als dos factors i es queda $2$."),
   DT(r"$2^{1}$", "EXPONENTS_RESTATS_PRODUCTE")],
  pistes=["Les dues potències tenen la mateixa base, $2$.",
   "Suma els exponents: $3+4$."],
  resolucio=[r"$2^3\cdot2^4=2^{3+4}=2^{7}$"],
  ex_text=E344)

Q("344b", 344, "b", B1, tipus="A",
  enunciat=r"$5^2\cdot 5^6$",
  correcta=r"$5^{8}$",
  distractors=[DT(r"$5^{12}$", "EXPONENTS_MULTIPLICATS"),
   DT(r"$25^{8}$", "BASE_ALTERADA",
      extra="La base és $5$ als dos factors i es queda $5$."),
   DT(r"$5^{4}$", "EXPONENTS_RESTATS_PRODUCTE")],
  pistes=["Les dues potències tenen la mateixa base, $5$.",
   "Suma els exponents: $2+6$."],
  resolucio=[r"$5^2\cdot5^6=5^{2+6}=5^{8}$"],
  ex_text=E344)


E345 = ("Digues si aquesta igualtat entre potències és certa o falsa, "
        "comprovant-la amb la propietat que hi correspon.")

Q("345a", 345, "a", B3, tipus="A",
  enunciat=r"$3^2\cdot 3^5=3^{7}$",
  correcta="Certa",
  distractors=[D(r"Falsa: és $3^{10}$", "EXPONENTS_MULTIPLICATS",
     "En un PRODUCTE de potències de la mateixa base els exponents se "
     "sumen: $2+5=7$. La igualtat és certa."),
   D(r"Falsa: és $9^{7}$", "BASE_ALTERADA",
     "La base no es multiplica: es queda $3$. La igualtat és certa."),
   D(r"Falsa: és $3^{3}$", "EXPONENTS_RESTATS_PRODUCTE",
     "Restar exponents és per DIVIDIR. Aquí es multiplica: $2+5=7$. La "
     "igualtat és certa.")],
  pistes=["És un producte de potències de la mateixa base.",
   "Els exponents se sumen: quant fa $2+5$?"],
  resolucio=[r"$3^2\cdot3^5=3^{2+5}=3^{7}$: la igualtat és certa."],
  ex_text=E345)

Q("345b", 345, "b", B3, tipus="A",
  enunciat=r"$\left(2^3\right)^2=2^{5}$",
  correcta=r"Falsa: és $2^{6}$",
  distractors=[D("Certa", "POTENCIA_POTENCIA_SUMADA",
     "Has sumat els exponents. En una potència d'una potència es "
     "MULTIPLIQUEN: $3\\cdot2=6$, no $3+2=5$."),
   D(r"Falsa: és $2^{9}$", "POTENCIA_APLICADA_MALAMENT",
     "Has elevat l'exponent al quadrat, $3^2=9$. Els exponents es "
     "multipliquen: $3\\cdot2=6$."),
   D(r"Falsa: és $4^{5}$", "BASE_ALTERADA",
     "La base no canvia: es queda $2$. I els exponents es multipliquen.")],
  pistes=["És una potència elevada a una altra potència.",
   "Els exponents es multipliquen: quant fa $3\\cdot2$?"],
  resolucio=[r"$\left(2^3\right)^2=2^{3\cdot2}=2^{6}$, no $2^{5}$: la igualtat és falsa."],
  ex_text=E345)
