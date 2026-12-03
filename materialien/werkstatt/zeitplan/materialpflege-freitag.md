# Zeitplan: Materialpflege jeden Freitag um 14 Uhr

Der Skill `materialpflege` soll einmal pro Woche von selbst laufen, auch wenn niemand eine Sitzung öffnet. Drei Wege, je nachdem, wo die Werkstatt liegt.

## A · Zeitplan in der Claude-Desktop-App (für diese Werkstatt passend)

Die Werkstatt liegt auf dem eigenen Rechner, die Aufgabe braucht lokale Dateien. Desktop-Zeitpläne laufen nur, wenn der Rechner an ist und die App läuft.

1. Claude-App öffnen → Reiter **Code** → **Scheduled** → **New task**
2. **Name:** Materialpflege · **Anweisung:** siehe unten · **Ordner:** dieser Werkstatt-Ordner
3. **Häufigkeit:** Weekly, Freitag, 14:00
4. **Berechtigungen:** Standardmodus; die Regeln aus `.claude/settings.json` gelten zusätzlich
5. **Create**, dann mit **Run now** einmal testen und den Bericht in `berichte/` lesen

Anweisung für die Aufgabe:

```text
Führe den Skill materialpflege aus. Ändere keine Datei in material/.
Wenn es nach 17 Uhr ist, beende dich ohne Bericht (Nachholläufe am Abend sind nicht nötig).
```

Gut zu wissen: Ist der Rechner am Freitag aus, holt die App den jüngsten verpassten Lauf beim nächsten Start einmal nach. Die Anweisung liegt danach als Datei unter `~/.claude/scheduled-tasks/<name>/SKILL.md` und kann dort geändert werden.

## B · `/loop` in einer offenen Sitzung (nur zum Ausprobieren)

```text
/loop 1h /materialpflege
```

Läuft nur, solange die Sitzung geöffnet ist. Gut, um die Wirkung im Seminar zu zeigen; für den Alltag ist A besser.

## C · cron, ohne App

`crontab -e` und diese Zeile eintragen (Pfad zur Werkstatt anpassen; `which claude` zeigt den vollständigen Pfad, cron kennt oft nur einen kurzen Suchpfad):

```bash
0 14 * * 5 cd "$HOME/Werkstatt" && "$HOME/.local/bin/claude" -p "Lies .claude/skills/materialpflege/SKILL.md und befolge die Anleitung." --permission-mode dontAsk --allowedTools "Read" "Write(berichte/**)" "Edit(berichte/**)" "Bash(python3 tools/materialpflege.py *)" --max-turns 15 >> berichte/zeitplan.log 2>&1
```

`--permission-mode dontAsk` heißt: Nur die genannten Werkzeuge laufen, alles andere wird abgelehnt. Niemand sitzt daneben, also fragt auch niemand nach.

## Nicht hier: Cloud-Zeitpläne

Cloud-Zeitpläne (`/schedule`) laufen auch bei ausgeschaltetem Rechner, aber in der Cloud auf einer Kopie eines GitHub-Repositorys, nicht mit den lokalen Dateien. Für Unterrichtsmaterial einer Schule ist das meist nicht freigegeben.

## Ganz ohne KI

Der eigentliche Prüfteil ist ein normales Programm und läuft auch ohne Agent:

```bash
python3 tools/materialpflege.py            # Bericht nach berichte/
python3 tools/materialpflege.py --online   # zusätzlich Links aufrufen
```

Der Agent ergänzt nur die Zusammenfassung „Diese Woche wichtig“.
