# Die Werkstatt: ein Beispiel-Setup für einen KI-Agenten

Begleitmaterial zu **Sitzung 3 · Automatisieren mit Agenten** der KI-Einführung im Referendariat ([Präsentation](https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/sitzung-3.html)).

Ein Ordner, in dem ein KI-Agent (hier: Claude Code) Unterrichtsvorbereitung erledigt, mit Regeln, Gedächtnis, Wächtern und Prüfprogrammen. Lena, Tobias, die Klassen und die Räume sind fiktiv.

## Zuerst: Datenschutz und Vertrauen

- **Claude Code ist ein Cloud-Dienst** eines US-Anbieters. In der Datenschutz-Ampel aus Sitzung 2: privat genutzt rot, dienstlich nur mit Freigabe von Schule und Land.
- **Nur Material ohne personenbezogene Daten.** Der Ordner `noten/` ist ein Demonstrationsobjekt; in einer echten Werkstatt gibt es ihn nicht.
- **Hooks führen Programme auf Ihrem Rechner aus.** Lesen Sie sie, bevor Sie einem fremden Ordner vertrauen. Hier sind es drei kurze Python-Skripte (nur Standardbibliothek).

## Aufbau: die sechs Prompt-Arten als Dateien

| Datei | Prompt-Art (Sitzung 2) | Wozu |
|---|---|---|
| `CLAUDE.md` | 📋 System | Drei Regeln der AG KI, Aufbau von Material, wo was liegt |
| `.claude/skills/*/SKILL.md` | 📚 Skill | Arbeitsanweisungen: `vertretung`, `differenzieren`, `materialpflege`, `rueckmeldung` |
| `.claude/skills/*/abnahme.md` | 🔁 Loop (Prüfkriterien) | Woran ein gutes Ergebnis zu erkennen ist |
| `.claude/settings.json` | 🏭 Harness | Berechtigungen (allow / ask / deny) und Hooks |
| `.claude/hooks/datenschutz_waechter.py` | 🛡️ Hook (vor jedem Werkzeug) | Blockiert Zugriffe auf gesperrte Bereiche |
| `.claude/hooks/sitzungsstart.py` | 📓 Wiki (Hook beim Start) | Gibt Wiki-Index und offene Rückmeldungen mit |
| `tools/didaktik_check.py` | 🔁 Loop (unabhängige Prüfung) | Prüft jedes gespeicherte Material, als Hook nach jedem Speichern |
| `tools/materialpflege.py` | 🔁 Zeit-Loop | Wochenbericht über alle Materialien, ändert nichts |
| `tools/differenzieren_alle.sh` | Skript (`claude -p`) | Ein Befehl für einen ganzen Ordner |
| `.claude/agents/werkstattmeister.md` | 📓 lernender Agent | Arbeitet Rückmeldungen in Skills ein und verbessert sich selbst, nach Freigabe |
| `wiki/` | 📓 Wiki | Klassenprofile ohne Namen, Räume, Rückmeldungen, Chronik |
| `material/` | – | Arbeitsergebnisse, ein Ordner pro Klasse |
| `zeitplan/` | – | Anleitung: Materialpflege jeden Freitag um 14 Uhr |

## Vier Schichten Kontrolle

1. **Regeln im Systemprompt** (`CLAUDE.md`): Das Modell hält sich meist daran, aber es ist eine Bitte.
2. **Berechtigungen** (`settings.json`): `deny` gilt immer, `ask` fragt nach, `allow` läuft ohne Rückfrage.
3. **Hooks**: Programme an festen Stellen. Sie laufen immer, das Modell kann sie nicht überreden.
4. **Mensch**: Freigaben, fachliche Prüfung, Entscheidungen über Lernende.

Der Agent darf seine Skills verbessern, aber nie `settings.json`, die Hooks oder `tools/` ändern: Schranken und Prüfprogramme baut ein Mensch.

## Ausprobieren

Voraussetzungen: [Claude Code](https://code.claude.com/docs) und Python 3.10 oder neuer.

```bash
cd materialien/werkstatt
claude
```

| Beispiel | Eingabe in Claude Code |
|---|---|
| 1 · Vertretung in 30 Minuten | `/vertretung kfz-2b 3.–4. Stunde (90 Min.), Raum 114` |
| 2 · Didaktik-Check (ohne KI) | `! python3 tools/didaktik_check.py material/et-1a/lf2-schutzleiter/arbeitsblatt-schutzleiter.md` |
| 3 · Drei Niveaus | `/differenzieren material/et-1a/lf2-schutzleiter/arbeitsblatt-schutzleiter-v2.md`, für einen ganzen Ordner im Terminal: `bash tools/differenzieren_alle.sh material/et-1a/lf2-schutzleiter` |
| 4 · Materialpflege | `/materialpflege`, als Zeitplan: [zeitplan/materialpflege-freitag.md](zeitplan/materialpflege-freitag.md) |
| 5 · Werkstattmeister | „Werkstattmeister, arbeite bitte die offenen Rückmeldungen ein.“ oder „Werkstattmeister, ich brauche einen Skill für Laborunterweisungen.“ |
| Rückmeldung festhalten | `/rueckmeldung vertretung: Arbeitsblatt war zu lang` |

Die Prüfprogramme laufen auch ganz ohne KI:

```bash
python3 tools/didaktik_check.py material/kfz-2b/vertretung-2027-01-18/arbeitsblatt.md
python3 tools/materialpflege.py --stdout
```

**Getestet** mit Claude Code 2.1.335 (Dezember 2026): Der Sitzungsstart gibt Wiki-Index und offene Rückmeldungen mit; der Datenschutz-Wächter blockiert eine Suche über den ganzen Ordner; der Didaktik-Check meldet nach dem Speichern einen Platzhalter als Muss-Mangel an den Agenten zurück. Einen Lesezugriff auf `noten/` versucht das Modell meist gar nicht erst, weil `CLAUDE.md` ihn verbietet: Dann greift schon die erste Schicht.

## Übertragen

Die Bausteine gibt es auch in anderen Agenten-Werkzeugen (Regeldatei wie `AGENTS.md`, Skills, Hooks, Berechtigungen). Die Prüfprogramme sind normale Python-Skripte und funktionieren mit jedem Werkzeug oder ganz ohne.

## Lizenz

Texte und Beispielmaterial: CC BY 4.0 · Code (`tools/`, `.claude/hooks/`): MIT · Dr. Hannes Tegelbeckers, Professur für Ingenieurpädagogik und Didaktik der technischen Bildung, OVGU Magdeburg
