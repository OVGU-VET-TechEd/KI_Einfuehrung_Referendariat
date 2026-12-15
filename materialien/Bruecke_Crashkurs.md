# Brücke: von der KI-Einführung zur Selbstlerneinheit

Handout zum Ende von Sitzung 2. Die KI-Einführung bleibt bewusst werkzeugneutral. Werkzeugbezogen geht es direkt im Anschluss weiter, in der Praktischen Übung in Claude mit Vivien Flohrentina (Mo 14.12.2026, 11:00–12:00). Zum Weiterarbeiten gibt es eine praktische Selbstlerneinheit, die Sie ohne festen Termin im eigenen Tempo bearbeiten: Sie zeigt, wie man einen konkreten KI-Assistenten als Lehrkraft effizient nutzt (Projekte, Prompts, Skills). Dieses Handout zeigt, wo die Selbstlerneinheit an die Grundlagen anknüpft, und sammelt Theorie-Anker für schriftliche Ausarbeitungen.

## Anschlussstellen

| Grundlage aus der Einführung | Wo sie in der Selbstlerneinheit praktisch wird | Folie |
|---|---|---|
| Ein Sprachmodell sagt das nächste Token voraus; plausibel ist nicht wahr | Ergebnisse prüfen, Quellen mitgeben, Unsicherheit erlauben | S1 `#next-token`, `#plausibel` |
| Kontextfenster, zustandsloses Modell, Verlauf | Projekte bzw. Arbeitsbereiche mit eigenen Dateien; neue Chats für neue Themen | S1 `#kontext` |
| 1 · Systemprompt | Projekt- und Profilanweisungen | S2 `#promptarten` |
| 2 · Harness, Werkzeuge, Berechtigungen | Datei- und Werkzeugzugriff, Agenten-Funktionen, Freigaben | S2 `#agent-was`, `#agent-lauf` |
| 3 · Wiki als Langzeitgedächtnis | Projektwissen, Gedächtnis-Funktionen | S2 `#promptarten` (Wiki) |
| 4 · Skillprompt (Progressive Disclosure, *description* entscheidet) | wiederverwendbare Skills für Unterrichtsaufgaben | S2 `#promptarten`, `#simulation` |
| 5 · Interaktionsprompt: Rolle, Aufgabe, Kontext, Format, Beispiele, Grenzen | Prompt-Vorlagen für typische Lehrkräfte-Aufgaben | S2 `#prompt-bausteine`, `#techniken` |
| 6 · Loop mit unabhängiger Prüfung | Checklisten und Überarbeitungsschleifen | S2 `#promptarten` (Loop) |
| Dos & Don'ts, Datenschutz | Was darf in das Werkzeug hochgeladen werden? | S2 `#dos-donts`, `#recht` |
| Tool-Check (Zweck, Daten, Zugang, Transparenz, Verantwortung, Nachhaltigkeit) | Begründete Werkzeugwahl | S2 `#tool-check` |

## Offene Fragen aus der Einführung

1. Wie richte ich ein Projekt für ein Fach, ein Lernfeld oder einen Bildungsgang ein, und welche Dateien gehören hinein?
2. Welche Daten darf ich dort hochladen (Dienstvereinbarungen, Landesregeln, Anbieterbedingungen)?
3. Welche Prompts und Skills sparen im Unterrichtsalltag wirklich Zeit (Vorbereitung, Differenzierung, Feedback)?
4. Wie prüfe ich Ergebnisse effizient, gerade bei Fachinhalten und Sicherheitsthemen?
5. Was kostet das Werkzeug, wer stellt den Zugang, und wie steht es im Vergleich zu emuKI und AIS.chat?
6. Wie lassen sich Agenten-Funktionen sicher begrenzen?

## Theorie-Anker (zitierfähig)

- UNESCO (2024): *AI competency framework for teachers.* Paris: UNESCO. https://unesdoc.unesco.org/ark:/48223/pf0000391104
- Yang, C., Wu, W. & Tegelbeckers, H. (2026): *Integrating AI in TVET: A practical guide for institutions.* UNESCO-UNEVOC. Kap. 3 (Prinzipien), 4.4 (Phasen), 5.3 (Lernräume nach Riis), 5.5 (Kompetenzentwicklung), 6.3 (Empfehlungen für Lehrkräfte), Anhang A (Readiness).
- SWK (2024): *Large Language Models und ihre Potenziale und Risiken für Lehren und Lernen in der Schule.* Impulspapier der Ständigen Wissenschaftlichen Kommission der KMK.
- KMK (2024): *Handlungsempfehlung für die Bildungsverwaltung zum Umgang mit Künstlicher Intelligenz in schulischen Bildungsprozessen.*
- Mollick, E. & Mollick, L. (2023): *Assigning AI: Seven Approaches for Students, with Prompts.* SSRN. https://doi.org/10.2139/ssrn.4475995
- Kasneci, E. et al. (2023): ChatGPT for good? *Learning and Individual Differences* 103, 102274. https://doi.org/10.1016/j.lindif.2023.102274
- Long, D. & Magerko, B. (2020): What is AI Literacy? *CHI '20.* https://doi.org/10.1145/3313831.3376727
- OVGU (2026): *Prompt-Arten verstehen.* Lerneinheit, CC BY 4.0. https://ovgu-vet-teched.github.io/KI_Promptarten/
