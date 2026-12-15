<!--
author:   Dr. Hannes Tegelbeckers
email:    Professur für Ingenieurpädagogik und Didaktik der technischen Bildung · OVGU Magdeburg
version:  1.0.0
language: de
narrator: Deutsch Female
mode:     Presentation
comment:  Selbstlernmodul zur KI-Einführung im Referendariat an berufsbildenden und allgemeinbildenden Schulen, erzählt als Geschichte einer Lehrkraft, die KI verstehen will, bevor sie entscheidet.

import:   https://raw.githubusercontent.com/LiaTemplates/mermaid_template/0.1.4/README.md
-->

# KI verstehen und anwenden – Selbstlernmodul

Mit Lena durch die KI-Einführung · Hauptseminar Referendariat 2026 · ca. 120 Minuten in fünf Etappen · [Website mit Präsentationen](https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/)

## Lena und der Auftrag der Schulleitung

    --{{0}}--
Montag, sieben Uhr vierzig, im Lehrerzimmer einer berufsbildenden Schule. Die Schulleitung bittet Lena, in der neuen AG KI mitzuarbeiten. Bis zum Halbjahr soll die AG einen Vorschlag machen, wie die Schule mit KI umgeht.

<!-- style="max-width:100%;width:70%;display:block;margin:0 auto;" -->
![Lena, Lehrkraft im Vorbereitungsdienst, am Schreibtisch mit Laptop und der Frage: Was muss ich verstehen, bevor ich über KI entscheide?](img/lena.svg "Lena (fiktive Person) · Grafik: OVGU, CC BY 4.0")

Lena unterrichtet Elektrotechnik und Deutsch. Ihre Auszubildenden lassen Berichtshefte längst von Chatbots formulieren. Im Lehrerzimmer hört sie zwei Meinungen: „Sofort verbieten!“ und „Lasst sie doch, die Zukunft ist eh KI.“ Lena merkt: Beides ist zu schnell. **Bevor sie entscheidet, will sie verstehen.** Begleiten Sie Lena durch fünf Etappen – jede endet mit einem Eintrag in ihrem Notizbuch.

*Selbstlernmodul zur KI-Einführung · Hauptseminar Referendariat · OVGU Magdeburg*

    --{{1}}--
Das erwartet Sie.

      {{1}}
****************************************

**Heute werden Sie:**

- Orientierung finden: Rahmenwerke, Literatur und offene Bildungsmaterialien
- verstehen, wie Sprachmodelle arbeiten, warum sie irren und wo Daten hinfließen
- Prompts und Agenten sicher nutzen und eine begründete Entscheidung vorbereiten

****************************************

    --{{2}}--
Wo stehen Sie gerade?

      {{2}}
****************************************

**Selbsteinschätzung:** Wie vertraut sind Sie mit dem Thema Künstliche Intelligenz in der Schule?

[(1)] Neu für mich
[(2)] Davon gehört
[(3)] Schon genutzt
[(4)] Ich bin sicher darin

****************************************

## Lenas Weg in fünf Etappen

    --{{0}}--
Lenas Weg folgt dem UNESCO-Leitfaden für berufsbildende Einrichtungen: erst die Lage verstehen, dann schrittweise handeln.

```mermaid @mermaid
flowchart LR
  M1["1 · Orientierung"] --> M2["2 · Material und OER"]
  M2 --> M3["3 · Sprachmodelle"]
  M3 --> M4["4 · Prompts und Agenten"]
  M4 --> M5["5 · Regeln und Werkzeuge"]
  M5 --> E(["🎯 Lenas Vorschlag"])
```

    --{{1}}--
Unterwegs gewinnen Sie Wissen, Können und eine Haltung.

      {{1}}
<div>

<!-- data-type="none" -->
| Wissen | Können | Haltung |
|------|--------|-------|
| Die fünf Aspekte des UNESCO-Rahmenwerks nennen | Einen Prompt mit allen Bausteinen schreiben | Menschliche Verantwortung vor Technik stellen |
| Token, Kontextfenster und Gewichte erklären | KI-Ausgaben fachlich prüfen und kennzeichnen | Datenschutz und Fairness als Teil der Fachlichkeit sehen |

</div>

    --{{2}}--
Können Sie die Karte lesen?

      {{2}}
****************************************

**Entscheiden:** Welche Etappe kommt direkt vor „Prompts und Agenten“?

<!-- data-hint-button="1" data-solution-button="2" -->
- [(X)] Sprachmodelle
- [( )] Orientierung
- [( )] Regeln und Werkzeuge
[[?]] Folgen Sie den Pfeilen von links nach rechts.
***
Erst verstehen, wie ein Sprachmodell arbeitet, dann gezielt mit ihm arbeiten.
***

****************************************

## Etappe 1 · Wo fange ich an?

    --{{0}}--
Etappe eins. Lena sucht einen Ausgangspunkt und stößt auf den neuen UNESCO-Leitfaden für berufsbildende Einrichtungen.

<!-- style="max-width:100%;width:60%;display:block;margin:0 auto;" -->
![Lena mit Laptop und der Frage, was sie verstehen muss](img/lena.svg "Grafik: OVGU, CC BY 4.0")

Die AG KI hat drei Wochen Zeit. Ein Kollege möchte sofort Lizenzen für ein KI-Tool kaufen, eine Kollegin will erst einmal alles verbieten. Lena liest im Leitfaden „Integrating AI in TVET“ von UNESCO-UNEVOC (2026).

    --{{1}}--
Ein Satz bleibt ihr im Kopf.

      {{1}}
> The integration of AI in TVET is best understood as a multi-year, systemic process rather than a single technology procurement.
>
> -- Yang, Wu & Tegelbeckers (2026): Integrating AI in TVET, Kap. 4.4 (CC BY-SA)

    --{{2}}--
Damit stellt sich eine Frage.

      {{2}}
> [!IMPORTANT] Problem
> Wenn KI kein Produkt ist, das man kauft – womit beginnt eine Schule dann sinnvoll?

## Vorhersagen, beobachten, erklären

    --{{0}}--
Was glauben Sie?

**Vorhersage:** Was empfiehlt der Leitfaden als ersten Schritt?

<!-- data-hint-button="1" data-solution-button="2" -->
- [(X)] Eine Bestandsaufnahme: Was kann die Schule schon, wo fehlt es?
- [( )] Ein KI-Werkzeug für alle Fächer gleichzeitig einführen
- [( )] KI verbieten, bis die Rechtslage endgültig geklärt ist
[[?]] Phase 1 des Leitfadens heißt „Diagnosing and leveraging existing capacity“.

    --{{1}}--
Das steht im Leitfaden.

      {{1}}
> [!NOTE] Beobachtung
> Der Leitfaden beschreibt vier Phasen: 1 Bestandsaufnahme und vorhandene Stärken nutzen, 2 risikoarme Anwendungen mit hohem Nutzen, 3 pädagogische Integration vertiefen, 4 das Ökosystem auf Systemebene aufbauen. Phase 1 kann ohne jede neue Technik auskommen: Ihr Wert liegt in der Klarheit.

    --{{2}}--
Erklären Sie mit eigenen Worten.

      {{2}}
****************************************

**Erklären:** Warum ist eine Bestandsaufnahme klüger als ein schneller Kauf oder ein Verbot? Was würden Sie an Ihrer Schule zuerst erheben?

[[___ ___ ___]]

****************************************

## Zwei Kompasse für Lena

    --{{0}}--
Lena findet zwei UNESCO-Dokumente, die sich ergänzen: das AI Competency Framework for Teachers (2024) und den Leitfaden Integrating AI in TVET (2026).

<!-- data-type="none" -->
| Kriterium | UNESCO-Rahmenwerk 2024 | UNESCO-Leitfaden 2026 |
|-----------|---------------|---------------|
| Für wen? | für die einzelne Lehrkraft | für die ganze Einrichtung: Leitung, Lehrkräfte, Technik, Partner |
| Was beschreibt es? | 15 Kompetenzen in 5 Aspekten und 3 Stufen (Aneignen, Vertiefen, Gestalten) | Prinzipien, vier Einführungsphasen und acht Handlungsfelder von Governance bis Evaluation |
| Kernaussage | Menschenzentrierte Haltung und Ethik kommen vor Werkzeugwissen | Die Lehrkraft bleibt pädagogische Entscheidungsinstanz, KI muss einem Lernziel dienen |
| Nutzen für Lena | Eigene Lernprioritäten setzen: zuerst die Stufe Aneignen in allen Aspekten | Den Vorschlag der AG strukturieren, z. B. mit dem Readiness-Werkzeug im Anhang A |

    --{{1}}--
Zwei Beispiele für die Nutzung.

      {{1}}
- **UNESCO-Rahmenwerk 2024:** Lena schätzt sich in den 5 Aspekten ein und merkt: Bei Ethik und Datenschutz hat sie Lücken.
- **UNESCO-Leitfaden 2026:** Die AG bewertet die Schule in sieben Dimensionen, von Leitung und Governance bis Finanzierung.

    --{{2}}--
Ein Missverständnis.

      {{2}}
> [!WARNING] Häufiges Missverständnis
> „KI-Kompetenz heißt, viele Tools zu kennen.“ Beide Dokumente sagen das Gegenteil: Werkzeugwissen ist nur ein Teil eines Aspekts. Haltung, Ethik, Pädagogik und eigene Weiterentwicklung wiegen mindestens so schwer.

    --{{3}}--
Welcher Kompass passt zu welcher Frage?

      {{3}}
****************************************

**Entscheiden:** Was passt zu welcher Aussage?

<!-- data-hint-button="1" data-solution-button="2" data-show-partial-solution -->
[(UNESCO-Rahmenwerk 2024) (UNESCO-Leitfaden 2026)]
[       (X)             ( )      ] Welche KI-Kompetenzen brauche ich als Lehrkraft zuerst?
[       ( )             (X)      ] In welcher Reihenfolge sollte unsere Schule KI einführen?
[       (X)             ( )      ] Wie entwickle ich mich von der Anwendung zur eigenen Gestaltung mit KI weiter?
[       ( )             (X)      ] Wer an unserer Schule ist für Datenschutz bei KI-Werkzeugen verantwortlich?
[[?]] Geht es um die eigene Person oder um die Organisation?
***
Fragen zur eigenen Kompetenz beantwortet das Rahmenwerk, Fragen zur Organisation der Leitfaden.
***

****************************************

## Wer regelt was?

    --{{0}}--
Wer regelt was? Ergänzen Sie den Text.

**Ergänzen:**

<!-- data-hint-button="1" data-solution-button="2" data-show-partial-solution -->
Das UNESCO-Rahmenwerk für Lehrkräfte ordnet 15 Kompetenzen in fünf Aspekte und [[ (drei Stufen) | zwei Stufen | fünf Stufen ]] . Seit Februar 2025 verlangt Artikel [[4]]der europäischen KI-Verordnung, dass Organisationen, die KI einsetzen, für ausreichende KI-Kompetenz ihres Personals sorgen. Die Kultusministerkonferenz empfiehlt 2024 einen [->[ (kritisch-konstruktiven) | verbietenden ]]Umgang mit KI in der Schule.
[[?]] Die Folien „UNESCO-Rahmenwerk“ und „Wer regelt was?“ auf der Website helfen.

    --{{1}}--
Nun vier Aussagen zum UNESCO-Leitfaden für berufsbildende Einrichtungen.

      {{1}}
****************************************

**Entscheiden:** Richtig oder falsch?

<!-- data-hint-button="1" data-solution-button="2" data-show-partial-solution -->
[(richtig) (falsch)]
[  (X)    ( )  ] Laut UNESCO-Leitfaden bleibt die Lehrkraft die wichtigste pädagogische Entscheidungsinstanz.
[  ( )    (X)  ] Der Leitfaden empfiehlt, KI möglichst gleichzeitig in allen Bereichen einer Schule einzuführen.
[  (X)    ( )  ] Jedes KI-Werkzeug sollte sich durch seinen Beitrag zu einem konkreten Lernziel begründen lassen.
[  ( )    (X)  ] Wenn eine KI eine Note vorschlägt, trägt die KI die Verantwortung für die Entscheidung.
[[?]] Denken Sie an die fünf Kernprinzipien und an das Phasenmodell des Leitfadens.
***
Der Leitfaden setzt auf menschliche Verantwortung, pädagogische Zweckbindung und eine schrittweise Einführung in vier Phasen.
***

****************************************

## Was lese ich zuerst?

    --{{0}}--
Lena hat wenig Zeit. Sie sucht sich vier Texte aus, die ihr den Einstieg erleichtern.

**Welche Literatur gibt mir in wenigen Stunden einen soliden Überblick?**

    --{{1}}--
Ein Rahmentext.

      {{1}}
- Rahmen: UNESCO (2024) AI competency framework for teachers und der Leitfaden „Integrating AI in TVET“ (2026), beide offen lizenziert

    --{{2}}--
Ein Text für Deutschland.

      {{2}}
- Deutschland: KMK-Handlungsempfehlung (2024) und das SWK-Impulspapier zu Large Language Models (2024)

    --{{3}}--
Ein Technik-Erklärer.

      {{3}}
- Technik: Stephen Wolfram (2023) „What Is ChatGPT Doing … and Why Does It Work?“ oder das 3Blue1Brown-Video zu LLMs

    --{{4}}--
Ein Didaktik-Text.

      {{4}}
- Didaktik: Kasneci et al. (2023) „ChatGPT for good?“ und Mollick & Mollick (2023) „Assigning AI“

    --{{5}}--
Warum diese Auswahl?

      {{5}}
> [!TIP] Warum das wichtig ist
> Ein Rahmen-, ein Technik- und ein Didaktiktext genügen für den Start. Die vollständige, kommentierte Liste mit Links finden Sie auf der [Website](https://ovgu-vet-teched.github.io/KI_Einfuehrung_Referendariat/#literatur).

    --{{6}}--
Was kennen Sie schon?

      {{6}}
****************************************

**Markieren:** Was davon kennen Sie schon? (mehrere möglich)

[[a1]] Rahmen: UNESCO (2024) AI competency framework for teachers und der Leitfaden „Integrating AI in TVET“ (2026), beide offen lizenziert
[[a2]] Deutschland: KMK-Handlungsempfehlung (2024) und das SWK-Impulspapier zu Large Language Models (2024)
[[a3]] Technik: Stephen Wolfram (2023) „What Is ChatGPT Doing … and Why Does It Work?“ oder das 3Blue1Brown-Video zu LLMs
[[a4]] Didaktik: Kasneci et al. (2023) „ChatGPT for good?“ und Mollick & Mollick (2023) „Assigning AI“

****************************************

## Etappe 2 · Nicht alles neu erfinden

    --{{0}}--
Etappe zwei. Lena will Material nicht jedes Mal neu von der KI erzeugen lassen. Sie entdeckt offene Bildungsmaterialien.

<div style="display:flex;gap:1.5rem;flex-wrap:wrap;align-items:center;">
<div style="flex:1 1 260px;">

![Logo der Open Educational Resources: eine offene Hand und ein Buch](https://commons.wikimedia.org/wiki/Special:FilePath/Global_Open_Educational_Resources_Logo.svg?width=480 "Global OER Logo · Jonathasmello · CC BY 3.0 · Wikimedia Commons")

</div>
<div style="flex:2 1 320px;">

**Open Educational Resources (OER)** sind Lehr- und Lernmaterialien, die unter einer offenen Lizenz stehen oder gemeinfrei sind. Sie dürfen kostenlos genutzt, angepasst und weitergegeben werden (UNESCO-Empfehlung zu OER, 2019). Für Lehrkräfte heißt das: geprüftes Material als Basis, die KI hilft beim Anpassen an die eigene Klasse – und das Ergebnis kann wieder geteilt werden. Fundorte: [OERSI](https://oersi.org), [twillo](https://www.twillo.de), [WirLernenOnline](https://wirlernenonline.de), [ZUM-Unterrichten](https://unterrichten.zum.de), [Mundo](https://mundo.schule).

</div>
</div>

    --{{1}}--
Merken Sie sich das.

      {{1}}
> [!NOTE] Kernaussage
> OER plus KI: Geprüftes offenes Material ist eine bessere Grundlage als ein leerer Prompt. Lizenz prüfen, Quelle nennen (TULLU), KI-Anteil kennzeichnen.

    --{{2}}--
Eine kurze Frage zum Start.

      {{2}}
****************************************

**Eingeben:** Wofür steht das Kürzel CC in Lizenzen wie CC BY 4.0? (zwei Wörter, englisch)

<!-- data-hint-button="1" data-solution-button="2" -->
[[Creative Commons]]
[[?]] Eine gemeinnützige Organisation, die Standardlizenzen für offene Inhalte anbietet.
<script>
const given = `@input`.trim().toLowerCase()
// ADAPT: add further accepted spellings
const accepted = ["Creative Commons"]
accepted.map(a => a.trim().toLowerCase()).includes(given)
</script>
***
Creative Commons. BY heißt Namensnennung, SA gleiche Bedingungen, NC nicht kommerziell, ND keine Bearbeitung.
***

****************************************

## OER und Lizenzen prüfen

    --{{0}}--
Drei Fragen zu offenen Bildungsmaterialien.

**1 · Eine Antwort wählen:** Ein Arbeitsblatt steht unter CC BY-SA 4.0. Sie ändern es für Ihre Klasse. Unter welcher Lizenz dürfen Sie Ihre Fassung weitergeben?

<!-- data-hint-button="1" data-solution-button="2" -->
- [( )] Unter jeder Lizenz, die Sie wählen
- [(X)] Unter CC BY-SA (gleiche Bedingungen)
- [( )] Gar nicht, Bearbeitungen sind verboten
[[?]] SA steht für „Share Alike“, also Weitergabe unter gleichen Bedingungen.
***
Richtig. Bearbeitungen sind erlaubt, müssen aber wieder unter CC BY-SA stehen, mit Namensnennung.
***

    --{{1}}--
Was gehört zu einer korrekten Lizenzangabe?

      {{1}}
****************************************

**2 · Alle zutreffenden wählen:** Welche Angaben verlangt die TULLU-Regel? (mehrere richtig)

<!-- data-hint-button="1" data-solution-button="2" -->
- [[X]] Titel und Urheber:in
- [[ ]] Datum des Downloads
- [[X]] Lizenz mit Link und Ursprungsort
- [[ ]] Name der Schule, die das Material nutzt
[[?]] TULLU = Titel, Urheber, Lizenz, Link zur Lizenz, Ursprungsort.
***
Titel, Urheber:in, Lizenz, Link zur Lizenz und Ursprungsort (Fundort) machen eine Angabe vollständig.
***

****************************************

    --{{2}}--
Und das Kürzel für die Vervielfältigungs- und Bearbeitungsrechte nach Wiley?

      {{2}}
****************************************

**3 · Eingeben:** Wie viele R umfasst David Wileys Definition offener Inhalte (Retain, Reuse, Revise, Remix, Redistribute)? Geben Sie die Zahl ein.

<!-- data-hint-button="1" data-solution-button="2" -->
[[5]]
[[?]] Zählen Sie die englischen Verben in Klammern.
<script>
const given = `@input`.trim().toLowerCase()
// ADAPT: add further accepted spellings
const accepted = ["5"]
accepted.map(a => a.trim().toLowerCase()).includes(given)
</script>
***
Die 5R: behalten, nutzen, bearbeiten, neu mischen, weitergeben.
***

****************************************

## Etappe 3 · Wie ein Sprachmodell entsteht

    --{{0}}--
Etappe drei. Lena hat eine KI nach dem Personenschutz gefragt und eine sehr überzeugte, aber falsche Antwort bekommen. Warum? Dazu muss sie verstehen, wie ein Sprachmodell entsteht.

```mermaid @mermaid
flowchart LR
  S1["1 · Vortraining"] --> S2["2 · Feinabstimmung"]
  S2 --> S3["3 · Ausrichtung"]
  S3 --> S4["4 · Nutzung"]
```

    --{{1}}--
Erstens.

      {{1}}
1. **Vortraining:** Vortraining: Das Modell liest riesige Textmengen und lernt, das nächste Token vorherzusagen. Dabei werden Milliarden Gewichte (Parameter) eingestellt. Wissen steckt danach als statistisches Muster in den Gewichten, nicht als Datenbank.

    --{{2}}--
Zweitens.

      {{2}}
2. **Feinabstimmung:** Feinabstimmung: Mit ausgewählten Beispielen lernt das Modell, Anweisungen zu folgen und als Assistent zu antworten.

    --{{3}}--
Drittens.

      {{3}}
3. **Ausrichtung:** Ausrichtung: Menschen bewerten Antworten, das Modell lernt daraus (z. B. RLHF). So werden Antworten hilfreicher und vorsichtiger – aber nicht automatisch wahrer.

    --{{4}}--
Viertens.

      {{4}}
4. **Nutzung:** Nutzung (Inferenz): Die Gewichte sind jetzt fest. Das Modell erzeugt Token für Token die wahrscheinlichste Fortsetzung des Kontextfensters. Neues lernt es dabei nicht.

## Ordnen Sie den Lebenslauf eines Modells

    --{{0}}--
Bringen Sie die vier Schritte in die richtige Reihenfolge.

**Ordnen:** Ziehen Sie jede Karte in die passende Lücke.

<!-- data-randomize data-show-partial-solution data-solution-button="2" -->
Schritt 1: [->[ Vortraining ]] → Schritt 2: [->[ Feinabstimmung ]] → Schritt 3: [->[ Ausrichtung ]] → Schritt 4: [->[ Nutzung ]]

## Token: Wie ein Modell Text sieht

    --{{0}}--
Sprachmodelle lesen keine Wörter, sondern Token, also Wortstücke. Das Programm schätzt die Anzahl mit einer Faustregel.

Das Programm zerlegt den Satz grob in Wortstücke: lange Wörter werden in Stücke zu höchstens 6 Zeichen geteilt, Satzzeichen zählen einzeln. Echte Tokenizer arbeiten mit gelernten Wortlisten, die Größenordnung stimmt aber.

**Ausprobieren:** Klicken Sie auf ▶ unter dem Code. Sie können den Code ändern und erneut ausführen.

```js
const satz = "Die Gefährdungsbeurteilung für den Lötarbeitsplatz ist unvollständig."
const stuecke = []
for (const teil of satz.match(/[A-Za-zÄÖÜäöüß]+|[0-9]+|[^\sA-Za-zÄÖÜäöüß0-9]/g)) {
  for (let i = 0; i < teil.length; i += 6) stuecke.push(teil.slice(i, i + 6))
}
console.log(stuecke.join(" | "))
console.log("Anzahl Token (geschätzt): " + stuecke.length)
```
<script>
@input
""
</script>

    --{{1}}--
Lesen Sie das Ergebnis ab.

      {{1}}
****************************************

**Ablesen:** Wie viele Token schätzt das Programm für den Beispielsatz?

<!-- data-hint-button="1" data-solution-button="2" -->
[[15]]
[[?]] Die Zahl steht in der letzten Zeile der Ausgabe.
<script>
const v = parseFloat(`@input`.replace(",", "."))
const ref = parseFloat("15")
// ADAPT: relative tolerance (0.01 = 1 %)
Math.abs(v - ref) <= 0.01 * Math.abs(ref)
</script>

****************************************

    --{{2}}--
Jetzt ändern Sie selbst etwas.

      {{2}}
****************************************

**Basis:** Ersetzen Sie den Satz durch „Der Schutzleiter ist grün-gelb.“ Braucht der Satz mehr oder weniger Token pro Wort als der lange Satz?

<details>

<summary>💡 Hinweis 1</summary>

Ändern Sie nur den Text zwischen den Anführungszeichen in der ersten Zeile.

</details>
<details>

<summary>✅ Lösung</summary>

Kurze, häufige Wörter brauchen weniger Token pro Wort. Lange Komposita wie „Gefährdungsbeurteilung“ werden in viele Stücke zerlegt. Deutsch braucht deshalb oft mehr Token als Englisch.

</details>

**Extra:** Vergleichen Sie mit einem echten Tokenizer (https://tiktokenizer.vercel.app): Wie weit liegt die Faustregel daneben?

<details>

<summary>✅ Lösung</summary>

Echte Tokenizer kennen häufige Wortteile („Gefähr“, „dungs“, „beurteilung“) und liegen meist in derselben Größenordnung. Faustregel für Deutsch: etwa 1,5 bis 2 Token pro Wort.

</details>

****************************************

## Temperatur: Wie zufällig antwortet KI?

    --{{0}}--
Ein Sprachmodell bewertet jedes mögliche nächste Wort. Die Temperatur bestimmt, wie stark es auf den Favoriten setzt.

**Vorhersage:** Sie erhöhen die Temperatur von 0,2 auf 1,5. Was passiert mit der Wahrscheinlichkeit des wahrscheinlichsten nächsten Wortes?

<!-- data-hint-button="1" data-solution-button="2" -->
- [( )] Sie steigt
- [(X)] Sie sinkt, die Antworten werden vielfältiger
- [( )] Sie bleibt gleich
[[?]] Hohe Temperatur bedeutet: mehr Zufall, mehr Überraschung.

    --{{1}}--
Verschieben Sie die Regler. Das Modell rechnet mit fünf Kandidaten, von denen einer klar vorne liegt.

      {{1}}
****************************************

**Ausprobieren:** Bewegen Sie die Regler.

Temperatur T: <script input="range" min="0.1" max="2" step="0.1" value="0.7" default="0.7" output="p1" aria-label="Temperatur T">@input</script>

Vorsprung des Favoriten (Logit): <script input="range" min="0.5" max="5" step="0.5" value="2" default="2" output="p2" aria-label="Vorsprung des Favoriten (Logit)">@input</script>

<script>
const model = (p1, p2) => 100 / (1 + 4 * Math.exp(-p2 / p1))
const corners = [model(0.1, 0.5), model(0.1, 5),
                 model(2, 0.5), model(2, 5)]
const maxResult = Math.max(...corners.map(Math.abs)) || 1
const p1 = parseFloat(@input(`p1`))
const p2 = parseFloat(@input(`p2`))
const result = model(p1, p2)
const pct = Math.min(100, 100 * Math.abs(result) / maxResult).toFixed(1)
"LIASCRIPT: <!-- data-type=\"none\" -->\n" +
"| Temperatur T | Vorsprung des Favoriten (Logit) | Wahrscheinlichkeit des Favoriten |\n|---|---|---|\n" +
"| " + p1 + " | " + p2 + " | **" + result.toFixed(1) + " %** |\n\n" +
"<div style=\"background:#dee2e6;border-radius:4px;max-width:420px;\"><div style=\"background:#0b7285;height:12px;border-radius:4px;width:" + pct + "%;\"></div></div>"
</script>

****************************************

    --{{2}}--
Erste Erkundung.

      {{2}}
**Erkunden 1:** Setzen Sie den Vorsprung auf 2. Bei welcher Temperatur liegt der Favorit unter 50 %?

    --{{3}}--
Zweite Erkundung.

      {{3}}
****************************************

**Erkunden 2:** Setzen Sie die Temperatur auf 0,1. Warum gibt das Modell dann fast immer dieselbe Antwort?

> [!NOTE] Kernaussage
> Ein Sprachmodell würfelt aus Wahrscheinlichkeiten. Niedrige Temperatur: verlässlich, aber eintönig. Hohe Temperatur: kreativ, aber fehleranfälliger. Wahr oder falsch kennt das Modell dabei nicht.

****************************************

## Gewichte: Passt das Modell auf meinen Laptop?

    --{{0}}--
Die Gewichte eines Modells müssen in den Arbeitsspeicher passen. Wie groß das ist, hängt von der Zahl der Parameter und der Genauigkeit ab, mit der jedes Gewicht gespeichert wird.

**Vorhersage:** Ein offenes Modell mit 8 Milliarden Parametern wird mit 4 Bit pro Gewicht gespeichert. Wie viel Speicher braucht es ungefähr?

<!-- data-hint-button="1" data-solution-button="2" -->
- [( )] etwa 32 GB
- [(X)] etwa 5 GB
- [( )] etwa 500 MB
[[?]] 8 Milliarden mal 4 Bit, geteilt durch 8 Bit pro Byte – plus etwas Puffer.

    --{{1}}--
Probieren Sie verschiedene Modellgrößen aus. Das Ergebnis enthält 20 Prozent Puffer für die Laufzeit.

      {{1}}
****************************************

**Ausprobieren:** Bewegen Sie die Regler.

Parameter in Milliarden: <script input="range" min="1" max="70" step="1" value="8" default="8" output="p1" aria-label="Parameter in Milliarden">@input</script>

Bit pro Gewicht: <script input="range" min="4" max="16" step="4" value="4" default="4" output="p2" aria-label="Bit pro Gewicht">@input</script>

<script>
const model = (p1, p2) => p1 * p2 / 8 * 1.2
const corners = [model(1, 4), model(1, 16),
                 model(70, 4), model(70, 16)]
const maxResult = Math.max(...corners.map(Math.abs)) || 1
const p1 = parseFloat(@input(`p1`))
const p2 = parseFloat(@input(`p2`))
const result = model(p1, p2)
const pct = Math.min(100, 100 * Math.abs(result) / maxResult).toFixed(1)
"LIASCRIPT: <!-- data-type=\"none\" -->\n" +
"| Parameter in Milliarden | Bit pro Gewicht | Speicherbedarf |\n|---|---|---|\n" +
"| " + p1 + " | " + p2 + " | **" + result.toFixed(1) + " GB** |\n\n" +
"<div style=\"background:#dee2e6;border-radius:4px;max-width:420px;\"><div style=\"background:#0b7285;height:12px;border-radius:4px;width:" + pct + "%;\"></div></div>"
</script>

****************************************

    --{{2}}--
Erste Erkundung.

      {{2}}
**Erkunden 1:** Ein Laptop mit 16 GB Arbeitsspeicher: Bis zu welcher Modellgröße reicht er bei 4 Bit? Und bei 16 Bit?

    --{{3}}--
Zweite Erkundung.

      {{3}}
****************************************

**Erkunden 2:** Die größten Cloud-Modelle haben vermutlich Hunderte Milliarden Parameter. Warum laufen sie nicht auf einem Schulrechner?

> [!NOTE] Kernaussage
> Gewichte sind das gelernte Wissen des Modells in Zahlen. Kleine offene Modelle (wenige Milliarden Parameter, 4 Bit) laufen lokal und offline – große Modelle brauchen ein Rechenzentrum.

****************************************

## Video: Sprachmodelle in 8 Minuten

    --{{0}}--
Ein kurzes, sehr anschauliches Video von 3Blue1Brown. Es ist englisch, deutsche Untertitel lassen sich auf YouTube einschalten.

> [!TIP] Achten Sie auf
> 1. Was berechnet das Modell für jedes mögliche nächste Wort?
> 2. Wie kommen die Parameter zu ihren Werten – stellt sie jemand von Hand ein?

!?[Animation, wie ein großes Sprachmodell Wahrscheinlichkeiten für das nächste Wort berechnet](https://www.youtube.com/watch?v=LPZh9BOjkQs "3Blue1Brown (2024): Large Language Models explained briefly · ca. 8 Min. · englisch")

<details>

<summary>Zusammenfassung des Videos (Text)</summary>

Ein Sprachmodell ist eine mathematische Funktion, die für jedes mögliche nächste Wort eine Wahrscheinlichkeit berechnet. Die Hunderte Milliarden Parameter werden nicht von Menschen gesetzt, sondern im Training schrittweise angepasst. Transformer verarbeiten Text parallel und nutzen Aufmerksamkeit (Attention), um Wörter im Zusammenhang zu deuten. Am Ende wird aus den Wahrscheinlichkeiten ein Wort ausgewählt, und das wiederholt sich.

</details>

    --{{1}}--
Was haben Sie gesehen?

      {{1}}
****************************************

**Entscheiden:** Was berechnet das Modell für jedes mögliche nächste Wort?

<!-- data-hint-button="1" data-solution-button="2" -->
- [( )] Ob das Wort wahr ist
- [(X)] Eine Wahrscheinlichkeit
- [( )] Die Quelle, aus der das Wort stammt
[[?]] Das Modell legt sich nicht fest, es verteilt Gewicht auf viele Kandidaten.
***
Genau: eine Wahrscheinlichkeit. Wahrheit oder Quellen kennt das Modell dabei nicht.
***

****************************************

    --{{2}}--
Und ein Fachbegriff.

      {{2}}
****************************************

**Eingeben:** Wie heißen die Milliarden Zahlen, die im Training angepasst werden? (ein Wort, auch „Gewichte“ genannt)

<!-- data-hint-button="1" data-solution-button="2" -->
[[Parameter]]
[[?]] Das Wort steckt im Begriff „8B-Modell“: 8 Milliarden davon.
<script>
const given = `@input`.trim().toLowerCase()
// ADAPT: add further accepted spellings
const accepted = ["Parameter"]
accepted.map(a => a.trim().toLowerCase()).includes(given)
</script>

****************************************

## Offline oder online?

    --{{0}}--
Zwei Wege, ein Sprachmodell zu nutzen. Vergleichen Sie.

<!-- data-type="none" -->
| Kriterium | Offline · lokal | Online · Cloud |
|-----------|---------------|---------------|
| Wo liegen die Daten? | bleiben auf dem eigenen Rechner oder Schulserver | gehen zum Anbieter, oft ins Ausland |
| Leistung | kleinere offene Modelle, langsamer | stärkste Modelle, schnell |
| Kosten | Hardware einmalig, keine Gebühr pro Nutzung | Abo oder Bezahlung pro Nutzung |
| Beispiel aus der GIZ-Keynote | Entwurf in 46 Minuten, keine Cloud-Kosten | fertige Präsentation in 4 Minuten, ca. 2,25 USD |

    --{{1}}--
Je ein Beispiel.

      {{1}}
- **Offline · lokal:** Ollama oder LM Studio mit einem offenen Modell auf dem Laptop
- **Online · Cloud:** Ein kommerzieller Chat-Assistent im Browser

    --{{2}}--
Ein verbreitetes Missverständnis.

      {{2}}
> [!WARNING] Häufiges Missverständnis
> „Online ist immer besser.“ Für Entwürfe und sensible Daten reicht oft ein lokales Modell. Kombiniert man beides – offline entwerfen, online verbessern – spart man laut GIZ-Beispiel rund zwei Drittel der Cloud-Kosten.

    --{{3}}--
Ordnen Sie zu.

      {{3}}
****************************************

**Entscheiden:** Was passt zu welcher Aussage?

<!-- data-hint-button="1" data-solution-button="2" data-show-partial-solution -->
[(Offline · lokal) (Online · Cloud)]
[       (X)             ( )      ] Ein Gutachten mit Namen von Lernenden soll zusammengefasst werden.
[       ( )             (X)      ] Sie brauchen in zwei Minuten eine stark formulierte Rohfassung eines Elternbriefs ohne persönliche Daten.
[       (X)             ( )      ] Die Schule hat kein Budget für Abos, aber einen leistungsfähigen Rechner.
[       ( )             (X)      ] Sie wollen das derzeit leistungsstärkste Modell für eine komplexe Analyse öffentlicher Texte.
[[?]] Prüfen Sie zuerst: Sind personenbezogene Daten im Spiel? Dann: Was zählt mehr, Tempo oder Kosten?
***
Personenbezogene Daten und knappe Budgets sprechen für lokal, Tempo und Spitzenleistung bei unkritischen Daten für die Cloud. Für Lernende gilt immer: dienstlich freigegebene Angebote nutzen.
***

****************************************

## Plausibel, aber falsch

    --{{0}}--
Zurück zu Lenas Frage. So hat die KI die Sicherheitsregeln erklärt. Klingt alles plausibel – aber ein Schritt ist gefährlich falsch.

**Aufgabe:** Lena hat gefragt: „Erkläre Auszubildenden in vier Schritten, wie sie Personen bei Arbeiten an Steckdosenstromkreisen schützen.“ Finden Sie den Fehler in der KI-Antwort.

<!-- data-type="none" -->
| Schritt | Inhalt |
|------|------------------|
| 1 | Vor Arbeitsbeginn freischalten und gegen Wiedereinschalten sichern. |
| 2 | Spannungsfreiheit allpolig mit einem zweipoligen Spannungsprüfer feststellen. |
| 3 | Steckdosenstromkreise mit einer Fehlerstrom-Schutzeinrichtung (RCD) mit 300 mA Bemessungsdifferenzstrom schützen – das gilt als zusätzlicher Schutz für Personen. |
| 4 | Nach Abschluss der Arbeiten Schutzmaßnahmen prüfen und dokumentieren. |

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
[[?]] Achten Sie auf die Zahlenwerte.
***
Schritt 3: Für den zusätzlichen Personenschutz sind RCDs mit höchstens 30 mA vorgeschrieben. 300 mA dienen dem Brandschutz. Der Satz klingt fachlich und ist trotzdem falsch – typisch für ein Sprachmodell.
***

****************************************

    --{{2}}--
Korrigieren Sie den Wert.

      {{2}}
****************************************

**Korrigieren:** Welcher Bemessungsdifferenzstrom in mA ist für den zusätzlichen Personenschutz höchstens zulässig?

<!-- data-hint-button="1" data-solution-button="2" -->
[[30]]
[[?]] Ein Zehntel des Werts in der KI-Antwort.
<script>
const v = parseFloat(`@input`.replace(",", "."))
const ref = parseFloat("30")
// ADAPT: relative tolerance (0.02 = 2 %)
Math.abs(v - ref) <= 0.02 * Math.abs(ref)
</script>
***
30 mA. Lehre für Lena: Ein Sprachmodell erzeugt die wahrscheinlichste Fortsetzung, keine geprüfte Wahrheit. Fachwissen bleibt die Prüfinstanz, besonders bei Sicherheitsthemen.
***

****************************************

## Etappe 4 · Vom Zuruf zum Arbeitsauftrag

    --{{0}}--
Etappe vier. Lenas erster Versuch, „Mach mal ein Arbeitsblatt“, ging daneben. Jetzt lernt sie, Aufträge so zu formulieren, wie sie es auch bei Auszubildenden tun würde.

**Was muss in einem guten Prompt stehen?**

    --{{1}}--
Wer soll die KI sein?

      {{1}}
- Rolle und Aufgabe: „Du bist erfahrene Lehrkraft für Elektrotechnik. Erstelle ein Arbeitsblatt …“

    --{{2}}--
Für wen und wofür?

      {{2}}
- Kontext: Zielgruppe, Ausbildungsjahr, Lernfeld, Vorwissen, Zeitrahmen, Lernziel

    --{{3}}--
Wie soll das Ergebnis aussehen?

      {{3}}
- Format und Kriterien: Tabelle, Anzahl Aufgaben, Sprachniveau, Lösungen getrennt, Quellenhinweise

    --{{4}}--
Und wie sieht gut aus?

      {{4}}
- Beispiele und Rückfragen: ein Musterbeispiel mitgeben und das Modell erst Rückfragen stellen lassen

    --{{5}}--
Warum das wichtig ist.

      {{5}}
> [!TIP] Warum das wichtig ist
> Ein Interaktionsprompt muss alles mitbringen. Was nicht drinsteht, muss das Modell raten. Und: Was Sie tippen, ist nur ein kleiner Teil dessen, was das Modell liest – dazu kommen Systemprompt, Skills, Verlauf und Werkzeuge (siehe [Prompt-Arten verstehen](https://ovgu-vet-teched.github.io/KI_Promptarten/)).

    --{{6}}--
Welche Bausteine nutzen Sie schon?

      {{6}}
****************************************

**Markieren:** Was davon kennen Sie schon? (mehrere möglich)

[[a1]] Rolle und Aufgabe: „Du bist erfahrene Lehrkraft für Elektrotechnik. Erstelle ein Arbeitsblatt …“
[[a2]] Kontext: Zielgruppe, Ausbildungsjahr, Lernfeld, Vorwissen, Zeitrahmen, Lernziel
[[a3]] Format und Kriterien: Tabelle, Anzahl Aufgaben, Sprachniveau, Lösungen getrennt, Quellenhinweise
[[a4]] Beispiele und Rückfragen: ein Musterbeispiel mitgeben und das Modell erst Rückfragen stellen lassen

****************************************

## Sechs Prompt-Arten als Schichten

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

## Prompt-Arten erkennen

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

## Was ist ein Agent?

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

## Daten gehören nicht in jeden Prompt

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

## Etappe 5 · Do oder Don't?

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

## Lenas Schule auf dem Prüfstand

    --{{0}}--
Die AG KI nutzt das Readiness-Werkzeug aus Anhang A des UNESCO-Leitfadens. Sie schätzt ihre Schule in sieben Dimensionen auf vier Reifestufen ein.

<div style="display:flex;gap:1.5rem;flex-wrap:wrap;align-items:flex-start;">
<div style="flex:1 1 260px;">

![Lena mit Laptop und Notizbuch](img/lena.svg "Grafik: OVGU, CC BY 4.0")

</div>
<div style="flex:2 1 320px;">

Ergebnis der AG: Leitung und Governance „beginnend“ (keine KI-Regel, niemand zuständig). Digitale Infrastruktur „in Entwicklung“ (WLAN gut, Landesangebote emuKI und AIS.chat verfügbar). Personal und Kultur „beginnend“ (wenige Kolleg:innen nutzen KI, meist privat). Curriculum und Unterricht „noch nicht begonnen“. Partnerschaften mit Ausbildungsbetrieben „etabliert“.

<!-- data-type="none" -->
| Angabe | Wert |
|--------|-------|
| Dimensionen im Readiness-Werkzeug | 7 (Leitung, Infrastruktur, Daten, Personal, Curriculum, Partner, Finanzierung) |
| Reifestufen | noch nicht begonnen · beginnend · in Entwicklung · etabliert |
| Zeit bis zum Vorschlag | bis zum Halbjahr |

</div>
</div>

## Was schlägt Lena vor?

    --{{0}}--
Analysieren Sie den Fall.

**1 · Antwort:** In welcher Phase des Leitfadens steht die Schule, und was folgt daraus?

[[___ ___]]

<details>

<summary>✅ Musterantwort</summary>

In Phase 1 (Bestandsaufnahme) mit ersten Schritten Richtung Phase 2. Laut Leitfaden braucht es vor Phase 3 eine einfache KI-Nutzungsregel und eine verantwortliche Person für Datengovernance.

</details>

    --{{1}}--
Zweite Frage.

      {{1}}
****************************************

**2 · Antwort:** Welches risikoarme Pilotprojekt mit hohem Nutzen passt?

[[___ ___]]

<details>

<summary>✅ Musterantwort</summary>

Z. B. Unterrichtsvorbereitung mit dem Landesangebot (emuKI oder AIS.chat) in einem Bildungsgang: Material entwerfen, fachlich prüfen, kennzeichnen, Erfahrungen dokumentieren. Die starke Betriebspartnerschaft kann helfen, berufliche Anwendungsfälle einzubringen.

</details>

****************************************

    --{{2}}--
Dritte Frage.

      {{2}}
****************************************

**3 · Antwort:** Welche drei Regeln sollte die AG sofort vorschlagen?

[[___ ___]]

<details>

<summary>✅ Musterantwort</summary>

1. Keine personenbezogenen Daten in nicht freigegebene Werkzeuge. 2. KI-Nutzung offenlegen, Ergebnisse fachlich prüfen. 3. Entscheidungen über Lernende trifft immer ein Mensch. Dazu: Fortbildung und regelmäßiger Austausch im Kollegium.

</details>

****************************************

## Lenas Notizbuch

    --{{0}}--
Lena blättert durch ihr Notizbuch. Das hat sie verstanden, bevor sie entscheidet.

    --{{1}}--
Erstens.

      {{1}}
- Orientierung: Das UNESCO-Rahmenwerk setzt die Prioritäten (zuerst Aneignen in allen fünf Aspekten), der Leitfaden gibt den Weg vor (Bestandsaufnahme, dann kleine Schritte).

    --{{2}}--
Zweitens.

      {{2}}
- Technik: Ein Sprachmodell sagt das wahrscheinlichste nächste Token voraus. Plausibel ist nicht wahr; Fachwissen bleibt die Prüfinstanz.

    --{{3}}--
Drittens.

      {{3}}
- Steuerung: Gute Prompts bringen Rolle, Aufgabe, Kontext, Format und Beispiele mit. Agenten handeln nur über eine Harness – die Kontrolle liegt in Berechtigungen und menschlicher Freigabe.

    --{{4}}--
Und viertens.

      {{4}}
****************************************

- Verantwortung: Daten schützen, KI-Nutzung offenlegen, Lernprozesse sichtbar machen, Entscheidungen über Lernende bleiben beim Menschen.

> [!NOTE] Merken
> Erst verstehen, dann entscheiden – und zwar gemeinsam, Schritt für Schritt.

****************************************

    --{{5}}--
Eine letzte Frage.

      {{5}}
****************************************

**Wiederholen:** Was schlägt Lena der AG KI vor?

<!-- data-hint-button="1" data-solution-button="2" -->
- [( )] Ein sofortiges Verbot aller KI-Werkzeuge
- [( )] Lizenzen für das stärkste Cloud-Tool für alle
- [(X)] Bestandsaufnahme, ein kleines Pilotprojekt, klare Regeln und Fortbildung
[[?]] Denken Sie an die vier Phasen des Leitfadens.
***
Genau: Phase 1 und 2 des Leitfadens, mit Regeln und gemeinsamer Weiterbildung.
***

****************************************

    --{{6}}--
Wie geht es weiter?

      {{6}}
**➡️ Ausblick:** Praktisch geht es mit einer Selbstlerneinheit weiter, die Sie ohne festen Termin im eigenen Tempo bearbeiten. Sie zeigt diese Grundlagen in einem konkreten KI-Assistenten: Projekte, Prompts und Skills. Ihre Notizen zu Kontextfenster, Systemprompt, Skills und Agenten sind die beste Vorbereitung.
