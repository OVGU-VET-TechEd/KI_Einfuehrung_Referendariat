# KI verstehen und anwenden – KI-Einführung im Referendariat

Zwei Sitzungen KI-Einführung für Lehrkräfte im Vorbereitungsdienst an berufsbildenden und allgemeinbildenden Schulen (Hauptseminar, Mo 07.12. und Mo 14.12.2026, jeweils 8:30–10:45; Sitzung 2 gemeinsam mit Vivien Flohrentina, im Anschluss 11:00–12:00 Praktische Übung in Claude), dazu eine optionale Vertiefung (90 Min.): **Automatisieren mit Agenten**. Erst verstehen, dann entscheiden: Prioritäten nach dem **UNESCO AI Competency Framework for Teachers** (2024), Weg nach dem UNESCO-UNEVOC-Leitfaden **Integrating AI in TVET** (Yang, Wu & Tegelbeckers 2026).

🌐 **Website:** https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/

| Was | Interaktiv | LiaScript | HTML-Kopie | SCORM |
|---|---|---|---|---|
| Sitzung 1 · KI verstehen | [Präsentation](https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/sitzung-1.html) | [Aufgaben](https://liascript.github.io/course/?https://raw.githubusercontent.com/OVGU-VET-TechEd/KI_Einfuehrung_Referendariat/main/liascript/S1_Aufgaben.md) | [html/s1-aufgaben.html](https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/html/s1-aufgaben.html) | – |
| Sitzung 2 · KI anwenden | [Präsentation](https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/sitzung-2.html) | [Aufgaben](https://liascript.github.io/course/?https://raw.githubusercontent.com/OVGU-VET-TechEd/KI_Einfuehrung_Referendariat/main/liascript/S2_Aufgaben.md) | [html/s2-aufgaben.html](https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/html/s2-aufgaben.html) | – |
| Sitzung 3 · Automatisieren (optional, 90 Min.) | [Präsentation](https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/sitzung-3.html) | – | – | – |
| Selbstlernmodul (ca. 120 Min.) | – | [Selbstlernmodul](https://liascript.github.io/course/?https://raw.githubusercontent.com/OVGU-VET-TechEd/KI_Einfuehrung_Referendariat/main/liascript/Selbstlernmodul.md) | [html/selbstlernmodul.html](https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/html/selbstlernmodul.html) | [scorm/Selbstlernmodul_SCORM12.zip](scorm/Selbstlernmodul_SCORM12.zip) |

## Inhalte

| Sitzung | Kapitel |
|---|---|
| 1 · Verstehen | 1 Rahmenwerke (UNESCO-Rahmenwerk, UNESCO-Leitfaden, KI-Verordnung, KMK, Land) · 2 Orientierungsliteratur · 3 Open Educational Resources · 4 Wie ein Sprachmodell arbeitet (nächstes Token, Token, Training und Gewichte, Kontextfenster, Modelle, offline/online, Experimentierstationen) |
| 2 · Anwenden | 5 Prompting (Bausteine, Techniken, sechs Prompt-Arten mit Simulation und Quiz, Übungen) · 6 Agenten (Modell + Harness, Berechtigungen) · 7 Dos & Don'ts (Lernräume, Datenschutz, Prüfen, Recht, UNESCO-Empfehlungen) · 8 Werkzeuge & Ausblick (Tool-Check, Ausblick, Readiness-Check) · Epilog (Entscheidung, Werkzeuglandschaft) · Ankündigung Praktische Übung in Claude (11–12 Uhr, Vivien Flohrentina) · Brücke zur Selbstlerneinheit |
| 3 · Automatisieren (optional) | 9 Vom Prompt zum Setup (Stufen der Automatisierung, Prompt-Arten als Dateien, Kontextfenster beim Start) · 10 Auslöser und Wächter (Hooks, /goal, /loop, Zeitplan, Skript) · 11 Fünf Beispiele (Vertretungsstunde, Didaktik-Check, drei Niveaus per Skript, Materialpflege nach Zeitplan, Werkstattmeister) · 12 Grenzen |

**Zwei Modi:** Jede Präsentation lässt sich zwischen *Sachlogik* und *Geschichte* umschalten (Taste `M`). Die Geschichte folgt Lena, einer fiktiven Lehrkraft im Vorbereitungsdienst, die in der AG KI ihrer Schule mitentscheiden soll und zuerst verstehen will. Ihr Weg folgt dem UNESCO-Leitfaden: Bestandsaufnahme, kleine Schritte, klare Regeln. In Sitzung 3 arbeitet sie eine Woche lang in der Agenten-Werkstatt des Pilotprojekts.

Tasten: `←` `→` Navigation · `M` Modus · `K` Kapitel & Zeitplan · `N` Sprechernotizen · `B` Lenas Notizbuch · `F` Vollbild. Deep Links per Folien-ID, z. B. `sitzung-1.html?modus=story#next-token`.

Alle interaktiven Elemente laufen im Browser; es werden keine Daten gesendet und keine KI-Dienste aufgerufen.

## Repository

| Pfad | Inhalt |
|---|---|
| `index.html` | Startseite: Ablauf, Material in allen Formaten, Literatur, Experimentierstationen |
| `sitzung-3.html`, `assets/s3.*`, `assets/didaktik-check.js` | Sitzung 3 (optional): Präsentation, Simulationen, Didaktik-Check als Browser-Nachbau |
| `materialien/werkstatt/` | [Beispiel-Werkstatt](materialien/werkstatt/README.md) zu Sitzung 3: `CLAUDE.md`, Berechtigungen und Hooks, Skills, Agent „werkstattmeister“, Prüfprogramme (`tools/didaktik_check.py`, `tools/materialpflege.py`), Wiki, Beispielmaterial |
| `sitzung-1.html`, `sitzung-2.html`, `assets/` | Interaktive Präsentationen (Engine aus der [GIZ-Keynote](https://github.com/OVGU-VET-TechEd/GIZ_impulse_lecture), erweitert um Modus, Notizbuch, Zeitplan) |
| `liascript/content/*.content.txt` | Inhalte der LiaScript-Dokumente (die einzigen von Hand geschriebenen Quellen) |
| `liascript/*.md`, `liascript/img/` | Gebaute LiaScript-Dokumente und Grafiken |
| `html/` | HTML-Kopie (LiaScript-Exporter `web`, eine gemeinsame Laufzeit, eine Einstiegsseite je Dokument) |
| `scorm/` | SCORM-1.2-Paket des Selbstlernmoduls (Moodle, ILIAS) |
| `materialien/` | [Ablaufplan und Moderationsleitfaden](materialien/Ablaufplan.md), [Brücke zur Selbstlerneinheit](materialien/Bruecke_Crashkurs.md) |
| `tools/build.py`, `tools/liascript-templates/` | Build: Templates füllen, Beschriftungen eindeutschen, HTML-Kopie und SCORM erzeugen |

## Bauen

```bash
python3 tools/build.py          # liascript/*.md aus liascript/content/*.content.txt
python3 tools/build.py --all    # + html/ und scorm/ (Node.js/npx, LiaScript-Exporter 3.6.4)
```

Die LiaScript-Dokumente entstehen aus den render-getesteten [LiaScript-Slide-Templates](https://github.com/OVGU-VET-TechEd/liascript-slide-templates) (Kopie in `tools/liascript-templates/`). Prüfen in headless Chrome: `node <templates>/tools/render_check.mjs liascript/*.md`.

## Quellen und Wiederverwendung

- UNESCO (2024): *AI competency framework for teachers* (CC BY-SA 3.0 IGO) · Yang, Wu & Tegelbeckers (2026): *Integrating AI in TVET* (UNESCO-UNEVOC, CC BY-SA) – inhaltlich zusammengefasst und übersetzt.
- [Prompt-Arten verstehen](https://ovgu-vet-teched.github.io/KI_Promptarten/) (OVGU, CC BY 4.0) – Inhalte, Simulation und Quiz übernommen, auf Schule angepasst.
- [GIZ-Keynote](https://ovgu-vet-teched.github.io/GIZ_impulse_lecture/) – Präsentations-Engine, Klick → Code → Prompt, offline/online-Vergleich, Kontrollkette.
- Visualisierungs-Links: Sammlung „Visuals for LLM“ (Transformer Explainer, LLM Visualization, 3Blue1Brown u. a.).

## Lizenz

Texte, Grafiken und LiaScript-Material: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.de) · Code (`assets/*.js`, `assets/*.css`, `tools/`): MIT – sofern nicht anders angegeben. Zitierte Dokumente Dritter unterliegen ihren eigenen Lizenzen. Lena und Tobias sind fiktive Personen.

Dr. Hannes Tegelbeckers · Professur für Ingenieurpädagogik und Didaktik der technischen Bildung · Otto-von-Guericke-Universität Magdeburg
