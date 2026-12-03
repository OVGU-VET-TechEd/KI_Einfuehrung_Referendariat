#!/usr/bin/env python3
"""
Materialpflege: Wochenbericht über alle Materialien. Ändert keine Materialdatei.

Prüft jede Markdown-Datei in material/ auf
  - Lizenzangabe und vollständige Quellenangaben (TULLU: Titel, Urheber, Lizenz, Link, Ursprungsort),
  - KI-Kennzeichnung,
  - Links (ohne --online nur auflisten, mit --online Erreichbarkeit prüfen),
  - Normen und Vorschriften ohne Prüfvermerk,
  - Stand älter als 12 Monate,
  - Muss-Mängel aus dem Didaktik-Check.

Aufruf (im Ordner werkstatt):
  python3 tools/materialpflege.py              Bericht nach berichte/materialpflege-JJJJ-MM-TT.md
  python3 tools/materialpflege.py --online     zusätzlich Links aufrufen
  python3 tools/materialpflege.py --stdout     Bericht nur ausgeben, nicht speichern
Nur Python-Standardbibliothek. Lizenz: MIT.
"""
from __future__ import annotations

import argparse
import re
import sys
import urllib.error
import urllib.request
from datetime import date, datetime
from pathlib import Path
from urllib.parse import quote, urlsplit, urlunsplit

sys.path.insert(0, str(Path(__file__).resolve().parent))
import didaktik_check as dc  # noqa: E402

URL = re.compile(r"https?://[^\s)>\]\"']+")
LIZENZ = re.compile(r"\bCC[ -]?(BY|0)\b|Lizenz|gemeinfrei|public domain", re.I)


def ascii_url(url: str) -> str:
    """Umlaute in Domain und Pfad kodieren (z. B. …/wiki/Weichlöten), sonst scheitert der Abruf."""
    t = urlsplit(url)
    host = t.netloc
    if not host.isascii():
        host = ":".join([host.split(":")[0].encode("idna").decode("ascii")] + host.split(":")[1:])
    return urlunsplit((t.scheme, host, quote(t.path, safe="/%:@!$&'()*+,;=-._~"),
                       quote(t.query, safe="=&%+"), quote(t.fragment, safe="")))


def link_status(url: str, cache: dict) -> str:
    if url in cache:
        return cache[url]
    status = "?"
    for methode in ("HEAD", "GET"):
        try:
            req = urllib.request.Request(ascii_url(url), method=methode, headers={"User-Agent": "Materialpflege-Check/1.0"})
            with urllib.request.urlopen(req, timeout=8) as r:
                status = str(r.status)
                break
        except urllib.error.HTTPError as e:
            status = str(e.code)
            if e.code not in (403, 405):
                break
        except (urllib.error.URLError, TimeoutError, OSError):
            status = "nicht erreichbar"
            break
        except (ValueError, UnicodeError):
            status = "ungültige Adresse"
            break
    cache[url] = status
    return status


def pruefe_datei(p: Path, online: bool, cache: dict) -> dict:
    text = p.read_text(encoding="utf-8")
    kopf, inhalt = dc.lies_kopf(text)
    erg = dc.pruefe(text, p)
    befunde = []
    ids = {b["id"]: b for b in erg["befunde"] if b["stufe"] != "ok"}

    for b in erg["befunde"]:
        if b["stufe"] == "muss":
            befunde.append(("muss", b["id"], b["text"]))
    if "lizenz" in ids:
        befunde.append(("lizenz", "lizenz", "Keine Lizenzangabe."))
    if "ki" in ids and ids["ki"]["stufe"] != "muss":
        befunde.append(("ki", "ki", "KI-Anteil nicht gekennzeichnet."))
    for b in erg["befunde"]:
        if b["id"] == "norm":
            befunde.append(("norm", "norm", b["text"]))

    for z in inhalt.split("\n"):
        if re.search(r"\bQuelle\s*:", z) and not (URL.search(z) and LIZENZ.search(z)):
            fehlt = [n for n, ok in (("Link", URL.search(z)), ("Lizenz", LIZENZ.search(z))) if not ok]
            befunde.append(("quelle", "quelle", f"Quellenangabe unvollständig (TULLU), es fehlt: {', '.join(fehlt)} – „{z.strip()[:70]}“"))

    links = sorted(set(u.rstrip(".,;:") for u in URL.findall(inhalt)))
    tot = []
    if online:
        for u in links:
            s = link_status(u, cache)
            if not s.startswith(("2", "3")):
                tot.append(u)
                befunde.append(("link", "link", f"Link nicht erreichbar ({s}): {u}"))

    stand = kopf.get("stand")
    if stand:
        try:
            alter = (date.today() - datetime.strptime(stand[:10], "%Y-%m-%d").date()).days
            if alter > 365:
                befunde.append(("alt", "stand", f"Stand {stand} ist älter als 12 Monate: Inhalt und Normen durchsehen."))
        except ValueError:
            pass
    return {"datei": p, "typ": erg["typ"], "befunde": befunde, "links": links, "tot": tot}


def bericht(ergebnisse: list[dict], wurzel: Path, online: bool) -> str:
    heute = date.today()
    def anzahl(art):
        return sum(1 for e in ergebnisse if any(b[0] == art for b in e["befunde"]))
    links = sum(len(e["links"]) for e in ergebnisse)
    tot = sum(len(e["tot"]) for e in ergebnisse)
    z = [f"# Materialpflege · {heute:%d.%m.%Y}", "",
         f"Automatisch erzeugt von `tools/materialpflege.py` · geprüft: {len(ergebnisse)} Dateien in `material/` · **nichts wurde verändert**.", "",
         "## Überblick", "", "| Prüfpunkt | Dateien mit Befund |", "|---|---|",
         f"| Muss-Mängel (Didaktik-Check) | {anzahl('muss')} |",
         f"| ohne Lizenzangabe | {anzahl('lizenz')} |",
         f"| Quellenangabe unvollständig (TULLU) | {anzahl('quelle')} |",
         f"| ohne KI-Kennzeichnung (außer Muss-Fällen) | {anzahl('ki')} |",
         f"| Norm oder Vorschrift ohne Prüfvermerk | {anzahl('norm')} |",
         f"| Stand älter als 12 Monate | {anzahl('alt')} |",
         f"| Links | {links} gefunden, " + (f"{tot} nicht erreichbar |" if online else "Erreichbarkeit nicht geprüft (ohne --online) |"),
         "", "## Befunde je Datei", ""]
    symbol = {"muss": "✘", "lizenz": "⚠", "quelle": "⚠", "ki": "⚠", "link": "⚠", "norm": "ℹ", "alt": "ℹ"}
    ohne = []
    for e in ergebnisse:
        rel = e["datei"].relative_to(wurzel).as_posix()
        if not e["befunde"]:
            ohne.append(rel)
            continue
        z.append(f"### {rel}")
        z += [f"- {symbol[a]} {t}" for a, _, t in e["befunde"]]
        z.append("")
    if ohne:
        z += ["## Ohne Befund", ""] + [f"- {r}" for r in ohne] + [""]
    z.append("Fachliche Richtigkeit prüft das Programm nicht. Das bleibt Aufgabe der Lehrkraft.")
    return "\n".join(z) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description="Wochenbericht über alle Materialien (ändert nichts).")
    ap.add_argument("--online", action="store_true", help="Links aufrufen und Erreichbarkeit prüfen")
    ap.add_argument("--ordner", default="material", help="zu prüfender Ordner (Standard: material)")
    ap.add_argument("--ziel", default="berichte", help="Ordner für den Bericht (Standard: berichte)")
    ap.add_argument("--stdout", action="store_true", help="Bericht nur ausgeben")
    a = ap.parse_args()
    wurzel = Path.cwd()
    ordner = Path(a.ordner)
    if not ordner.is_dir():
        ap.error(f"Ordner nicht gefunden: {ordner}")
    cache: dict = {}
    ergebnisse = [pruefe_datei(p, a.online, cache) for p in sorted(ordner.resolve().rglob("*.md"))]
    text = bericht(ergebnisse, wurzel.resolve(), a.online)
    if a.stdout:
        print(text)
        return 0
    ziel = Path(a.ziel)
    ziel.mkdir(exist_ok=True)
    datei = ziel / f"materialpflege-{date.today():%Y-%m-%d}.md"
    datei.write_text(text, encoding="utf-8")
    print(f"Bericht geschrieben: {datei} ({len(ergebnisse)} Dateien geprüft, nichts verändert)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
