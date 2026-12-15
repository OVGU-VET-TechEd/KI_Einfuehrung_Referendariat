# Ablaufplan und Moderationsleitfaden

Hauptseminar Referendariat (berufsbildende und allgemeinbildende Schulen) · zwei Sitzungen à 135 Minuten · Mo 07.12. und Mo 14.12.2026, 8:30–10:45

**Leitidee:** Erst verstehen, dann entscheiden. Prioritäten nach dem UNESCO AI Competency Framework for Teachers (Stufe *Aneignen* in allen fünf Aspekten), Weg nach dem UNESCO-Leitfaden *Integrating AI in TVET* (Bestandsaufnahme → kleine Schritte → Regeln).

**Darstellung:** Jede Präsentation hat zwei Modi (Taste `M`): *Sachlogik* und *Geschichte* mit Lena, einer fiktiven Lehrkraft im Vorbereitungsdienst. Im Geschichtsmodus kommen Szenen-Folien und Lena-Kästen hinzu; `B` öffnet Lenas Notizbuch, das mit jedem Kapitel wächst. Die Zeitanzeige unten rechts vergleicht die Uhrzeit mit dem Plan (orange = mehr als 5 Minuten Verzug).

**Technik:** Beamer mit Browser, WLAN für die Teilnehmenden (LiaScript-Aufgaben, Experimentierstationen). Ausweichlösung ohne liascript.github.io: HTML-Kopien unter `html/`. Für Sitzung 2: Zugang zu einem dienstlich freigegebenen Chat (in Sachsen-Anhalt z. B. emuKI oder AIS.chat) vorab prüfen.

## Sitzung 1 · Verstehen

| Zeit | Kapitel | Inhalt | Methode | Material |
|---|---|---|---|---|
| 08:30 | Ankommen | Umfrage „Wo ist Ihnen KI begegnet?“, Selbsteinschätzung 1–5, Klick → Code → Prompt, Fahrplan | Handabfrage, Input | `sitzung-1.html#start` |
| 08:45 | 1 · Rahmenwerke | UNESCO-Rahmenwerk (5 × 3, Doppelklick = „sicher“), UNESCO-Leitfaden (5 Prinzipien, 4 Phasen), Wer regelt was? (EU, KMK, Land, Schule, ich) | Input, interaktive Matrix | `#cft`, `#leitfaden`, `#rahmen` |
| 08:58 | | Aufgaben 1–2: Kompass und Rahmen (7 Min.) | Einzelarbeit LiaScript | S1_Aufgaben #5–6 |
| 09:05 | 2 · Literatur | Start-Set und Filter nach Zweck | Input | `#literatur` |
| 09:15 | 3 · OER | Definition, 5R, Fundorte, Lizenz-Baukasten, TULLU, OER × KI, Urheberrecht an KI-Ausgaben | Input, Quiz | `#oer` bis `#oer-ki`, Aufgabe 3 |
| 09:35 | Pause | 10 Min. | | |
| 09:45 | 4 · Sprachmodelle | Nächstes Token (Würfeln mit Temperatur, RCD 30/300 mA), Token, Training und Gewichte, Kontextfenster, Modelle und Modalitäten, offline/online (GIZ-Messung) | Input mit Simulationen | `#next-token` bis `#offline-online` |
| 10:15 | | Experimentierstationen A–I (15 Min.), Aufgaben 4–7 | Einzel-/Partnerarbeit | `#stationen`, S1_Aufgaben #8–11 |
| 10:30 | | Plausibel ist nicht wahr | Plenum: 2–3 Beobachtungen | `#plausibel` |
| 10:35 | Abschluss | Zusammenfassung, Exit-Ticket, Hinweis Selbstlernmodul | Einzelarbeit | `#abschluss`, S1_Aufgaben #12 |

**Puffer:** Kapitel 2 lässt sich auf 5 Minuten kürzen (Liste steht auf der Website). Bei Zeitnot in Kapitel 4: „Modelle“ nur kurz zeigen.

## Sitzung 2 · Anwenden

| Zeit | Kapitel | Inhalt | Methode | Material |
|---|---|---|---|---|
| 08:30 | Rückblick | Drei Fragen zu Sitzung 1 | Handzeichen | `sitzung-2.html#rueckblick` |
| 08:40 | 5 · Prompting | Prompt-Baukasten, acht Techniken, Prompt-Arten (großes Bild, sechs Arten als Schichten im Kontextfenster, Simulation, Vergleich, Quiz) | Input, Simulation | `#prompt-bausteine` bis `#quiz`, Aufgaben 1–4 |
| 09:10 | | Übung im Chat (15 Min.): mindestens Interaktion vs. System und Loop von Hand | Partnerarbeit, freigegebener Chat | `#ueben`, S2_Aufgaben #8–9 |
| 09:25 | 6 · Agenten | Agent = Modell + Harness, Kontrollkette, Agent bei der Arbeit (Sie entscheiden bei Rückfragen), Berechtigungen sortieren | Simulation, Diskussion | `#agent-was` bis `#agent-grenzen`, Aufgabe 6 |
| 09:45 | Pause | 10 Min. | | |
| 09:55 | 7 · Dos & Don'ts | Fünf Lernräume (Riis/UNESCO 5.3), Do or Don't, drei Fehler im Sicherheitshinweis, Recht kompakt, zehn Empfehlungen (UNESCO 6.3) | Sortieren, Plenum | `#stufen` bis `#regeln`, Aufgaben 7–8 |
| 10:15 | 8 · Werkzeuge & Ausblick | Tool-Check, Ausblick, Readiness-Check (Anhang A) | Einzelarbeit, Austausch | `#tool-check` bis `#readiness` |
| 10:30 | Entscheidung | Acht Prüffragen bzw. Lenas Vorschlag; danach bewusst zuletzt die Werkzeuglandschaft mit Datenschutz-Ampel; Ankündigung der Praktischen Übung in Claude | Plenum | `#entscheidung`, `#werkzeuge`, `#uebung-claude` |
| 10:40 | Abschluss | Brücke zur Selbstlerneinheit; Feedback | Plenum | `#bruecke`, `#ende`, S2_Aufgaben #15 |
| 11:00–12:00 | Praktische Übung in Claude | Zusätzlich zu den beiden Sitzungen, geleitet von Vivien Flohrentina | Praxis | – |

**Puffer:** Das Dilemma (Aufgabe 8, Think-Pair-Share) ist optional und kann ins Selbstlernen wandern. Der Ausblick lässt sich auf 2 Minuten kürzen.

## Sitzung 3 · Automatisieren mit Agenten (optionale Vertiefung, 90 Min.)

Termin nach Absprache; die Zeiten in der Präsentation gehen von einem Beginn um 8:30 aus. Werkzeugbezogen: Beispiele mit Claude Code. Vorab: Datenschutz-Rahmen aus Sitzung 2 wiederholen (nur Material ohne Personenbezug). Für die Live-Demo: Claude Code und Python 3.10+ auf dem Präsentationsrechner, im Ordner `materialien/werkstatt` starten. Ohne Live-Demo laufen alle Beispiele als Simulation im Browser.

| Zeit | Kapitel | Inhalt | Methode | Material |
|---|---|---|---|---|
| 08:30 | Einordnung | Werkzeugbezug, Datenschutz zuerst, Fahrplan | Input | `sitzung-3.html#rahmen3` |
| 08:35 | 9 · Vom Prompt zum Setup | Vier Stufen (Regler), Werkstatt als Dateien, Kontextfenster beim Start | Input mit Simulation | `#autonomie`, `#werkstatt`, `#kontext` |
| 08:50 | 10 · Auslöser und Wächter | Fünf Auslöser, Hooks (drei Szenarien), Goal / Loop / Zeitplan, Quiz | Animation, Quiz per Handzeichen | `#ausloeser` bis `#quiz3` |
| 09:10 | 11 · Fünf Beispiele | Vertretung (Teilnehmende entscheiden), Didaktik-Check live (eigenes Material einfügen), drei Niveaus per Skript, Materialpflege nach Zeitplan, Werkstattmeister (freigeben / ablehnen), Aufwand-Rechner | Simulation, optional Live-Demo | `#b-vertretung` bis `#aufwand` |
| 09:45 | 12 · Grenzen | Sortieren: automatisch, Entwurf, nur Mensch · fünf Merksätze bzw. Lenas zwei neue Regeln | Plenum | `#grenzen3`, `#epilog3`, `#ende3` |

**Puffer:** Bei Zeitnot Beispiel 3 und 4 kurz zeigen; Vertretung und Werkstattmeister sind die wichtigsten. Das Quiz kann entfallen.

**Live-Demo (optional, getestet mit Claude Code 2.1.335):** `/vertretung kfz-2b 3.–4. Stunde (90 Min.), Raum 114` · `! python3 tools/didaktik_check.py material/et-1a/lf2-schutzleiter/arbeitsblatt-schutzleiter.md` · „Werkstattmeister, arbeite bitte die offenen Rückmeldungen ein.“ Danach erzeugte Dateien und `berichte/` wieder aufräumen.

## Nach den Sitzungen

- Selbstlernmodul (LiaScript, HTML oder SCORM in Moodle) für Abwesende und zur Vertiefung, ca. 120 Minuten in fünf Etappen.
- Handout [Brücke zur Selbstlerneinheit](Bruecke_Crashkurs.md) für die Weiterarbeit im eigenen Tempo, ohne festen Termin.
