#!/usr/bin/env python3
"""
Didaktik-Check: prüft Unterrichtsmaterial (Markdown) gegen eine feste Checkliste.

Warum ein Programm? Es ist die unabhängige Prüfinstanz aus Sitzung 2 (Prompt-Art „Loop“):
Es prüft Form und Vollständigkeit immer gleich, egal wie überzeugt das Sprachmodell von seinem Text ist.
Es prüft NICHT, ob der Inhalt fachlich stimmt. Das bleibt Aufgabe der Lehrkraft.

Aufruf (im Ordner werkstatt):
  python3 tools/didaktik_check.py material/et-1a/lf2-schutzleiter/arbeitsblatt-schutzleiter.md
  python3 tools/didaktik_check.py --json DATEI          maschinenlesbar
  python3 tools/didaktik_check.py --niveau B1 DATEI     Sprachniveau vorgeben (sonst aus dem Kopf)
  python3 tools/didaktik_check.py --hook                als PostToolUse-Hook (liest das Hook-JSON von stdin)

Exit-Code: 0 = keine Muss-Mängel · 1 = Muss-Mängel · im Hook-Modus 2 = Muss-Mängel, Bericht geht an den Agenten.
Nur Python-Standardbibliothek. Lizenz: MIT. Browser-Nachbau mit denselben Regeln: assets/didaktik-check.js der Website.
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path

# ------------------------------------------------------------------ Einstellungen (anpassbar)
# Operatoren nach Anforderungsbereichen (AFB). Listen unterscheiden sich nach Land und Fach: hier anpassen.
OPERATOREN = {
    1: "nennen nenne nenn angeben gib geben aufzählen zähle zählen benennen benenne beschreiben beschreibe "
       "wiedergeben skizzieren skizziere zeichnen zeichne kennzeichnen kennzeichne beschriften beschrifte "
       "markieren markiere notieren notiere zusammenfassen fasse fassen",
    2: "erklären erkläre erläutern erläutere berechnen berechne bestimmen bestimme ermitteln ermittle "
       "vergleichen vergleiche zuordnen ordne ordnen messen miss prüfen prüfe untersuchen untersuche "
       "auswerten werte werten anwenden wende wenden darstellen stelle stellen analysieren analysiere "
       "unterscheiden unterscheide einschätzen schätze schätzen",
    3: "beurteilen beurteile bewerten bewerte begründen begründe entscheiden entscheide entwickeln entwickle "
       "entwerfen entwirf planen plane gestalten gestalte diskutieren diskutiere erörtern erörtere "
       "optimieren optimiere",
}
OP = {w: afb for afb, worte in OPERATOREN.items() for w in worte.split()}

# Wörter, bei denen ein Abschnitt „## Sicherheit“ erwartet wird
SICHERHEIT = re.compile(
    r"spannung|strom|säure|saeure|elektrolyt|batterie|akku|löt|loet|hochvolt|knallgas|kurzschluss|"
    r"chemikali|gefahrstoff|laser|maschine|\bheiß(?:e|er|es)?\b|\bbrand\b|brandgefahr", re.I)
NORM = re.compile(r"\b(?:DIN(?:\s+(?:EN|VDE|ISO|IEC))*|VDE|EN|ISO|IEC|DGUV(?:\s+(?:Vorschrift|Regel|Information))?|"
                  r"ASR|TRGS|TRBS)\s+[A-Z]?\s?\d[\w\-–./:]*")
EMAIL = re.compile(r"[\w.+-]+@[\w-]+\.[\w.]+")
TELEFON = re.compile(r"\b(?:tel\.?|telefon|handy|mobil)\s*[:.]?\s*[+\d]", re.I)
PERSONENBEZUG = re.compile(r"klassenliste|notenliste|fehlzeiten|förderplan|foerderplan", re.I)
PLATZHALTER = re.compile(r"\bTODO\b|\bXXX\b|lorem ipsum|\[\.\.\.\]|\[…\]|«[^»\n]{0,40}»", re.I)
WORT = re.compile(r"[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*")
ZEIT = re.compile(r"\((?:ca\.\s*)?(\d{1,3})\s*Min", re.I)
ABKUERZUNGEN = ["z. B.", "z.B.", "d. h.", "d.h.", "u. a.", "u.a.", "ca.", "bzw.", "Min.", "Nr.", "usw.",
                "evtl.", "ggf.", "inkl.", "vgl.", "max.", "mind.", "Abb.", "Tab.", "bzgl.", "u. U.", "o. Ä."]
NIEDRIG = {"A1", "A2", "B1"}          # Sprachniveaus mit strengeren Grenzen

STUFEN = ("muss", "soll", "hinweis", "ok")
SYMBOL = {"muss": "✘ MUSS   ", "soll": "⚠ SOLL   ", "hinweis": "ℹ HINWEIS", "ok": "✔ OK     "}


# ------------------------------------------------------------------ Hilfsfunktionen
def lies_kopf(text: str) -> tuple[dict, str]:
    """Trennt den YAML-Kopf (--- … ---) vom Inhalt. Liest nur einfache Zeilen „schlüssel: wert“."""
    kopf: dict = {}
    if text.startswith("---"):
        zeilen = text.split("\n")
        for i in range(1, len(zeilen)):
            if zeilen[i].strip() == "---":
                for z in zeilen[1:i]:
                    if ":" in z and not z.lstrip().startswith("#"):
                        k, v = z.split(":", 1)
                        kopf[k.strip().lower()] = re.sub(r"\s+#.*$", "", v).strip().strip("\"'")
                return kopf, "\n".join(zeilen[i + 1:])
    return kopf, text


def zeilen_mit_abschnitt(inhalt: str):
    """(Überschrift des Abschnitts, Zeile, ist_überschrift) für jede Zeile außerhalb von Codeblöcken."""
    h, code = "", False
    for z in inhalt.split("\n"):
        if z.strip().startswith("```"):
            code = not code
            continue
        if code:
            continue
        m = re.match(r"^#{1,6}\s+(.*)", z)
        if m:
            h = m.group(1).strip()
            yield h, z, True
        else:
            yield h, z, False


def finde_aufgaben(inhalt: str) -> list[dict]:
    """Nummerierte Aufgaben (1. …) unter einer Überschrift mit „Aufgabe“ oder Überschriften „Aufgabe 3“.
    Gibt es keine solche Überschrift, zählen nummerierte Punkte außerhalb von Sicherheit, Lösung, Wortliste usw."""
    zeilen = list(zeilen_mit_abschnitt(inhalt))
    nicht = re.compile(r"sicherheit|lösung|loesung|quelle|lizenz|material|info|wortliste|glossar|hinweis|verlauf", re.I)

    def sammeln(passt) -> list[dict]:
        liste: list[dict] = []
        aktuell, vorher_leer, kopf_aufgabe = None, True, False
        for h, z, ist_h in zeilen:
            if ist_h:
                m = re.match(r"aufgabe\s*(\d+)\s*[:.)]?\s*(.*)", h, re.I)
                kopf_aufgabe = bool(m) and passt(h)
                aktuell = {"nr": int(m.group(1)), "text": m.group(2)} if kopf_aufgabe else None
                if aktuell:
                    liste.append(aktuell)
                vorher_leer = True
                continue
            if not z.strip():
                vorher_leer = True
                continue
            m = re.match(r"^\s{0,3}(\d{1,2})[.)]\s+(.*)", z)
            if m and passt(h) and not kopf_aufgabe:
                aktuell = {"nr": int(m.group(1)), "text": m.group(2).strip()}
                liste.append(aktuell)
            elif aktuell is not None and (kopf_aufgabe or z.startswith(("  ", "\t"))
                                          or (not vorher_leer and not re.match(r"^\s*([-*+|>]|\d+[.)])", z))):
                aktuell["text"] += " " + z.strip()
            else:
                aktuell = None
            vorher_leer = False
        return liste

    liste = sammeln(lambda h: bool(re.search(r"aufgabe", h, re.I)))
    return liste or sammeln(lambda h: not nicht.search(h))


def operator(text: str) -> int | None:
    for w in WORT.findall(text.lower()):
        if w in OP:
            return OP[w]
    return None


def lesetext_bloecke(inhalt: str) -> list[str]:
    """Absätze und Listenpunkte als Blöcke; ohne Überschriften, Tabellen, Zitate, Code und Lösungsabschnitte."""
    bloecke, absatz = [], []
    for h, z, ist_h in zeilen_mit_abschnitt(inhalt):
        s = z.strip()
        listenpunkt = re.match(r"^\s*(\d+[.)]|[-*+])\s+", z)
        if ist_h or not s or s.startswith(("|", ">")) or re.search(r"lösung|loesung", h, re.I) or listenpunkt:
            if absatz:
                bloecke.append(" ".join(absatz))
                absatz = []
            if listenpunkt and not re.search(r"lösung|loesung", h, re.I):
                absatz = [z[listenpunkt.end():].strip()]
            continue
        absatz.append(s)
    if absatz:
        bloecke.append(" ".join(absatz))
    return bloecke


def saetze(bloecke: list[str]) -> list[list[str]]:
    ergebnis = []
    for b in bloecke:
        b = ZEIT.sub("", b)
        b = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", b).replace("**", "").replace("`", "")
        for a in ABKUERZUNGEN:
            b = b.replace(a, a.replace(".", ""))
        for s in re.split(r"(?<=[.!?])\s+", b):
            worte = WORT.findall(s)
            if worte:
                ergebnis.append(worte)
    return ergebnis


def typ_aus_name(name: str) -> str:
    n = name.lower()
    if "loesung" in n or "lösung" in n:
        return "loesung"
    if "arbeitsblatt" in n:
        return "arbeitsblatt"
    if "verlauf" in n:
        return "stundenverlauf"
    return "info"


def loesung_daneben(pfad: Path | None) -> bool:
    if not pfad:
        return False
    stamm = pfad.stem
    basis = re.sub(r"\.(basis|standard|plus)$", "", stamm)
    namen = {f"{stamm}-loesung.md", f"{stamm}.loesung.md", f"{basis}-loesung.md", f"{basis}.loesung.md"}
    return any((pfad.parent / n).exists() for n in namen)


# ------------------------------------------------------------------ Prüfung
def pruefe(text: str, pfad: Path | None = None, niveau: str | None = None) -> dict:
    kopf, inhalt = lies_kopf(text.replace("\r\n", "\n"))
    typ = (kopf.get("typ") or typ_aus_name(pfad.name if pfad else "arbeitsblatt")).lower()
    voll = typ == "arbeitsblatt"
    unterricht = typ in ("arbeitsblatt", "stundenverlauf")
    niveau = (niveau or kopf.get("sprachniveau") or "").upper()[:2]
    b: list[dict] = []

    def befund(id_, stufe, text_):
        b.append({"id": id_, "stufe": stufe, "text": text_})

    # Titel
    erste = next((z for z in inhalt.split("\n") if z.strip()), "")
    befund("titel", "ok" if erste.startswith("# ") else "muss",
           "Titel vorhanden." if erste.startswith("# ") else "Kein Titel: Die erste Zeile sollte „# Titel“ sein.")

    # Kopf
    if unterricht:
        lz = kopf.get("lernziel", "")
        if not lz:
            befund("kopf-lernziel", "muss", "Kein Lernziel im Kopf (lernziel: Die Lernenden können …).")
        elif operator(lz) is None:
            befund("lernziel-operator", "soll", f"Lernziel ohne erkennbaren Operator: „{lz[:70]}“ – beobachtbar formulieren (nennen, erklären, beurteilen …).")
        else:
            befund("kopf-lernziel", "ok", "Lernziel mit Operator.")
        for k, name in (("zielgruppe", "Zielgruppe"), ("dauer", "Dauer")):
            if not kopf.get(k):
                befund(f"kopf-{k}", "soll", f"{name} fehlt im Kopf ({k}: …).")

    dauer = None
    if kopf.get("dauer"):
        m = re.search(r"\d+", kopf["dauer"])
        dauer = int(m.group()) if m else None

    # Aufgaben, Operatoren, Zeit
    aufgaben = finde_aufgaben(inhalt)
    afb = {1: 0, 2: 0, 3: 0}
    ohne_op, zeiten = [], []
    for a in aufgaben:
        o = operator(a["text"])
        if o:
            afb[o] += 1
        else:
            ohne_op.append(str(a["nr"]))
        m = ZEIT.search(a["text"])
        if m:
            zeiten.append(int(m.group(1)))
    if voll:
        if not aufgaben:
            befund("aufgaben", "muss", "Keine nummerierten Aufgaben gefunden.")
        else:
            befund("aufgaben", "ok", f"{len(aufgaben)} Aufgaben · AFB I: {afb[1]}, II: {afb[2]}, III: {afb[3]}.")
            if ohne_op:
                befund("operatoren", "soll", f"Aufgabe {', '.join(ohne_op)}: kein Operator erkennbar (z. B. nennen, erklären, beurteilen).")
            if len(aufgaben) >= 3 and afb[2] + afb[3] == 0:
                befund("afb", "soll", "Nur Aufgaben im AFB I (Wiedergeben): mindestens eine Aufgabe zum Anwenden oder Beurteilen ergänzen.")
            elif len(aufgaben) >= 3 and afb[3] == 0:
                befund("afb", "hinweis", "Keine Aufgabe im AFB III (beurteilen, begründen, entwickeln).")
        summe = sum(zeiten)
        if aufgaben and not zeiten:
            befund("zeit", "hinweis", "Keine Zeitangaben bei den Aufgaben, z. B. „(10 Min.)“.")
        elif zeiten and dauer and summe > dauer:
            befund("zeit", "muss", f"Zeitbudget überschritten: Aufgaben {summe} Min., Dauer {dauer} Min.")
        elif zeiten and dauer:
            befund("zeit", "ok", f"Zeit: {summe} von {dauer} Min. verplant.")
        elif zeiten:
            befund("zeit", "hinweis", f"Aufgaben zusammen {summe} Min., aber keine Dauer im Kopf.")

    # Sprache
    s = saetze(lesetext_bloecke(inhalt))
    worte = sum(len(x) for x in s)
    lix = None
    lang15 = [x for x in s if len(x) > 15]
    lang20 = [x for x in s if len(x) > 20]
    if worte >= 30:
        lange_worte = sum(1 for x in s for w in x if len(w.replace("-", "")) > 6)
        lix = round(worte / len(s) + 100 * lange_worte / worte, 1)
        einfach = niveau in NIEDRIG
        grenze_lix, grenze_satz = (50, 20) if einfach else (60, 25)
        zu_lang = [x for x in s if len(x) > grenze_satz]
        if zu_lang:
            bsp = " ".join(zu_lang[0][:9]) + " …"
            befund("sprache-saetze", "soll" if einfach else "hinweis",
                   f"{len(zu_lang)} Satz/Sätze mit mehr als {grenze_satz} Wörtern"
                   f"{' (Sprachniveau ' + niveau + ')' if einfach else ''}. Beispiel: „{bsp}“")
        elif einfach and lang15:
            befund("sprache-saetze", "hinweis", f"{len(lang15)} Satz/Sätze mit 16–20 Wörtern: für {niveau} eher kürzen.")
        if lix > grenze_lix:
            befund("sprache-lix", "soll" if einfach else "hinweis",
                   f"Lesbarkeitsindex LIX {lix} (Richtwert für {'B1' if einfach else 'Fachtexte'}: höchstens {grenze_lix}). Kürzere Sätze, Fachbegriffe erklären.")
        else:
            befund("sprache-lix", "ok", f"Lesbarkeitsindex LIX {lix} (Richtwert höchstens {grenze_lix}).")

    # Sicherheit
    if unterricht:
        treffer = []
        for w in WORT.findall(inhalt):
            if SICHERHEIT.search(w) and w.lower() not in (t.lower() for t in treffer):
                treffer.append(w)
        hat_abschnitt = any(ist_h and re.search(r"sicherheit", h, re.I) for h, _, ist_h in zeilen_mit_abschnitt(inhalt))
        if treffer and not hat_abschnitt:
            befund("sicherheit", "muss", f"Abschnitt „## Sicherheit“ fehlt – der Text behandelt {', '.join(treffer[:3])}.")
        elif treffer:
            befund("sicherheit", "ok", "Abschnitt Sicherheit vorhanden.")

    # Normen und Vorschriften
    normen = []
    for z in inhalt.split("\n"):
        if "geprüft" in z.lower():
            continue
        for m in NORM.finditer(z):
            n = m.group(0).rstrip(".,;:–-")
            if n not in normen:
                normen.append(n)
    for n in normen[:5]:
        befund("norm", "hinweis", f"Norm/Vorschrift prüfen: „{n}“ – gibt es sie, ist der Ausgabestand aktuell? Danach „(geprüft)“ dahinterschreiben.")
    if len(normen) > 5:
        befund("norm", "hinweis", f"… und {len(normen) - 5} weitere Normen/Vorschriften prüfen.")

    # Lösung
    if voll:
        hat = any(ist_h and re.search(r"lösung|loesung", h, re.I) for h, _, ist_h in zeilen_mit_abschnitt(inhalt))
        if hat or loesung_daneben(pfad):
            befund("loesung", "ok", "Lösung vorhanden.")
        else:
            befund("loesung", "soll", "Keine Lösung gefunden (Abschnitt „## Lösung“ oder Datei …-loesung.md).")

    # Lizenz und KI-Kennzeichnung
    if kopf.get("lizenz") or re.search(r"Lizenz:|\bCC[ -]?(BY|0)\b|gemeinfrei", inhalt):
        befund("lizenz", "ok", "Lizenzangabe vorhanden.")
    else:
        befund("lizenz", "soll" if unterricht else "hinweis", "Keine Lizenzangabe (lizenz: …), z. B. CC BY 4.0.")
    if kopf.get("ki") or re.search(r"KI-Entwurf|mit KI|KI-gestützt|KI-generiert|ohne KI", inhalt, re.I):
        befund("ki", "ok", "KI-Anteil gekennzeichnet.")
    else:
        befund("ki", "muss" if unterricht else "soll", "KI-Anteil nicht gekennzeichnet (ki: KI-Entwurf, fachlich geprüft … oder ki: ohne KI).")

    # Datenschutz und Platzhalter
    if EMAIL.search(text) or TELEFON.search(text):
        befund("datenschutz", "muss", "E-Mail-Adresse oder Telefonnummer gefunden: keine personenbezogenen Daten in Material.")
    if PERSONENBEZUG.search(text):
        befund("datenschutz", "hinweis", "Begriff deutet auf personenbezogene Daten hin (Klassenliste, Fehlzeiten …): prüfen.")
    if PLATZHALTER.search(inhalt):
        befund("platzhalter", "muss", f"Platzhalter gefunden („{PLATZHALTER.search(inhalt).group(0)}“): Material ist noch nicht fertig.")

    b.sort(key=lambda x: STUFEN.index(x["stufe"]))
    zahl = {st: sum(1 for x in b if x["stufe"] == st) for st in STUFEN}
    return {
        "datei": str(pfad) if pfad else None, "typ": typ, "kopf": kopf, "befunde": b,
        "kennzahlen": {"aufgaben": len(aufgaben), "afb": afb, "zeit_summe": sum(zeiten), "dauer": dauer,
                       "saetze": len(s), "worte": worte, "lix": lix, "saetze_ueber_20": len(lang20),
                       "sprachniveau": niveau or None},
        "muss": zahl["muss"], "soll": zahl["soll"], "hinweis": zahl["hinweis"],
    }


def pruefe_datei(pfad: Path, niveau: str | None = None) -> dict:
    return pruefe(pfad.read_text(encoding="utf-8"), pfad, niveau)


def bericht(erg: dict, kurz: bool = False) -> str:
    k = erg["kopf"]
    zeilen = [f"Didaktik-Check · {erg['datei'] or 'Text'}"]
    if not kurz:
        meta = [f"Typ: {erg['typ']}"] + [f"{n}: {k[x]}" for x, n in
                                         (("zielgruppe", "Zielgruppe"), ("dauer", "Dauer"), ("sprachniveau", "Sprachniveau")) if k.get(x)]
        zeilen += [" · ".join(meta), ""]
    for x in erg["befunde"]:
        if kurz and x["stufe"] == "ok":
            continue
        zeilen.append(f"{SYMBOL[x['stufe']]} {x['text']}")
    zeilen.append("")
    zeilen.append(f"Ergebnis: {erg['muss']} Muss-Mängel, {erg['soll']} Soll-Hinweise, {erg['hinweis']} Hinweise"
                  + (" → nachbessern." if erg["muss"] else " → keine Muss-Mängel."))
    zeilen.append("Fachliche Richtigkeit prüft das Programm nicht. Das bleibt Aufgabe der Lehrkraft.")
    return "\n".join(zeilen)


# ------------------------------------------------------------------ Hook-Modus
def hook() -> int:
    """PostToolUse: nach Write/Edit einer Datei in material/ prüfen. Muss-Mängel → Exit 2 (stderr geht an den Agenten)."""
    try:
        data = json.load(sys.stdin)
    except (json.JSONDecodeError, ValueError):
        return 0
    pfad = (data.get("tool_input") or {}).get("file_path") or ""
    wurzel = Path(os.environ.get("CLAUDE_PROJECT_DIR") or data.get("cwd") or ".").resolve()
    p = Path(pfad)
    p = (p if p.is_absolute() else wurzel / p).resolve()
    try:
        rel = p.relative_to(wurzel)
    except ValueError:
        return 0
    if not rel.parts or rel.parts[0] != "material" or p.suffix.lower() != ".md" or not p.exists():
        return 0
    erg = pruefe_datei(p)
    erg["datei"] = rel.as_posix()
    if erg["muss"]:
        print(bericht(erg, kurz=True) + "\nBitte die Muss-Mängel beheben und die Datei erneut speichern.", file=sys.stderr)
        return 2
    rest = [x for x in erg["befunde"] if x["stufe"] in ("soll", "hinweis")]
    if rest:
        text = f"Didaktik-Check {rel.as_posix()}: keine Muss-Mängel. Bitte beachten: " + \
               " | ".join(f"{x['stufe'].upper()}: {x['text']}" for x in rest)
        print(json.dumps({"hookSpecificOutput": {"hookEventName": "PostToolUse", "additionalContext": text}}, ensure_ascii=False))
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Didaktik-Check für Unterrichtsmaterial (Markdown).")
    ap.add_argument("dateien", nargs="*", help="Markdown-Dateien")
    ap.add_argument("--json", action="store_true", help="Ergebnis als JSON ausgeben")
    ap.add_argument("--niveau", help="Sprachniveau vorgeben, z. B. B1")
    ap.add_argument("--hook", action="store_true", help="als Claude-Code-Hook laufen (stdin = Hook-JSON)")
    a = ap.parse_args()
    if a.hook:
        return hook()
    if not a.dateien:
        ap.error("mindestens eine Datei angeben")
    ergebnisse = [pruefe_datei(Path(d), a.niveau) for d in a.dateien]
    if a.json:
        print(json.dumps(ergebnisse if len(ergebnisse) > 1 else ergebnisse[0], ensure_ascii=False, indent=2))
    else:
        print("\n\n".join(bericht(e) for e in ergebnisse))
    return 1 if any(e["muss"] for e in ergebnisse) else 0


if __name__ == "__main__":
    sys.exit(main())
