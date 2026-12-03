---
name: differenzieren
description: Erstellt aus einem Arbeitsblatt drei Niveaus (Basis mit Sprachhilfen, Standard, Plus) mit gleichem Lernziel und gleicher Nummerierung, dazu eine gemeinsame Lösung. Nutzen bei „differenzieren“, „drei Niveaus“, „DaZ“, „Sprachhilfen“, „Binnendifferenzierung“.
argument-hint: "<pfad/zum/arbeitsblatt.md>"
---
# Ein Arbeitsblatt, drei Niveaus

Version 1.0 · gepflegt vom Agenten werkstattmeister · Abnahmekriterien: [abnahme.md](abnahme.md)

Datei: $ARGUMENTS

## Grundsätze

- **Gleiches Lernziel, gleiche Aufgabennummern.** So kann die Klasse die Ergebnisse gemeinsam besprechen.
- **Basis heißt mehr Gerüst, nicht weniger Fach.** Fachbegriffe bleiben und werden erklärt. Hilfen: kurze Sätze, Satzanfänge, Teilschritte, Wortliste mit Fachbegriffen (am Ende des Blattes).
- **Plus heißt mehr Denken, nicht mehr Menge.** Zusätzlich eine offene Fallsituation oder eine Aufgabe zum Beurteilen (AFB III).
- **Keine Etiketten** wie „leicht“ oder „schwer“ auf den Blättern. Kennzeichnung nur mit Symbolen: ● Basis · ◆ Standard · ▲ Plus.

## Dateien

Neben dem Original im selben Ordner:

- `<name>.basis.md` (sprachniveau: B1, Sätze höchstens 12 Wörter)
- `<name>.standard.md` (Original, nur behutsam bereinigt)
- `<name>.plus.md`
- `<name>-loesung.md`, falls noch nicht vorhanden: gemeinsame Lösung mit einem Abschnitt für die Plus-Aufgabe

Jede Datei bekommt den Kopf nach CLAUDE.md. Im Feld `ki:` steht „KI-Entwurf (Skill differenzieren 1.0), fachlich zu prüfen“.

## Prüfen

Der Didaktik-Check läuft beim Speichern automatisch. Prüfe die Basis-Version zusätzlich mit
`python3 tools/didaktik_check.py --niveau B1 <name>.basis.md`.

Gib am Ende eine Tabelle aus: Datei | Muss | Soll | Hinweise. Darunter: was Lena prüfen soll, mindestens die Fachbegriffe der Wortliste.
