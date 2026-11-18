#!/usr/bin/env python3
"""
Compila il template ufficiale Kahoot (assets/KahootQuizTemplate.xlsx) con le domande di un JSON.

Uso:  python build_kahoot.py domande.json output.xlsx

Formato del JSON (lista di oggetti):
[
  {"domanda": "Testo (max 120 caratteri)",
   "risposte": ["A", "B", "C", "D"],      # esattamente 4, max 75 caratteri ciascuna
   "corretta": 2,                          # posizione 1-4: una sola corretta
   "tempo": 20}                            # 5, 10, 20, 30, 60, 90, 120, 240 (default 20)
]

Lo script si ferma con un errore se una regola di Kahoot non è rispettata,
così il file prodotto si importa sempre senza problemi.
"""
import json, sys, os
from collections import Counter
from openpyxl import load_workbook

TEMPLATE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "KahootQuizTemplate.xlsx")
PRIMA_RIGA, ULTIMA_RIGA = 9, 108           # righe disponibili nel template
TEMPI = {5, 10, 20, 30, 60, 90, 120, 240}
MAX_DOMANDA, MAX_RISPOSTA = 120, 75
NUMERO_ATTESO = 50


def valida(domande):
    errori, avvisi = [], []
    if len(domande) != NUMERO_ATTESO:
        errori.append(f"Le domande sono {len(domande)}, ne servono esattamente {NUMERO_ATTESO}.")
    if len(domande) > ULTIMA_RIGA - PRIMA_RIGA + 1:
        errori.append("Troppe domande per il template (max 100).")
    viste = set()
    for i, q in enumerate(domande, 1):
        d = str(q.get("domanda", "")).strip()
        r = [str(x).strip() for x in q.get("risposte", [])]
        c = q.get("corretta")
        t = q.get("tempo", 20)
        if not d:
            errori.append(f"#{i}: domanda vuota.")
        if len(d) > MAX_DOMANDA:
            errori.append(f"#{i}: domanda di {len(d)} caratteri (max {MAX_DOMANDA}): {d[:60]}...")
        if d.lower() in viste:
            errori.append(f"#{i}: domanda duplicata.")
        viste.add(d.lower())
        if len(r) != 4:
            errori.append(f"#{i}: servono esattamente 4 risposte (regola di Patrick; trovate {len(r)}).")
        for j, a in enumerate(r, 1):
            if not a:
                errori.append(f"#{i}: risposta {j} vuota.")
            if len(a) > MAX_RISPOSTA:
                errori.append(f"#{i}: risposta {j} di {len(a)} caratteri (max {MAX_RISPOSTA}).")
        if len(set(a.lower() for a in r)) != len(r):
            errori.append(f"#{i}: risposte ripetute.")
        corrette = c if isinstance(c, list) else [c]
        if not corrette or any(not isinstance(x, int) or not 1 <= x <= len(r) for x in corrette):
            errori.append(f"#{i}: 'corretta' deve indicare posizioni tra 1 e {len(r)}.")
        if isinstance(c, list) and len(c) > 1:
            errori.append(f"#{i}: una sola risposta corretta (regola di Patrick).")
        if t not in TEMPI:
            errori.append(f"#{i}: tempo {t} non ammesso (valori: {sorted(TEMPI)}).")
    # distribuzione della risposta corretta: evita che sia quasi sempre nella stessa posizione
    pos = Counter(q["corretta"] for q in domande if isinstance(q.get("corretta"), int))
    if domande and pos and max(pos.values()) > 0.4 * len(domande):
        avvisi.append(f"Risposte corrette sbilanciate per posizione: {dict(sorted(pos.items()))}. Rimescolale.")
    return errori, avvisi, pos


def main():
    if len(sys.argv) != 3:
        print(__doc__)
        sys.exit(1)
    domande = json.load(open(sys.argv[1], encoding="utf-8"))
    errori, avvisi, pos = valida(domande)
    if errori:
        print("ERRORI (file NON generato):")
        for e in errori:
            print(" -", e)
        sys.exit(1)

    wb = load_workbook(TEMPLATE)
    ws = wb.active
    for riga in range(PRIMA_RIGA, ULTIMA_RIGA + 1):          # ripulisce l'esempio del template
        for col in "BCDEFGH":
            ws[f"{col}{riga}"].value = None
    for i, q in enumerate(domande):
        riga = PRIMA_RIGA + i
        r = [str(x).strip() for x in q["risposte"]] + [None] * (4 - len(q["risposte"]))
        ws[f"B{riga}"] = str(q["domanda"]).strip()
        for col, val in zip("CDEF", r):
            ws[f"{col}{riga}"] = val
        ws[f"G{riga}"] = q.get("tempo", 20)
        c = q["corretta"]
        ws[f"H{riga}"] = ",".join(map(str, c)) if isinstance(c, list) else c
    wb.save(sys.argv[2])
    print(f"OK: {sys.argv[2]} ({len(domande)} domande). Posizione risposte corrette: {dict(sorted(pos.items()))}")
    for a in avvisi:
        print("AVVISO:", a)


if __name__ == "__main__":
    main()
