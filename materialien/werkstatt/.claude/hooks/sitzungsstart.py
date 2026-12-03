#!/usr/bin/env python3
"""
Sitzungsstart: SessionStart-Hook der Werkstatt.

Gibt dem Agenten zu Beginn jeder Sitzung das Gedächtnis der Werkstatt mit. Alles, was dieses Programm
auf stdout ausgibt, steht danach im Kontextfenster (Prompt-Art „Wiki“ aus Sitzung 2):
das heutige Datum, das Inhaltsverzeichnis des Wikis und die offenen Rückmeldungen.
"""
import os
from datetime import date
from pathlib import Path

TAGE = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"]


def main() -> None:
    root = Path(os.environ.get("CLAUDE_PROJECT_DIR") or ".")
    heute = date.today()
    print(f"Werkstatt-Start: Heute ist {TAGE[heute.weekday()]}, {heute:%d.%m.%Y}.")

    index = root / "wiki" / "index.md"
    if index.exists():
        print("\nInhaltsverzeichnis des Wikis (wiki/index.md). Lies passende Seiten, bevor du planst:")
        print("\n".join(index.read_text(encoding="utf-8").splitlines()[:40]))

    rueck = root / "wiki" / "rueckmeldungen.md"
    if rueck.exists():
        offen = [z for z in rueck.read_text(encoding="utf-8").splitlines() if z.startswith("- [ ]")]
        if offen:
            print(f"\nOffene Rückmeldungen: {len(offen)} (wiki/rueckmeldungen.md). Betrifft eine davon den "
                  "aktuellen Auftrag, berücksichtige sie. In die Skills einarbeiten macht der Agent werkstattmeister.")
            print("\n".join(offen[:5]))


if __name__ == "__main__":
    main()
