---
name: materialpflege
description: Wöchentliche Materialpflege. Prüft alle Materialien auf Lizenzangaben (TULLU), KI-Kennzeichnung, Links, Normen ohne Prüfvermerk und Muss-Mängel und schreibt einen Bericht. Ändert kein Material. Für den Zeitplan freitags 14 Uhr oder auf Zuruf „Materialpflege“, „Material durchsehen“.
---
# Materialpflege

Version 1.0 · gepflegt vom Agenten werkstattmeister · Abnahmekriterien: [abnahme.md](abnahme.md)

1. Führe aus: `python3 tools/materialpflege.py --online`
   Ohne Internetzugang: `python3 tools/materialpflege.py` (dann werden Links nur aufgelistet).
2. Lies den Bericht, den das Programm in `berichte/` anlegt.
3. Ergänze oben im Bericht einen Abschnitt `## Diese Woche wichtig` mit höchstens fünf Punkten, nach Dringlichkeit:
   (1) Datenschutz · (2) Sicherheit · (3) Lizenz und Quellen · (4) nicht erreichbare Links · (5) alles andere.
   Jeder Punkt nennt Datei und nächsten Schritt in einem Satz.
4. Ändere keine Datei in `material/`. Vorschläge formulierst du als Aufgabe für Lena.
5. Stehen in `wiki/rueckmeldungen.md` offene Rückmeldungen, nenne ihre Anzahl und empfiehl den Agenten werkstattmeister.
