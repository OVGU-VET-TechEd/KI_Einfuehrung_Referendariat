---
name: vertretung
description: Plant kurzfristig eine Vertretungsstunde für eine fremde Klasse aus dem Stoffverteilungsplan und den Notizen der Kollegin oder des Kollegen. Nutzen bei „Vertretung“, „ich muss Klasse X übernehmen“, „Kollege krank“, „Stunde in 30 Minuten“.
argument-hint: "<klasse> <stunden oder dauer> [raum]"
---
# Vertretungsstunde planen

Version 1.0 · gepflegt vom Agenten werkstattmeister · Abnahmekriterien: [abnahme.md](abnahme.md)

Auftrag: $ARGUMENTS

## 1 · Klären

Fehlen Klasse, Dauer oder Raum, frage nach (höchstens drei Fragen). Alles andere entnimmst du den Dateien.

## 2 · Lesen

- `material/<klasse>/stoffverteilungsplan.md`: Wo steht die Klasse?
- das jüngste Stundenprotokoll in `material/<klasse>/`: Was war zuletzt, was ist offen?
- `wiki/klassen/<klasse>.md` und die passende Seite in `wiki/raeume/`: Vorwissen, Sprachniveau, Ausstattung.

Lies nichts außerhalb von `material/` und `wiki/`.

## 3 · Thema wählen

Das Thema soll (a) an die letzte Stunde anschließen, (b) mit der Ausstattung des Raums gehen und (c) nichts vorwegnehmen, was die Lehrkraft laut Plan selbst einführen will. Im Zweifel: üben und wiederholen statt Neues einführen.
Biete Lena zwei Varianten in je einem Satz an und lass sie wählen.

## 4 · Stunde bauen

- Einstieg (höchstens 10 Min.): aktivierend und berufsnah, z. B. Kundenauftrag, Fehlerbild, Foto aus der Werkstatt.
- Sicherheit, falls nötig: Regeln vormachen, bevor gearbeitet wird.
- Erarbeitung: Arbeitsblatt mit 4–6 Aufgaben, Operatoren aus AFB I–III, Zeiten in Klammern.
- Sicherung: kurzes Tafelbild oder Quiz, das in 10 Minuten auszuwerten ist.
- Puffer: eine Zusatzaufgabe für Schnelle.

## 5 · Dateien anlegen

Ordner `material/<klasse>/vertretung-<JJJJ-MM-TT>/` mit:

- `stundenverlauf.md` (typ: stundenverlauf): Phasen mit Dauer, Inhalt, Sozialform, Medien
- `arbeitsblatt.md` (typ: arbeitsblatt): mit Kopf nach CLAUDE.md
- `arbeitsblatt-loesung.md` (typ: loesung)
- `notiz-uebergabe.md` (typ: info): was gemacht wird und was offen bleibt, ohne Namen von Lernenden

## 6 · Prüfen und übergeben

Der Didaktik-Check läuft beim Speichern automatisch. Bessere alle Muss-Mängel nach.
Schließe mit einer Übergabe an Lena:

- mindestens drei Stellen, die sie fachlich prüfen muss (⚠️), z. B. Richtwerte, Messbereiche, Sicherheitsregeln,
- was du nicht wissen konntest (z. B. Zustand der Geräte im Raum).
