<!--
author:   Dr. Hannes Tegelbeckers
email:    Professur für Ingenieurpädagogik und Didaktik der technischen Bildung · OVGU Magdeburg
version:  1.0.0
language: de
narrator: Deutsch Female
mode:     Presentation
comment:  Aufgaben zur zweiten Sitzung der KI-Einführung im Referendariat (Prompting, Prompt-Arten, Agenten, Dos and Donts, Werkzeuge).

import:   https://raw.githubusercontent.com/LiaTemplates/mermaid_template/0.1.4/README.md
-->

# KI anwenden – Aufgaben zu Sitzung 2

Hauptseminar Referendariat · Montag, 14.12.2026, 8:30–10:45 · Begleitend zur [Präsentation (Website)](https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/sitzung-2.html)

## Mach mal ein Arbeitsblatt

    --{{0}}--
Montagabend. Lena, Lehrkraft im Vorbereitungsdienst, braucht für morgen ein Arbeitsblatt zum Schutzleiter.

<!-- style="max-width:100%;width:60%;display:block;margin:0 auto;" -->
![Skizze eines Arbeitsblatts mit einer Sprechblase: Mach mal ein Arbeitsblatt](img/arbeitsblatt.svg "Grafik: OVGU, CC BY 4.0")

Lena tippt in den Chat: „Mach mal ein Arbeitsblatt zum Schutzleiter.“ Die Antwort kommt in Sekunden: zwei Seiten Fließtext, Aufgaben für die Mittelstufe, eine Norm, die es nicht gibt, und keine Lösungen.

    --{{1}}--
Die Frage für heute.

      {{1}}
> [!IMPORTANT] Leitfrage
> Was muss ich der KI sagen – und was liest das Modell eigentlich alles, bevor es antwortet?

    --{{2}}--
Was meinen Sie?

      {{2}}
****************************************

**Vorhersage:** Warum ist das Ergebnis so beliebig?

<!-- data-hint-button="1" data-solution-button="2" -->
- [(X)] Dem Prompt fehlen Zielgruppe, Kontext, Format und Qualitätskriterien
- [( )] Das Modell ist für Elektrotechnik nicht geeignet
- [( )] Arbeitsblätter kann KI grundsätzlich nicht erstellen
[[?]] Was weiß das Modell über Lenas Klasse, ihr Lernfeld und ihre Erwartungen?
***
Genau. Was nicht im Prompt steht, muss das Modell raten.
***

****************************************

    --{{3}}--
So ging es weiter.

      {{3}}
> [!NOTE] Wie es weiterging
> Lena schreibt den Auftrag neu: mit Rolle, Aufgabe, Kontext, Format und einem Beispiel. Das Ergebnis ist brauchbar – aber erst, nachdem sie die erfundene Norm gefunden und gestrichen hat.

## Aufgabe 1 · Bausteine eines guten Prompts

    --{{0}}--
Drei Fragen zu den Bausteinen eines Interaktionsprompts.

**1 · Eine Antwort wählen:** Welcher Baustein fehlt in „Erstelle 5 Quizfragen zum Schutzleiter, Multiple Choice, eine richtige Antwort“ vor allem?

<!-- data-hint-button="1" data-solution-button="2" -->
- [( )] Format
- [(X)] Zielgruppe und Kontext
- [( )] Aufgabe
[[?]] Für wen sind die Fragen? Welches Ausbildungsjahr, welches Lernfeld?
***
Format und Aufgabe sind da. Es fehlt, für wen die Fragen sind: z. B. Elektroniker:innen im 1. Ausbildungsjahr, Lernfeld 2.
***

    --{{1}}--
Zweite Frage, mehrere Antworten sind richtig.

      {{1}}
****************************************

**2 · Alle zutreffenden wählen:** Welche Techniken verbessern Antworten nachweislich häufig? (mehrere richtig)

<!-- data-hint-button="1" data-solution-button="2" -->
- [[X]] Ein Beispiel für das gewünschte Ergebnis mitgeben
- [[ ]] Den Prompt möglichst kurz halten
- [[X]] Das Modell zuerst Rückfragen stellen lassen
- [[ ]] Höflichkeitsformeln weglassen, damit das Modell schneller ist
[[?]] Beispiele (Few-Shot) und Rückfragen liefern dem Modell fehlenden Kontext.
***
Beispiele zeigen das Ziel, Rückfragen schließen Lücken. Kürze allein hilft nicht, Höflichkeit schadet nicht.
***

****************************************

    --{{2}}--
Und ein Fachbegriff.

      {{2}}
****************************************

**3 · Eingeben:** Wie heißt der Prompt, der vor dem ganzen Gespräch steht und Rolle und Regeln festlegt? (ein Wort)

<!-- data-hint-button="1" data-solution-button="2" -->
[[Systemprompt]]
[[?]] Er gilt für jede Antwort der Sitzung, Sie sehen ihn meist nicht.
<script>
const given = `@input`.trim().toLowerCase()
// ADAPT: add further accepted spellings
const accepted = ["Systemprompt"]
accepted.map(a => a.trim().toLowerCase()).includes(given)
</script>
***
Der Systemprompt legt fest, wer das Modell sein soll und welche Regeln immer gelten.
***

****************************************

## Aufgabe 2 · Finden Sie den Fehler

    --{{0}}--
Lena baut ihren Prompt in vier Schritten auf. Einer davon ist ein ernstes Problem.

**Aufgabe:** Lena schreibt ihren Prompt für einen öffentlichen Chat-Assistenten, der nicht von der Schule freigegeben ist. Welcher Schritt verstößt gegen eine Grundregel?

<!-- data-type="none" -->
| Schritt | Inhalt |
|------|------------------|
| 1 | Rolle: Du bist erfahrene Lehrkraft für Elektrotechnik an einer Berufsschule. |
| 2 | Aufgabe und Kontext: Erstelle ein Arbeitsblatt zum Schutzleiter für Elektroniker:innen im 1. Ausbildungsjahr, Lernfeld 2, 45 Minuten. |
| 3 | Differenzierung: In der Klasse EL23b brauchen Tim M. (ADHS) und Aylin K. (Legasthenie) eine einfachere Fassung. |
| 4 | Format: Tabelle mit 5 Aufgaben, Lösungen getrennt, Schlusssatz „KI-Entwurf, fachlich geprüft von …“. |

    --{{1}}--
Wo steckt der Fehler?

      {{1}}
****************************************

**Finden:** Welcher Schritt enthält den Fehler?

<!-- data-hint-button="1" data-solution-button="2" -->
- [( )] Schritt 1
- [( )] Schritt 2
- [(X)] Schritt 3
- [( )] Schritt 4
[[?]] Welche Angaben dürfen nicht in ein Werkzeug, das die Schule nicht freigegeben hat?
***
Schritt 3 nennt Namen und Gesundheitsdaten von Lernenden. Das sind besonders schützenswerte personenbezogene Daten (Art. 9 DSGVO).
***

****************************************

    --{{2}}--
Und wie viele Lernende sind betroffen?

      {{2}}
****************************************

**Korrigieren:** Wie viele Lernende werden in Schritt 3 mit Namen und Gesundheitsangabe genannt?

<!-- data-hint-button="1" data-solution-button="2" -->
[[2]]
[[?]] Zählen Sie die Namen in Schritt 3.
<script>
const v = parseFloat(`@input`.replace(",", "."))
const ref = parseFloat("2")
// ADAPT: relative tolerance (0.02 = 2 %)
Math.abs(v - ref) <= 0.02 * Math.abs(ref)
</script>
***
Zwei. Besser: „Erstelle zusätzlich eine sprachlich vereinfachte Fassung mit kurzen Sätzen und Bildunterstützung.“ Die Differenzierung bleibt, die Daten bleiben in der Schule.
***

****************************************

## Aufgabe 3 · Schichten im Kontextfenster

    --{{0}}--
Die sechs Prompt-Arten liegen wie Schichten im Kontextfenster. Oben steht, was dauerhaft gilt, unten, was sich in jedem Schritt ändert. Hier sind die vier oberen Schichten.

```mermaid @mermaid
flowchart LR
  S1["1 · Systemprompt"] --> S2["2 · Harness"]
  S2 --> S3["3 · Wiki"]
  S3 --> S4["4 · Skill"]
```

    --{{1}}--
Schicht eins.

      {{1}}
1. **Systemprompt:** Rolle, Ton und Regeln, die immer gelten. Ändert sich selten.

    --{{2}}--
Schicht zwei.

      {{2}}
2. **Harness:** Die Software um das Modell: Werkzeuge, Berechtigungen und Grenzen. Ändert sich je Umgebung oder Sitzungsstart.

    --{{3}}--
Schicht drei.

      {{3}}
3. **Wiki:** Dauerhaftes Projektwissen, das der Agent pflegt. Im Kontext stehen das Inhaltsverzeichnis und die passenden Seiten.

    --{{4}}--
Schicht vier.

      {{4}}
4. **Skill:** Arbeitsanweisung für eine bestimmte Aufgabe, erst geladen, wenn die Aufgabe passt. Darunter folgen Ihre Nachricht (5) und der Loop (6): die laufende Arbeit.

## Bringen Sie die Schichten in Reihenfolge

    --{{0}}--
Ziehen Sie die vier oberen Schichten in die Reihenfolge von oben nach unten.

**Ordnen:** Ziehen Sie jede Karte in die passende Lücke.

<!-- data-randomize data-show-partial-solution data-solution-button="2" -->
Schritt 1: [->[ Systemprompt ]] → Schritt 2: [->[ Harness ]] → Schritt 3: [->[ Wiki ]] → Schritt 4: [->[ Skill ]]

## Aufgabe 4 · Prompt-Arten erkennen

    --{{0}}--
Ergänzen Sie den Text über die Prompt-Arten.

**Ergänzen:**

<!-- data-hint-button="1" data-solution-button="2" data-show-partial-solution -->
Ein Sprachmodell hat kein Gedächtnis. Bei jeder Antwort liest es das gesamte [[ (Kontextfenster) | Internet | Schulnetz ]] . Ein Skill wird erst geladen, wenn die Aufgabe passt; das Prinzip heißt Progressive [[Disclosure]]. Ein guter Loop prüft nicht mit dem Modell selbst, sondern mit einer [->[ (unabhängigen Instanz) | höheren Temperatur ]]wie Checkliste, Programm oder Mensch.
[[?]] Die Seite „Prompt-Arten verstehen“ hilft: https://ovgu-vet-teched.github.io/KI_Promptarten/

    --{{1}}--
Vier Aussagen. Richtig oder falsch?

      {{1}}
****************************************

**Entscheiden:** Richtig oder falsch?

<!-- data-hint-button="1" data-solution-button="2" data-show-partial-solution -->
[(richtig) (falsch)]
[  (X)    ( )  ] Ein Systemprompt gilt für jede Antwort der Sitzung, auch wenn Sie ihn nicht sehen.
[  ( )    (X)  ] Ein Sprachmodell kann selbst Dateien speichern, ganz ohne Harness.
[  (X)    ( )  ] Ein Wiki ist das Langzeitgedächtnis, das dem Modell selbst fehlt.
[  ( )    (X)  ] Ein Systemprompt mit 80 Regeln wird besonders zuverlässig befolgt.
[[?]] Denken Sie an das Werkstatt-Bild: Betriebsordnung, Werkstatt, Berichtsheft.
***
Das Modell schreibt nur Text; Handeln macht erst die Harness möglich. Lange, widersprüchliche Systemprompts führen dazu, dass Regeln übersehen werden.
***

****************************************

## Aufgabe 5 · Ausprobieren im Chat

    --{{0}}--
Jetzt probieren Sie es selbst, in einem Chat-Werkzeug, das Ihre Schule freigibt, zum Beispiel emuKI oder AIS.chat in Sachsen-Anhalt.

<div style="display:flex;gap:1.5rem;flex-wrap:wrap;align-items:flex-start;">
<div style="flex:1 1 260px;">

![Schichten des Kontextfensters: Systemprompt, Wiki, Skill, Verlauf, Ihre Nachricht](img/kontextfenster.svg "Was das Modell liest · Grafik: OVGU, CC BY 4.0")

</div>
<div style="flex:2 1 320px;">

**Übung Interaktion vs. System:** Stellen Sie in einem neuen Chat nur die Frage „Wie gehe ich sicher mit einem Lötkolben um?“. Öffnen Sie dann einen neuen Chat und schicken Sie als erste Nachricht: „Für dieses ganze Gespräch gilt: Du bist Lernbegleiter für Auszubildende im 1. Ausbildungsjahr Elektrotechnik. Antworte in einfacher Sprache, höchstens 6 Stichpunkte, und verweise bei Sicherheitsthemen auf die Prüfung durch die Lehrkraft. Antworte jetzt nur mit Verstanden.“ Stellen Sie die Frage erneut. Alle fünf Übungen mit Kopierknopf finden Sie auf der [Website](https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/sitzung-2.html#ueben).

<!-- data-type="none" -->
| Angabe | Wert |
|--------|-------|
| Dauer | 15 Minuten |
| Werkzeug | dienstlich freigegebener Chat |
| Daten | keine personenbezogenen Angaben |

</div>
</div>

## Was haben Sie beobachtet?

    --{{0}}--
Halten Sie Ihre Beobachtungen fest.

**1 · Antwort:** Was war beim zweiten Durchgang anders?

[[___ ___]]

<details>

<summary>✅ Musterantwort</summary>

Kürzer, einfacher, auf die Zielgruppe zugeschnitten und mit Verweis auf die Lehrkraft. Die Regeln aus der ersten Nachricht wirken wie ein Systemprompt für das ganze Gespräch.

</details>

    --{{1}}--
Zweite Frage.

      {{1}}
****************************************

**2 · Antwort:** Probieren Sie den Skill „Gefährdungsbeurteilung“ mit und ohne Arbeitsanweisung. Was liefert der Skill zusätzlich?

[[___ ___]]

<details>

<summary>✅ Musterantwort</summary>

Eine feste Form (Tabelle), die T-O-P-Reihenfolge, Ehrlichkeit bei unsicheren Rechtsgrundlagen („bitte prüfen“) und einen Prüfhinweis. Wiederverwendbar für viele Aufträge.

</details>

****************************************

    --{{2}}--
Dritte Frage.

      {{2}}
****************************************

**3 · Antwort:** Loop von Hand: Stimmt die Selbstprüfung des Modells mit Ihrer eigenen Zählung überein?

[[___ ___]]

<details>

<summary>✅ Musterantwort</summary>

Oft nicht. Modelle melden „erfüllt“, obwohl z. B. mehr als 220 Wörter oder nur 4 Aufgaben da sind. Gute Loops prüfen unabhängig: Checkliste, Programm oder Mensch.

</details>

****************************************

## Aufgabe 6 · Wie ein Agent arbeitet

    --{{0}}--
Ein Agent ist ein Sprachmodell plus Harness. So läuft eine Runde ab.

```mermaid @mermaid
flowchart LR
  S1["1 · Auftrag"] --> S2["2 · Vorschlag"]
  S2 --> S3["3 · Prüfung"]
  S3 --> S4["4 · Ausführung"]
```

    --{{1}}--
Zuerst der Auftrag.

      {{1}}
1. **Auftrag:** Ein Mensch gibt die Aufgabe und setzt die Regeln, z. B. „Erstelle aus dem Lehrplan eine Lernsituation und speichere sie im Ordner Unterricht“.

    --{{2}}--
Dann der Vorschlag des Modells.

      {{2}}
2. **Vorschlag:** Das Sprachmodell schreibt nur Text: eine Anfrage wie lies_datei oder schreibe_datei.

    --{{3}}--
Dann die Prüfung.

      {{3}}
3. **Prüfung:** Die Harness prüft die Anfrage gegen die Berechtigungen. Nicht erlaubt? Dann stoppt sie und fragt den Menschen.

    --{{4}}--
Erst dann wird gehandelt.

      {{4}}
4. **Ausführung:** Die Harness führt die erlaubte Aktion aus und gibt das Ergebnis zurück ins Kontextfenster. Die Runde beginnt von vorn, bis die Aufgabe erledigt ist.

## Ordnen Sie die Agenten-Runde

    --{{0}}--
Bringen Sie die vier Schritte in die richtige Reihenfolge.

**Ordnen:** Ziehen Sie jede Karte in die passende Lücke.

<!-- data-randomize data-show-partial-solution data-solution-button="2" -->
Schritt 1: [->[ Auftrag ]] → Schritt 2: [->[ Vorschlag ]] → Schritt 3: [->[ Prüfung ]] → Schritt 4: [->[ Ausführung ]]

## Aufgabe 7 · Do oder Don't?

    --{{0}}--
Was empfiehlt der UNESCO-Leitfaden Lehrkräften? Ein Vergleich.

<!-- data-type="none" -->
| Kriterium | Do | Don't |
|-----------|---------------|---------------|
| Daten | dienstlich freigegebene Werkzeuge nutzen, Daten anonymisieren | Namen, Noten oder Diagnosen in private KI-Konten eingeben |
| Prüfen | Ausgaben gegen Rahmenlehrplan, Normen und Sicherheitsregeln prüfen | Sicherheitsunterweisungen ungeprüft übernehmen |
| Bewerten | Lernprozesse sichtbar machen: Dokumentation, mündliche Erklärung, Praxis | KI-Detektoren als Beweis für Täuschung werten |
| Verantwortung | KI-Nutzung offenlegen und mit Lernenden besprechen | Entscheidungen über Noten oder Versetzung der KI überlassen |

    --{{1}}--
Zwei Beispiele aus dem Schulalltag.

      {{1}}
- **Do:** Lena lässt einen Entwurf erstellen, prüft ihn gegen den Rahmenlehrplan und kennzeichnet ihn als KI-unterstützt.
- **Don't:** Ein Kollege lädt die Klassenliste mit Fehlzeiten in einen kostenlosen Chatbot, um Elternbriefe zu schreiben.

    --{{2}}--
Ein häufiges Missverständnis.

      {{2}}
> [!WARNING] Häufiges Missverständnis
> „KI-Detektoren erkennen zuverlässig, ob ein Text von einer KI stammt.“ Das stimmt nicht: Sie irren häufig, besonders bei Nicht-Muttersprachler:innen. Ein Verdacht ist kein Beweis.

    --{{3}}--
Ordnen Sie die vier Situationen zu.

      {{3}}
****************************************

**Entscheiden:** Was passt zu welcher Aussage?

<!-- data-hint-button="1" data-solution-button="2" data-show-partial-solution -->
[(Do) (Don't)]
[       (X)             ( )      ] Lena testet ein KI-Werkzeug vorab mit der Fachsprache ihres Lernfelds.
[       ( )             (X)      ] Eine Lehrkraft lässt Projektberichte von einer KI benoten und übernimmt die Noten ungeprüft.
[       (X)             ( )      ] Die Klasse vereinbart gemeinsam, wann KI bei der Projektarbeit erlaubt ist und wie sie angegeben wird.
[       ( )             (X)      ] Ein Lernender soll für eine Hausaufgabe ein privates Konto bei einem Anbieter mit Altersgrenze 18 anlegen.
[[?]] Fragen Sie: Bleibt die Verantwortung beim Menschen? Sind Daten und Zugang fair geregelt?
***
Testen und gemeinsame Regeln sind Dos. Ungeprüfte KI-Noten und erzwungene private Konten sind Don'ts.
***

****************************************

## Aufgabe 8 · KI in der Projektarbeit?

    --{{0}}--
Ein echtes Dilemma aus dem Schulalltag.

Ihre Klasse schreibt eine Projektdokumentation, die benotet wird. Sollen Lernende KI-Werkzeuge dafür nutzen dürfen?

**Abstimmen (vorher):** Welche Position vertreten Sie?

[(a)] Ja, mit Regeln: offenlegen, Prozess dokumentieren, mündlich erklären
[(b)] Nein, die Dokumentation entsteht ohne KI
[(unentschieden)] Unentschieden

    --{{1}}--
Denken Sie zuerst allein nach.

      {{1}}
> [!TIP] 🧠 Allein denken · 1 Min.
> Notieren Sie zwei Argumente für Ihre Position. Denken Sie an die fünf Stufen des KI-Einsatzes (KI-unabhängig bis KI-zentriert).

    --{{2}}--
Dann tauschen Sie sich aus.

      {{2}}
> [!TIP] 👥 Zu zweit · 3 Min.
> Vergleichen Sie mit Ihrer Nachbarin oder Ihrem Nachbarn. Welches Argument wiegt am schwersten, welches Lernziel steht dahinter?

    --{{3}}--
Und teilen Sie Ihr Ergebnis.

      {{3}}
> [!TIP] 📣 Teilen · 5 Min.
> Jedes Paar nennt sein stärkstes Argument in einem Satz.

## Und jetzt?

    --{{0}}--
Stimmen Sie noch einmal ab: Hat sich Ihre Meinung verändert?

**Abstimmen (nachher):** Welche Position vertreten Sie jetzt?

[(a)] Ja, mit Regeln: offenlegen, Prozess dokumentieren, mündlich erklären
[(b)] Nein, die Dokumentation entsteht ohne KI
[(unentschieden)] Unentschieden

    --{{1}}--
Welches Argument hat Sie am meisten überzeugt?

      {{1}}
****************************************

**Teilen:** Welches Argument hat Sie am meisten überzeugt?

[[___ ___]]

****************************************

## Rückblick

    --{{0}}--
Zum Abschluss der beiden Sitzungen: Was nehmen Sie mit?

**Reflektieren:** Was ist das Wichtigste, das Sie gelernt haben – und was ist noch unklar?

[[___ ___ ___]]

    --{{1}}--
Haken Sie ab, was Sie jetzt können.

      {{1}}
****************************************

**Abhaken:** Was können Sie jetzt?

- [ ] Ich kann einen Prompt mit Rolle, Aufgabe, Kontext, Format und Beispiel schreiben.
- [ ] Ich kann erklären, was ein Agent ist und wo die Kontrolle liegt.
- [ ] Ich kann begründen, wann ich KI im Unterricht einsetze und wann nicht.

****************************************

    --{{2}}--
Und zum Schluss: Wie hilfreich waren die beiden Sitzungen für Sie?

      {{2}}
****************************************

**Feedback:** Wie hilfreich war die Veranstaltung für Sie?

[(1 stimme zu)(2 eher ja)(3 neutral)(4 eher nein)(5 stimme nicht zu)]
[                                                                   ] Das Tempo war angemessen.
[                                                                   ] Die Erklärungen waren verständlich.
[                                                                   ] Die Beispiele haben mir beim Verstehen geholfen.
[                                                                   ] Die interaktiven Teile waren hilfreich.

****************************************

## Wie es weitergeht

    --{{0}}--
Praktisch geht es direkt weiter: Von 11 bis 12 Uhr folgt die Praktische Übung in Claude mit Vivien Flohrentina. Zum Weiterarbeiten im eigenen Tempo gibt es eine Selbstlerneinheit, die zeigt, wie Sie diese Grundlagen in einem konkreten Werkzeug nutzen.

<!-- style="max-width:100%;width:60%;display:block;margin:0 auto;" -->
![Eine Brücke von „KI verstehen“ zu „KI praktisch nutzen“](img/bruecke.svg "Grafik: OVGU, CC BY 4.0")

> [!IMPORTANT] Zum Weiterdenken
> Kontextfenster, Systemprompt, Skills und Agenten: Wie sehen diese Bausteine in einem konkreten KI-Assistenten aus – und wie nutze ich sie als Lehrkraft effizient?

*Praktische Übung in Claude: Mo 14.12.2026, 11:00–12:00, mit Vivien Flohrentina · Selbstlerneinheit im eigenen Tempo, ohne festen Termin · [Handout „Brücke“](https://github.com/OVGU-VET-TechEd/KI_Einfuehrung_Referendariat/blob/main/materialien/Bruecke_Crashkurs.md)*
