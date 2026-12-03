#!/usr/bin/env python3
"""
Datenschutz-Wächter: PreToolUse-Hook der Werkstatt.

Läuft vor jedem Lese-, Schreib-, Such- und Shell-Werkzeug des Agenten. Berührt der Aufruf einen gesperrten
Bereich (Ordner noten/ oder schueler/, Dateien wie „klassenliste“), wird er blockiert.
  Exit 2 = blockieren; der Text auf stderr geht als Begründung an den Agenten.
  Exit 0 = weiter; dann entscheiden die normalen Berechtigungen aus settings.json.

Warum zusätzlich zu den Deny-Regeln? Zwei unabhängige Schranken sind sicherer als eine, und der Wächter
erkennt auch Shell-Befehle wie „cat noten/…“ und Suchen über den ganzen Ordner.
Grenze: Ein Wächter ist eine zusätzliche Schranke, keine Garantie. Personenbezogene Daten gehören gar nicht
erst in einen Ordner, in dem ein Cloud-Agent arbeitet.

Jeder Block wird protokolliert: berichte/waechter.log (Zeit, Werkzeug, Pfad; keine Inhalte).
"""
import json
import os
import re
import sys
from datetime import datetime
from pathlib import Path

GESPERRT = {"noten", "schueler", "schüler", "schuelerdaten"}
DATEINAMEN = re.compile(r"klassenliste|notenliste|fehlzeiten|foerderplan|förderplan|zeugnis", re.I)


def wurzel(data: dict) -> Path:
    return Path(os.environ.get("CLAUDE_PROJECT_DIR") or data.get("cwd") or ".").resolve()


def gesperrt(text: str, basis: Path, ist_pfad: bool) -> bool:
    teile = [t.lower() for t in re.split(r"[/\\]+", text) if t]
    pfadartig = ist_pfad or "/" in text or (basis / text).exists()
    if pfadartig and any(t in GESPERRT for t in teile):
        return True
    return pfadartig and bool(DATEINAMEN.search(text))


def gesperrte_ordner_vorhanden(basis: Path) -> bool:
    return any((basis / g).is_dir() for g in GESPERRT)


def pruefe(data: dict) -> str | None:
    """Gibt den Grund zurück, wenn blockiert werden muss, sonst None."""
    tool = data.get("tool_name", "")
    ti = data.get("tool_input") or {}
    basis = wurzel(data)

    if tool in ("Read", "Write", "Edit", "NotebookEdit"):
        p = ti.get("file_path") or ti.get("notebook_path") or ""
        if not (p and gesperrt(p, basis, True)):
            return None
        try:
            return Path(p).resolve().relative_to(basis).as_posix()
        except ValueError:
            return p

    if tool in ("Grep", "Glob"):
        for k in ("path", "glob") + (("pattern",) if tool == "Glob" else ()):
            v = ti.get(k)
            if isinstance(v, str) and v and gesperrt(v, basis, True):
                return v
        ort = ti.get("path") or "."
        ort_pfad = (basis / ort).resolve() if not Path(ort).is_absolute() else Path(ort).resolve()
        if ort_pfad == basis and gesperrte_ordner_vorhanden(basis):
            return "Suche über den ganzen Werkstatt-Ordner (enthält gesperrte Ordner). Bitte gezielt in material/ oder wiki/ suchen."
        return None

    if tool == "Bash":
        cmd = ti.get("command") or ""
        for token in re.split(r"[\s;&|<>()=\"'`]+", cmd):
            if token and gesperrt(token, basis, False):
                return token
    return None


def protokoll(data: dict, grund: str) -> None:
    try:
        log = wurzel(data) / "berichte" / "waechter.log"
        log.parent.mkdir(exist_ok=True)
        with log.open("a", encoding="utf-8") as f:
            f.write(f"{datetime.now():%Y-%m-%d %H:%M} · {data.get('tool_name')} · {grund[:120]}\n")
    except OSError:
        pass


def main() -> int:
    try:
        data = json.load(sys.stdin)
    except (json.JSONDecodeError, ValueError):
        return 0  # kein gültiges Hook-JSON: nicht blockieren, die Deny-Regeln greifen weiter
    grund = pruefe(data)
    if not grund:
        return 0
    protokoll(data, grund)
    print(f"Datenschutz-Wächter: blockiert ({data.get('tool_name')}: {grund[:100]}). "
          "Dieser Bereich kann personenbezogene Daten enthalten und ist in der Werkstatt gesperrt (Regel 1 der AG KI). "
          "Arbeite ohne diese Daten weiter. Angaben zur Klasse ohne Namen stehen in wiki/klassen/; "
          "fehlt etwas, frage die Lehrkraft.", file=sys.stderr)
    return 2


if __name__ == "__main__":
    sys.exit(main())
