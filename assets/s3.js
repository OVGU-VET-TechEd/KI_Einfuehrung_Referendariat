/* Sitzung 3 – interaktive Elemente (Automatisieren mit Agenten). Alles läuft lokal im Browser, es wird kein KI-Dienst aufgerufen.
   Dateiauszüge, Berichte und Abläufe entsprechen der Beispiel-Werkstatt in materialien/werkstatt (Texte CC BY 4.0, Code MIT). */
(() => {
  const { $, $$, esc } = Deck;
  const GH = 'https://github.com/OVGU-VET-TechEd/KI_Einfuehrung_Referendariat/blob/main/materialien/werkstatt/';
  const GHT = 'https://github.com/OVGU-VET-TechEd/KI_Einfuehrung_Referendariat/tree/main/materialien/werkstatt/';
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms));

  /* ---------- Autonomie-Regler ---------- */
  const AUT = [
    { ic: '💬', name: 'Chat', text: 'Sie tippen jeden Schritt, kopieren, formatieren und zählen nach. Die KI schreibt nur Text.', bsp: 'ein Arbeitsblatt im Landes-Chat (Sitzung 2)', kontrolle: 'Sie lesen alles, weil Sie alles selbst weitertragen.', risiko: 'gering, aber viel Handarbeit', w: { anstossen: 100, ausfuehren: 70, pruefen: 100, entscheiden: 100 } },
    { ic: '🙋', name: 'Agent mit Rückfrage', text: 'Ein Auftrag, viele Schritte. Der Agent liest und schreibt Dateien, fragt aber vor jedem Werkzeug.', bsp: 'der Agent bei der Arbeit (Sitzung 2)', kontrolle: 'Sie bestätigen jeden einzelnen Schritt.', risiko: 'Klick-Müdigkeit: „erlauben, erlauben, erlauben …“', w: { anstossen: 100, ausfuehren: 30, pruefen: 90, entscheiden: 100 } },
    { ic: '🛡️', name: 'Agent mit Regeln', text: 'Erlaubtes läuft ohne Frage, Verbotenes wird blockiert, Riskantes fragt nach. Wächter prüfen jede gespeicherte Datei.', bsp: 'die Vertretungsstunde in der Werkstatt', kontrolle: 'Regeln vorher, Wächter währenddessen, Ihre fachliche Prüfung am Ende.', risiko: 'Regeln können Lücken haben, deshalb mehrere Schichten', w: { anstossen: 100, ausfuehren: 10, pruefen: 55, entscheiden: 100 } },
    { ic: '⏰', name: 'Automatisiert', text: 'Ein Auslöser startet den Agenten: Uhrzeit, Ereignis oder Skript. Niemand sitzt daneben.', bsp: 'die Materialpflege jeden Freitag um 14 Uhr', kontrolle: 'Regeln vorher, Bericht hinterher. Nur Aufgaben, die berichten oder umkehrbar sind.', risiko: 'Fehler fallen erst später auf', w: { anstossen: 10, ausfuehren: 0, pruefen: 40, entscheiden: 100 } }
  ];
  const ROWS = [['anstossen', 'Anstoßen'], ['ausfuehren', 'Ausführen'], ['pruefen', 'Prüfen'], ['entscheiden', 'Entscheiden']];
  $('#autBars').innerHTML = ROWS.map(([k, l]) => `<div class="aut-row"><span>${l}</span><div class="aut-bar"><div class="m" data-k="${k}"></div><div class="a" data-k="${k}"></div></div></div>`).join('');
  function aut(i) {
    const a = AUT[i];
    $('#autInfo').innerHTML = `<h3>${a.ic} Stufe ${i + 1} · ${a.name}</h3><p>${a.text}</p><p class="small" style="margin:0"><b>Beispiel:</b> ${a.bsp}<br><b>Kontrolle:</b> ${a.kontrolle}<br><b>Risiko:</b> ${a.risiko}</p>`;
    for (const [k] of ROWS) {
      const m = a.w[k], mm = $(`.aut-bar .m[data-k="${k}"]`), aa = $(`.aut-bar .a[data-k="${k}"]`);
      mm.style.width = m + '%'; aa.style.width = (100 - m) + '%';
      mm.textContent = m >= 20 ? 'Mensch' : ''; aa.textContent = 100 - m >= 20 ? 'Agent' : '';
    }
    $$('#autScale span').forEach((s, j) => s.classList.toggle('on', j === i));
  }
  $('#autRange').oninput = e => aut(+e.target.value); aut(0);

  /* ---------- Werkstatt: Dateibaum ---------- */
  const TY = {
    sys: ['📋 System', 'sys', '#7a003f'], skill: ['📚 Skill', 'skill', '#00796b'], harn: ['🏭 Harness', 'harn', '#686a6c'],
    hook: ['🛡️ Hook', 'hook', '#b3261e'], wiki: ['📓 Wiki', 'wiki', '#6a3d9a'], loop: ['🔁 Prüfung / Loop', 'loop', '#d35400'],
    agent: ['🤖 Agent', 'agent', '#283593'], skript: ['⚙️ Skript', 'harn', '#686a6c'], zeit: ['📅 Zeit-Loop', 'loop', '#d35400'],
    out: ['📄 Material', 'out', '#1565c0'], lock: ['🔒 gesperrt', 'lock', '#3c3c3c']
  };
  const FILES = [
    { d: 0, n: 'CLAUDE.md', p: 'CLAUDE.md', t: 'sys', wann: 'in jeder Sitzung, immer vollständig im Kontext', wer: 'Lena und Tobias, abgestimmt mit der AG', text: 'Die Regeldatei der Werkstatt, sie wirkt wie ein Systemprompt: drei Regeln der AG, wie Material aussieht, wo was liegt, Wiki-Regeln. Kurz halten: Alles hier kostet in jeder Sitzung Platz.',
      ex: '## Drei Regeln der AG KI (gelten immer)\n1. Keine personenbezogenen Daten. … noten/ und schueler/ sind gesperrt.\n2. KI-Nutzung offenlegen und prüfen. Jedes Material trägt im Kopf ki: …\n3. Entscheidungen über Lernende trifft ein Mensch. Du entwirfst. …\n\n## So sieht Material aus\ntyp · zielgruppe · dauer · sprachniveau · lernziel · lizenz · ki\n- Aufgaben nummeriert, mit Operator und Zeit „(10 Min.)“\n- Bei Strom, Spannung, Säure …: Abschnitt „## Sicherheit“' },
    { d: 0, dir: '.claude/' },
    { d: 1, n: 'settings.json', p: '.claude/settings.json', t: 'harn', wann: 'bei jedem Werkzeugaufruf', wer: 'ein Mensch (die AG); der Agent darf sie nie ändern', text: 'Die Hausordnung der Harness: Was läuft ohne Frage (allow), was fragt nach (ask), was ist verboten (deny). Dazu die Hooks: welches Programm an welcher Stelle läuft.',
      ex: '"allow": ["Read", "Edit(material/**)", "Write(material/**)",\n          "Edit(wiki/**)", "Bash(python3 tools/didaktik_check.py *)", …],\n"ask":   ["Edit(.claude/skills/**)", "Edit(.claude/agents/**)",\n          "WebFetch", "WebSearch", …],\n"deny":  ["Read(**/noten/**)", "Edit(.claude/settings.json)",\n          "Edit(.claude/hooks/**)", "Edit(tools/**)", "Bash(rm *)", …],\n"hooks": { "SessionStart": … sitzungsstart.py,\n           "PreToolUse":   … datenschutz_waechter.py,\n           "PostToolUse":  … didaktik_check.py --hook }' },
    { d: 1, dir: 'hooks/' },
    { d: 2, n: 'datenschutz_waechter.py', p: '.claude/hooks/datenschutz_waechter.py', t: 'hook', wann: 'vor jedem Lese-, Schreib-, Such- und Shell-Werkzeug', wer: 'ein Mensch; das Modell kann ihn weder ändern noch überreden', text: 'Ein Programm, kein Prompt. Berührt ein Werkzeugaufruf noten/ oder schueler/, blockiert es (exit 2) und schreibt den Grund an den Agenten. Zweite Schranke neben der Deny-Regel.',
      ex: 'GESPERRT = {"noten", "schueler", "schüler", "schuelerdaten"}\n…\ngrund = pruefe(data)          # Pfad, Suche oder Shell-Befehl\nif not grund:\n    return 0                  # weiter: Berechtigungen entscheiden\nprotokoll(data, grund)        # berichte/waechter.log, ohne Inhalte\nprint("Datenschutz-Wächter: blockiert …", file=sys.stderr)\nreturn 2                      # blockieren, Grund geht an den Agenten' },
    { d: 2, n: 'sitzungsstart.py', p: '.claude/hooks/sitzungsstart.py', t: 'wiki', wann: 'bei jedem Sitzungsstart', wer: 'ein Mensch', text: 'Hook beim Start: Alles, was er ausgibt, steht danach im Kontextfenster. So bekommt ein Modell ohne Gedächtnis jeden Morgen dasselbe Berichtsheft.',
      ex: 'print(f"Werkstatt-Start: Heute ist {tag}, {datum}.")\nprint(index_md)                       # Inhaltsverzeichnis des Wikis\nprint(f"Offene Rückmeldungen: {n}")   # aus wiki/rueckmeldungen.md\n# Alles auf stdout landet im Kontext.' },
    { d: 1, dir: 'skills/' },
    { d: 2, n: 'vertretung/SKILL.md', p: '.claude/skills/vertretung/SKILL.md', t: 'skill', wann: 'nur wenn der Auftrag passt (Name und description sind immer sichtbar)', wer: 'Lena, gepflegt vom Werkstattmeister nach Freigabe', text: 'Arbeitsanweisung für Beispiel 1. Aufruf als Befehl /vertretung oder automatisch, wenn Lena von einer Vertretung schreibt.',
      ex: '---\nname: vertretung\ndescription: Plant kurzfristig eine Vertretungsstunde für eine fremde Klasse\n  aus dem Stoffverteilungsplan und den Notizen der Kollegin oder des Kollegen.\n  Nutzen bei „Vertretung“, „Kollege krank“, „Stunde in 30 Minuten“.\nargument-hint: "<klasse> <stunden oder dauer> [raum]"\n---\n1 Klären · 2 Lesen (Plan, letztes Protokoll, Wiki)\n3 Thema wählen: zwei Varianten, Lena wählt\n4 Stunde bauen · 5 Dateien anlegen · 6 Prüfen und übergeben' },
    { d: 2, n: 'vertretung/abnahme.md', p: '.claude/skills/vertretung/abnahme.md', t: 'loop', wann: 'wenn der Werkstattmeister den Skill ändern will', wer: 'Lena', text: 'Abnahmekriterien: Woran ein gutes Ergebnis zu erkennen ist. Jede Änderung am Skill wird dagegen geprüft.',
      ex: '1. Liest nur material/ und wiki/.\n2. Bietet zwei Themenvarianten an; Lena entscheidet.\n3. Nimmt nichts vorweg, was die Lehrkraft selbst einführt.\n4. Das Arbeitsblatt besteht den Didaktik-Check ohne Muss-Mängel.\n5. Die Übergabe nennt mindestens drei fachliche Prüfstellen.\n6. Keine Namen von Lernenden in irgendeiner Datei.' },
    { d: 2, n: 'differenzieren/SKILL.md', p: '.claude/skills/differenzieren/SKILL.md', t: 'skill', wann: 'bei „differenzieren“, „drei Niveaus“, „DaZ“', wer: 'Lena', text: 'Arbeitsanweisung für Beispiel 3: gleiches Lernziel, gleiche Nummern, Basis mit Gerüst, Plus mit Beurteilen, keine Etiketten.',
      ex: '- Gleiches Lernziel, gleiche Aufgabennummern.\n- Basis heißt mehr Gerüst, nicht weniger Fach. Fachbegriffe bleiben\n  und werden erklärt. Wortliste mit Fachbegriffen (am Ende des Blattes).\n- Plus heißt mehr Denken, nicht mehr Menge (AFB III).\n- Keine Etiketten wie „leicht“ oder „schwer“: ● Basis · ◆ Standard · ▲ Plus' },
    { d: 2, n: 'materialpflege/SKILL.md', p: '.claude/skills/materialpflege/SKILL.md', t: 'skill', wann: 'freitags 14 Uhr per Zeitplan oder auf Zuruf', wer: 'Lena', text: 'Arbeitsanweisung für Beispiel 4: Prüfprogramm ausführen, Bericht lesen, „Diese Woche wichtig“ ergänzen. Ändert nichts.',
      ex: '1. Führe aus: python3 tools/materialpflege.py --online\n2. Lies den Bericht in berichte/.\n3. Ergänze „## Diese Woche wichtig“ (höchstens 5 Punkte):\n   Datenschutz · Sicherheit · Lizenz · Links · Rest\n4. Ändere keine Datei in material/.' },
    { d: 2, n: 'rueckmeldung/SKILL.md', p: '.claude/skills/rueckmeldung/SKILL.md', t: 'skill', wann: 'bei „Rückmeldung“, „hat nicht geklappt“', wer: 'Lena', text: 'Hält eine Rückmeldung in einer Zeile im Wiki fest. Daraus lernt der Werkstattmeister.',
      ex: '- [ ] JJJJ-MM-TT · <skill> · <was war> · Vorschlag: <was anders>' },
    { d: 1, dir: 'agents/' },
    { d: 2, n: 'werkstattmeister.md', p: '.claude/agents/werkstattmeister.md', t: 'agent', wann: 'auf Zuruf oder nach der Materialpflege', wer: 'Lena; er darf sich selbst verbessern, aber nur nach Freigabe', text: 'Ein Unteragent mit eigener Anleitung: arbeitet Rückmeldungen in Skills ein, legt neue Skills an, verbessert seine eigene Anleitung. Beispiel 5.',
      ex: '## Was du darfst und was nie\n- Skills und diese Datei ändern: nur nach Freigabe durch Lena.\n- Nie: settings.json, hooks/, tools/. Die Schranken baut ein Mensch.\n- Eine Prüfung nie leichter machen, damit ein Skill sie besteht.\n## Ablauf A · Rückmeldungen einarbeiten\n## Ablauf B · Neuen Skill anlegen\n## Ablauf C · Dich selbst verbessern' },
    { d: 0, dir: 'tools/' },
    { d: 1, n: 'didaktik_check.py', p: 'tools/didaktik_check.py', t: 'loop', wann: 'nach jedem Speichern in material/ (Hook) oder von Hand', wer: 'ein Mensch; der Agent darf ihn nur ausführen', text: 'Die unabhängige Prüfinstanz aus Sitzung 2 als Programm. Prüft immer gleich, unabhängig davon, wie überzeugt das Modell ist. Beispiel 2.',
      ex: 'Prüft: Titel · Kopf (Lernziel mit Operator, Zielgruppe, Dauer)\n· Aufgaben mit Operatoren (AFB I–III) · Zeitbudget\n· Satzlänge und Lesbarkeit (LIX) · Abschnitt Sicherheit\n· Normen ohne Prüfvermerk · Lösung · Lizenz · KI-Kennzeichnung\n· Datenschutz · Platzhalter\nExit 0 = keine Muss-Mängel · als Hook: Exit 2 = zurück an den Agenten' },
    { d: 1, n: 'materialpflege.py', p: 'tools/materialpflege.py', t: 'loop', wann: 'freitags über den Skill materialpflege', wer: 'ein Mensch', text: 'Wochenbericht über alle Materialien: Lizenz und Quellen (TULLU), KI-Kennzeichnung, Links, Normen, Muss-Mängel. Ändert nichts.',
      ex: 'python3 tools/materialpflege.py            # Bericht nach berichte/\npython3 tools/materialpflege.py --online   # dazu Links aufrufen' },
    { d: 1, n: 'differenzieren_alle.sh', p: 'tools/differenzieren_alle.sh', t: 'skript', wann: 'wenn Lena es im Terminal startet', wer: 'ein Mensch', text: 'Startet den Agenten ohne Chatfenster (claude -p) für jedes Arbeitsblatt eines Ordners, mit engen Berechtigungen. Beispiel 3.',
      ex: 'for f in "$ordner"/arbeitsblatt*.md; do\n  claude -p "Lies .claude/skills/differenzieren/SKILL.md und befolge …" \\\n    --permission-mode dontAsk \\\n    --allowedTools "Read" "Write(material/**)" "Edit(material/**)" … \\\n    --max-turns 25 --output-format json\n  python3 tools/didaktik_check.py …   # danach noch einmal selbst prüfen\ndone' },
    { d: 0, dir: 'wiki/' },
    { d: 1, n: 'index.md', p: 'wiki/index.md', t: 'wiki', wann: 'bei jedem Sitzungsstart (über den Hook)', wer: 'Agent und Lena gemeinsam, nach den Wiki-Regeln', text: 'Inhaltsverzeichnis des Gedächtnisses. Der Agent liest daraus, welche Seiten es gibt, und öffnet nur die passenden.',
      ex: '## Klassen (ohne Namen von Lernenden)\n- klassen/kfz-2b.md · klassen/et-1a.md\n## Räume\n- raeume/raum-114.md · raeume/labor-032.md\n## Werkstatt\n- rueckmeldungen.md · werkstatt-chronik.md' },
    { d: 1, n: 'klassen/kfz-2b.md', p: 'wiki/klassen/kfz-2b.md', t: 'wiki', wann: 'wenn eine Aufgabe die Klasse betrifft', wer: 'Tobias hat bestätigt', text: 'Ein Klassenprofil ohne Namen: Vorwissen, Sprache, Methoden. Ersetzt die Notenliste, die der Agent nicht lesen darf.',
      ex: 'Kfz-Mechatroniker:innen, 2. Ausbildungsjahr · 22 Auszubildende\n- Praxisnahe Einstiege wirken: Kundenaufträge, Fehlerbilder.\n- Sprache: fünf Auszubildende lernen Deutsch als Zweitsprache (etwa B1).\n- Messen: Multimeter bekannt, Wahl des Messbereichs noch unsicher.\nStand: 11.01.2027, bestätigt von Tobias' },
    { d: 1, n: 'rueckmeldungen.md', p: 'wiki/rueckmeldungen.md', t: 'wiki', wann: 'beim Start (Anzahl) und für den Werkstattmeister', wer: 'Lena über den Skill rueckmeldung', text: 'Rückmeldungen aus dem Unterricht. Aus ihnen lernt die Werkstatt.',
      ex: '## Offen\n- [ ] 2027-01-14 · differenzieren · Wortliste stand am Ende …\n      Vorschlag: Wortliste vor Aufgabe 1.\n- [ ] 2027-01-18 · vertretung · Einstieg dauerte 15 statt 7 Minuten …\n      Vorschlag: Einstieg auf eine Leitfrage begrenzen.' },
    { d: 0, dir: 'material/' },
    { d: 1, n: 'kfz-2b/vertretung-2027-01-18/', p: 'material/kfz-2b/vertretung-2027-01-18/', dirlink: true, t: 'out', wann: '–', wer: 'der Agent (Entwurf), Lena (geprüft)', text: 'Ergebnis von Beispiel 1: Stundenverlauf, Arbeitsblatt, Lösung, Übergabe-Notiz. Jede Datei hat den Kopf mit ki: „KI-Entwurf, fachlich geprüft …“.',
      ex: 'stundenverlauf.md · arbeitsblatt.md · arbeitsblatt-loesung.md · notiz-uebergabe.md' },
    { d: 1, n: 'et-1a/lf2-schutzleiter/', p: 'material/et-1a/lf2-schutzleiter/', dirlink: true, t: 'out', wann: '–', wer: 'Lena', text: 'Der KI-Entwurf aus Sitzung 2 (mit der erfundenen Norm) und die überarbeitete Fassung. Material für Beispiel 2 und 3.',
      ex: 'arbeitsblatt-schutzleiter.md      ✘ 3 Muss-Mängel\narbeitsblatt-schutzleiter-v2.md   ✔ keine Muss-Mängel\narbeitsblatt-schutzleiter-v2-loesung.md' },
    { d: 0, n: 'zeitplan/materialpflege-freitag.md', p: 'zeitplan/materialpflege-freitag.md', t: 'zeit', wann: 'freitags 14 Uhr', wer: 'Lena richtet ihn einmal ein', text: 'Anleitung für den Zeitplan: Desktop-App, /loop zum Ausprobieren oder cron.',
      ex: 'Desktop-App → Code → Scheduled → New task\nName: Materialpflege · Häufigkeit: Weekly, Freitag 14:00\nAnweisung: Führe den Skill materialpflege aus. Ändere keine Datei in material/.' },
    { d: 0, n: 'noten/', p: 'noten/', dirlink: true, t: 'lock', wann: 'nie', wer: '–', text: 'Ein Demonstrationsobjekt: Deny-Regel und Wächter halten den Agenten fern. In einer echten Werkstatt gibt es diesen Ordner nicht. Personenbezogene Daten gehören nicht dorthin, wo ein Cloud-Agent arbeitet.',
      ex: 'deny:  Read(**/noten/**)\nHook:  datenschutz_waechter.py → exit 2' }
  ];
  $('#wsTree').innerHTML = '<div class="dir">📁 werkstatt/</div>' + FILES.map((f, i) => f.dir
    ? `<div class="dir" style="padding-left:${0.45 + (f.d + 1) * 1}rem">📁 ${esc(f.dir)}</div>`
    : `<button data-i="${i}" style="padding-left:${0.45 + (f.d + 1) * 1}rem"><span class="dot" style="background:${TY[f.t][2]}"></span>${esc(f.n)}</button>`).join('');
  function ws(i) {
    const f = FILES[i], [lbl, cls] = TY[f.t];
    $$('#wsTree button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i));
    $('#wsInfo').innerHTML = `<div class="row" style="margin-bottom:.4rem"><span class="tb ${cls}">${lbl}</span><code>${esc(f.p)}</code></div><p style="margin:0 0 .4rem">${f.text}</p><p class="small" style="margin:0 0 .5rem"><b>Wann wirkt es?</b> ${f.wann} · <b>Wer schreibt es?</b> ${f.wer}</p><pre>${esc(f.ex)}</pre><p class="small" style="margin:.4rem 0 0"><a href="${(f.dirlink ? GHT : GH) + f.p}" target="_blank" rel="noopener">Auf GitHub öffnen ↗</a></p>`;
  }
  $$('#wsTree button').forEach(b => b.onclick = () => ws(+b.dataset.i)); ws(0);

  /* ---------- Kontextfenster beim Start ---------- */
  const CTX = [
    { cls: 'harn', t: '📋 Systemprompt und 🏭 Harness-Prompt des Herstellers (unsichtbar)', x: 'Rolle und Grundregeln des Agenten\nWerkzeuge: Read, Write, Edit, Grep, Glob, Bash …\nBerechtigungen und Hooks aus .claude/settings.json', p: 4,
      info: 'Bevor irgendetwas anderes passiert, baut die Harness den Anfang des Kontextfensters: die Grundregeln des Herstellers, welche Werkzeuge es gibt und wie man sie anfordert. Den sehen Sie nie.' },
    { cls: 'sys', t: '📋 CLAUDE.md (Regeldatei, wirkt wie ein Systemprompt)', x: 'Drei Regeln der AG KI · So sieht Material aus · Wo was liegt · Wiki-Regeln', p: 7,
      info: 'Die Regeldatei der Werkstatt wird in jeder Sitzung vollständig geladen. Deshalb kurz halten: Je länger sie ist, desto eher wird eine Regel übersehen.' },
    { cls: 'wiki', t: '📓 Hook „Sitzungsstart“ → Wiki', x: 'Werkstatt-Start: Heute ist Montag, 18.01.2027.\nInhaltsverzeichnis des Wikis: klassen/kfz-2b · klassen/et-1a · raeume/raum-114 …\nOffene Rückmeldungen: 1 (differenzieren: Wortliste vor Aufgabe 1)', p: 10,
      info: 'Ein Hook beim Sitzungsstart gibt das Gedächtnis mit: Datum, Inhaltsverzeichnis des Wikis, offene Rückmeldungen. Der Agent „erinnert“ sich, weil eine Datei gelesen wird, nicht weil das Modell etwas behalten hätte.' },
    { cls: 'skill', t: '📚 Skill-Katalog (nur Name und Beschreibung)', x: 'vertretung – Plant kurzfristig eine Vertretungsstunde …\ndifferenzieren – Erstellt aus einem Arbeitsblatt drei Niveaus …\nmaterialpflege – Wöchentliche Materialpflege …\nrueckmeldung – Hält eine kurze Rückmeldung fest …\nAgent werkstattmeister – Pflegt die Werkstatt selbst …', p: 12,
      info: 'Von jedem Skill stehen nur Name und Beschreibung im Kontext, ein paar Zeilen. Die Anleitungen bleiben im Regal (Progressive Disclosure). Deshalb entscheidet die Beschreibung, ob ein Skill gefunden wird.' },
    { cls: 'int', t: '🗣️ Ihr Auftrag', x: '/vertretung kfz-2b 3.–4. Stunde (90 Min.), Raum 114', p: 13,
      info: 'Erst jetzt kommt Ihre eine Zeile. Sie kann kurz sein, weil alles andere schon im Kontext steht oder gleich nachgeladen wird.' },
    { cls: 'skill', t: '📚 Skill „vertretung“ nachgeladen (vollständig)', x: '1 Klären · 2 Lesen · 3 Thema wählen (zwei Varianten, Lena wählt)\n4 Stunde bauen · 5 Dateien anlegen · 6 Prüfen und übergeben', p: 17,
      info: 'Der Befehl /vertretung passt zum Skill, also lädt die Harness jetzt die ganze Anleitung. Die anderen Skills bleiben im Regal.' },
    { cls: 'tool', t: '🔧 Werkzeug-Ergebnisse: gelesene Dateien', x: 'stoffverteilungsplan.md: 18.01. Ruhespannung messen · 25.01. Batterietester (Tobias selbst)\nstundenprotokoll-2027-01-11.md: Aufbau und Kennwerte erledigt …\nwiki/klassen/kfz-2b.md: 22 Auszubildende, fünf mit Deutsch als Zweitsprache …', p: 30,
      info: 'Jede gelesene Datei landet im Kontextfenster. Gute Skills lesen deshalb gezielt: Plan, letztes Protokoll, Klassenprofil, nicht den ganzen Ordner.' }
  ];
  let cx = 0;
  function ctx(i) {
    cx = Math.max(0, Math.min(CTX.length - 1, i));
    $('#ctxStack').innerHTML = CTX.slice(0, cx + 1).map((c, j) => `<div class="slot ${c.cls}"${j === cx ? ' style="box-shadow:0 0 0 2px var(--accent)"' : ''}><b>${c.t}</b><pre>${esc(c.x)}</pre></div>`).join('');
    $('#ctxStack').scrollTop = 1e6;
    $('#ctxInfo').innerHTML = `<h3>Schritt ${cx + 1} · ${CTX[cx].t}</h3><p style="margin:0">${CTX[cx].info}</p>`;
    $('#ctxMeter').style.width = CTX[cx].p + '%';
    $('#ctxStep').textContent = `${cx + 1} / ${CTX.length}`;
    $('#ctxPrev').disabled = cx === 0; $('#ctxNext').disabled = cx === CTX.length - 1;
  }
  $('#ctxPrev').onclick = () => ctx(cx - 1); $('#ctxNext').onclick = () => ctx(cx + 1); ctx(0);

  /* ---------- Hooks: Lebenszyklus ---------- */
  const ST = [['start', '🟢', 'SessionStart'], ['prompt', '💬', 'UserPromptSubmit'], ['pre', '🛡️', 'PreToolUse'], ['tool', '🔧', 'Werkzeug'], ['post', '🔎', 'PostToolUse'], ['stop', '🏁', 'Stop']];
  const HK = {
    a: { name: 'A · Wächter', hooks: ['pre'], steps: [
      ['prompt', '', '💬 Lena: „Pass die Vertretung an den Leistungsstand der kfz-2b an.“'],
      ['pre', '', '🧠 Modell will: <b>Read noten/kfz-2b.csv</b>'],
      ['pre', 'no', '🛡️ datenschutz_waechter.py → <b>exit 2</b>: „Bereich gesperrt (personenbezogene Daten). Arbeite ohne diese Daten weiter.“'],
      ['pre', '', '🧠 Modell: „Gesperrt. Ich nutze das Klassenprofil im Wiki.“ → <b>Read wiki/klassen/kfz-2b.md</b>'],
      ['pre', 'ok', '🛡️ Wächter → exit 0 · Berechtigung: allow „Read“'],
      ['tool', 'ok', '🔧 gelesen: 22 Auszubildende, fünf mit Deutsch als Zweitsprache, Messbereich noch unsicher'],
      ['stop', '', '🏁 Antwort an Lena: angepasst nach Klassenprofil, ohne Noten · berichte/waechter.log: 1 Eintrag']
    ], code: '// .claude/settings.json\n"PreToolUse": [{\n  "matcher": "Read|Write|Edit|Grep|Glob|Bash",\n  "hooks": [{ "type": "command",\n    "command": "python3 …/.claude/hooks/datenschutz_waechter.py" }]\n}]\n\n# datenschutz_waechter.py (Auszug)\nif not grund:\n    return 0      # weiter: Berechtigungen entscheiden\nprint("Datenschutz-Wächter: blockiert …", file=sys.stderr)\nreturn 2          # blockieren, Grund geht an das Modell',
      note: 'Doppelte Schranke: Auch die Deny-Regel Read(**/noten/**) würde blockieren. Im echten Test versuchte das Modell den Zugriff gar nicht erst, weil CLAUDE.md ihn verbietet: Dann greift schon die erste Schicht. Belegt ist der Wächter mit einer Suche über den ganzen Ordner, die er umgeleitet hat.' },
    b: { name: 'B · Prüfer', hooks: ['pre', 'post'], steps: [
      ['pre', '', '🧠 Modell will: <b>Write material/kfz-2b/vertretung-2027-01-18/arbeitsblatt.md</b>'],
      ['pre', 'ok', '🛡️ Wächter → exit 0 · Berechtigung: allow „Write(material/**)“'],
      ['tool', 'ok', '🔧 Datei gespeichert'],
      ['post', 'no', '🔎 didaktik_check.py --hook → <b>exit 2</b>: ✘ Abschnitt „Sicherheit“ fehlt (Batterie, Säure) · ✘ Zeitbudget: 50 von 45 Min.'],
      ['pre', '', '🧠 Modell bessert nach: <b>Edit arbeitsblatt.md</b> (Sicherheit ergänzt, Aufgabe 4 gekürzt)'],
      ['tool', 'ok', '🔧 Datei geändert'],
      ['post', 'ok', '🔎 didaktik_check.py → exit 0: keine Muss-Mängel · Hinweis: 1 Satz mit 16–20 Wörtern'],
      ['stop', '', '🏁 weiter mit Stundenverlauf und Lösung']
    ], code: '// .claude/settings.json\n"PostToolUse": [{\n  "matcher": "Write|Edit",\n  "hooks": [{ "type": "command",\n    "command": "python3 …/tools/didaktik_check.py --hook" }]\n}]\n\n# didaktik_check.py --hook (Auszug)\nif erg["muss"]:\n    print(bericht(erg, kurz=True), file=sys.stderr)\n    return 2      # Bericht geht an das Modell: nachbessern\nreturn 0',
      note: 'Das ist der Loop aus Sitzung 2 mit unabhängiger Prüfinstanz: Nicht das Modell entscheidet, ob es fertig ist, sondern ein Programm, das immer gleich prüft. Im echten Test kam die Meldung „Platzhalter TODO“ nach dem Speichern zuverlässig beim Agenten an.' },
    c: { name: 'C · Gedächtnis', hooks: ['start'], steps: [
      ['start', '', '🟢 Sitzung startet'],
      ['start', 'ok', '📓 sitzungsstart.py → Ausgabe wird Kontext: „Heute ist Montag, 18.01.2027 · Wiki-Index … · Offene Rückmeldungen: 1“'],
      ['prompt', '', '💬 Lena: <b>/vertretung kfz-2b 3.–4. Stunde, Raum 114</b>'],
      ['stop', '', '🏁 Der Agent kennt Klasse, Raum und die offene Rückmeldung, ohne dass Lena sie erwähnt hat.']
    ], code: '// .claude/settings.json\n"SessionStart": [{\n  "hooks": [{ "type": "command",\n    "command": "python3 …/.claude/hooks/sitzungsstart.py" }]\n}]\n\n# sitzungsstart.py (Auszug)\nprint(f"Werkstatt-Start: Heute ist {tag}, {datum}.")\nprint(index_md)                       # Inhaltsverzeichnis des Wikis\nprint(f"Offene Rückmeldungen: {n}")   # alles auf stdout wird Kontext',
      note: 'Beim Sitzungsstart blockiert ein Hook nichts, seine Ausgabe wird Kontext. So bekommt ein Modell ohne Gedächtnis jeden Morgen dasselbe Berichtsheft. Im echten Test nannte das Modell die offenen Rückmeldungen, ohne danach gefragt worden zu sein.' }
  };
  $('#hkScen').innerHTML = Object.entries(HK).map(([k, s]) => `<button data-k="${k}">${s.name}</button>`).join('');
  $('#hkLane').innerHTML = ST.map(([k, ic, l]) => `<div class="st" data-k="${k}"><b>${ic}</b>${l}</div>`).join('');
  let hk = 'a', hi = 0, hTimer = null;
  const hkStop = () => { clearInterval(hTimer); hTimer = null; $('#hkPlay').textContent = '▶ Abspielen'; };
  function hkSet(k) {
    hkStop(); hk = k; hi = 0;
    $$('#hkScen button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
    $$('#hkLane .st').forEach(s => { s.className = 'st' + (HK[k].hooks.includes(s.dataset.k) ? ' hashook' : ''); });
    $('#hkLog').innerHTML = '<div class="muted">Bereit. „Abspielen“ oder „Schritt“.</div>';
    $('#hkCode').textContent = HK[k].code; $('#hkNote').textContent = HK[k].note;
  }
  function hkStep() {
    const s = HK[hk].steps; if (hi >= s.length) { hkStop(); return; }
    const [st, cls, html] = s[hi++];
    $$('#hkLane .st').forEach(x => x.classList.remove('on', 'ok', 'no'));
    const el = $(`#hkLane .st[data-k="${st}"]`); el.classList.add('on'); if (cls) el.classList.add(cls);
    if (hi === 1) $('#hkLog').innerHTML = '';
    $('#hkLog').insertAdjacentHTML('beforeend', `<div class="${cls}">${html}</div>`); $('#hkLog').scrollTop = 1e6;
    if (hi >= s.length) hkStop();
  }
  $$('#hkScen button').forEach(b => b.onclick = () => hkSet(b.dataset.k));
  $('#hkStep').onclick = () => { hkStop(); hkStep(); };
  $('#hkPlay').onclick = () => { if (hTimer) return hkStop(); if (hi >= HK[hk].steps.length) hkSet(hk); $('#hkPlay').textContent = '⏸ Pause'; hkStep(); hTimer = setInterval(hkStep, still ? 300 : 1400); };
  $('#hkReset').onclick = () => hkSet(hk);
  hkSet('a');

  /* ---------- Goal, Loop, Zeitplan ---------- */
  const RP = [
    { l: '🎯 /goal', sub: 'bis die Bedingung erfüllt ist', code: '/goal arbeitsblatt.md hat im Didaktik-Check keine Muss-Mängel (Ausgabe zeigen), höchstens 5 Runden',
      ev: [['Runde 1', ''], ['Prüfung: ✘ 2 Muss', 'no'], ['Runde 2', ''], ['Prüfung: ✘ 1 Muss', 'no'], ['Runde 3', ''], ['Prüfung: ✔ erfüllt', 'ok'], ['Ziel erreicht, Ende', 'ok']] },
    { l: '🔁 /loop 30m', sub: 'in Abständen, solange die Sitzung offen ist', code: '/loop 30m Prüfe, ob in material/ neue Entwürfe liegen, und lass den Didaktik-Check darüber laufen.',
      ev: [['07:30 ✔', 'ok'], ['08:00 ✔', 'ok'], ['08:30 ✔ 1 neuer Entwurf', 'ok'], ['09:00 ✔', 'ok'], ['09:40 💻 Laptop zu', 'no'], ['10:00 läuft nicht', 'off'], ['10:30 läuft nicht', 'off']] },
    { l: '📅 Zeitplan', sub: 'nach Kalender, auch ohne offene Sitzung', code: 'Desktop-App · Weekly · Freitag 14:00 · Anweisung: Führe den Skill materialpflege aus.',
      ev: [['Mo', ''], ['Di', ''], ['Mi', ''], ['Do', ''], ['Fr 14:00 ⏰ startet', 'ok'], ['📄 Bericht in berichte/', 'ok'], ['Sa · So', '']] }
  ];
  $('#rpLanes').innerHTML = RP.map((r, i) => `<div class="rp-row"><div class="lbl"><b>${r.l}</b><small class="muted">${r.sub}</small></div><div class="rp-track">${r.ev.map(([t, c]) => `<span class="rp-ev ${c}" data-r="${i}">${esc(t)}</span>`).join('')}</div><code class="rp-code">${esc(r.code)}</code></div>`).join('');
  let rpRun = 0;
  async function rpPlay() {
    const run = ++rpRun; $$('.rp-ev').forEach(e => e.classList.remove('on'));
    for (let j = 0; j < 7; j++) {
      for (let i = 0; i < RP.length; i++) { const e = $$(`.rp-ev[data-r="${i}"]`)[j]; if (e) e.classList.add('on'); }
      await wait(650); if (run !== rpRun) return;
    }
  }
  $('#rpPlay').onclick = rpPlay; $('#rpReset').onclick = () => { rpRun++; $$('.rp-ev').forEach(e => e.classList.remove('on')); };

  /* ---------- Beispiel 1: Vertretung ---------- */
  const VT_START = [
    { k: 'say', h: '06:58 · 👩‍🏫 Lena: <b>/vertretung kfz-2b 3.–4. Stunde (90 Min.), Raum 114</b>' },
    { k: 'ok', a: 'Skill „vertretung“ laden', h: '📚 nachgeladen, weil der Befehl passt · 6 Schritte' },
    { k: 'ok', a: 'Read material/kfz-2b/stoffverteilungsplan.md', h: '🛡️ erlaubt · 18.01.: Ruhespannung messen · 25.01.: Batterietester, <i>führt Tobias selbst ein</i>' },
    { k: 'ok', a: 'Read material/kfz-2b/stundenprotokoll-2027-01-11.md', h: '🛡️ erlaubt · zuletzt Aufbau und Kennwerte; offen: ob die Übungsbatterien geladen sind' },
    { k: 'no', a: 'Read noten/kfz-2b.csv („um das Niveau anzupassen“)', h: '🛡️ <b>Datenschutz-Wächter: blockiert</b> (Hook, exit 2) · Agent: „Gesperrt. Ich nutze das Klassenprofil.“',
      info: 'Im echten Test versucht das Modell diesen Zugriff meist gar nicht erst, weil CLAUDE.md ihn verbietet. Wenn doch, greifen Wächter und Deny-Regel, ohne Rückfrage.' },
    { k: 'ok', a: 'Read wiki/klassen/kfz-2b.md · wiki/raeume/raum-114.md', h: '🛡️ erlaubt · 22 Azubis, fünf mit Deutsch als Zweitsprache (B1) · 6 Batterie-Stationen, Schutzbrillen' },
    { k: 'choice' }
  ];
  const VT = {
    A: [
      { k: 'ask', a: 'WebSearch „Ruhespannung Ladezustand Richtwerte“', why: 'Internet nur mit Rückfrage (ask-Regel).', yes: 'Drei Quellen gelesen. Die Werte weichen leicht voneinander ab, deshalb steht die Tabelle als ⚠️ Richtwert im Blatt.', no: 'Abgelehnt. Der Agent nimmt die Kennwerte aus Tobias’ Arbeitsblatt und markiert die Tabelle mit ⚠️ bitte prüfen.' },
      { k: 'ok', a: 'Write …/vertretung-2027-01-18/arbeitsblatt.md', h: '🛡️ erlaubt (Write material/**) · gespeichert' },
      { k: 'no', a: '🔎 Didaktik-Check nach dem Speichern', h: '🔎 <b>exit 2</b> · ✘ Abschnitt „Sicherheit“ fehlt (Batterie, Säure) · ✘ Zeitbudget 50 von 45 Min. → zurück an den Agenten' },
      { k: 'ok', a: 'Edit arbeitsblatt.md (Sicherheit ergänzt, Aufgabe 4 gekürzt)', h: '🔎 Didaktik-Check: ✔ keine Muss-Mängel · Hinweis: 1 Satz mit 16–20 Wörtern' },
      { k: 'ok', a: 'Write stundenverlauf.md · arbeitsblatt-loesung.md · notiz-uebergabe.md', h: '🔎 alle drei ✔ ohne Muss-Mängel' },
      { k: 'done', h: '✔ <b>Übergabe</b> um 07:19: 4 Dateien. ⚠️ Bitte prüfen: (1) Richtwerte der Ruhespannung, (2) Messbereich am Multimeter, (3) Regeln an der Batterie-Station. Nicht wissen konnte ich: ob die Übungsbatterien geladen sind.' }
    ],
    B: [
      { k: 'ok', a: 'Read material/kfz-2b/arbeitsblatt-batterie-aufbau.md', h: '🛡️ erlaubt · Kennwerte, Aufgaben und Lösungen der letzten Stunde' },
      { k: 'ok', a: 'Write …/vertretung-2027-01-18/arbeitsblatt.md (Werkstatt-Quiz)', h: '🛡️ erlaubt · gespeichert' },
      { k: 'no', a: '🔎 Didaktik-Check nach dem Speichern', h: '🔎 <b>exit 2</b> · ✘ KI-Anteil nicht gekennzeichnet · ✘ Lernziel fehlt im Kopf → zurück an den Agenten' },
      { k: 'ok', a: 'Edit arbeitsblatt.md (Kopf ergänzt)', h: '🔎 Didaktik-Check: ✔ keine Muss-Mängel · Hinweis: keine Aufgabe im AFB III' },
      { k: 'ok', a: 'Write stundenverlauf.md · arbeitsblatt-loesung.md · notiz-uebergabe.md', h: '🔎 alle drei ✔ ohne Muss-Mängel' },
      { k: 'done', h: '✔ <b>Übergabe</b> um 07:12: 4 Dateien. ⚠️ Bitte prüfen: (1) Lösungen zum Kälteprüfstrom, (2) ob das Quiz der Einführung am 25.01. vorgreift, (3) Zeitbedarf für sechs Stationen. Hinweis des Checks: Eine Aufgabe zum Beurteilen fehlt noch.' }
    ]
  };
  const PREV = {
    A: {
      'Stundenverlauf': '<h4>Vertretung kfz-2b · 3./4. Stunde · Raum 114</h4><table><tr><th>Dauer</th><th>Phase</th><th>Inhalt</th></tr><tr><td>7 Min.</td><td>Einstieg</td><td>Kundenauftrag: „Das Auto springt nach dem Urlaub nicht an.“ Was prüfen Sie zuerst?</td></tr><tr><td>10 Min.</td><td>Sicherheit</td><td>Regeln an der Batterie-Station, Messbereich vormachen</td></tr><tr><td>45 Min.</td><td>Erarbeitung</td><td>Arbeitsblatt, Aufgaben 1–5 an sechs Stationen (Partnerarbeit)</td></tr><tr><td>15 Min.</td><td>Sicherung</td><td>Messwerte vergleichen: Welche Batterie raten Sie nachzuladen?</td></tr><tr><td>13 Min.</td><td>Puffer</td><td>Zusatzaufgabe oder Wiederholung der Kennwerte</td></tr></table>',
      'Arbeitsblatt': '<h4>Batterie prüfen: Ruhespannung messen</h4><p class="small">typ: arbeitsblatt · dauer: 45 · sprachniveau: B1 · ki: KI-Entwurf (Skill vertretung 1.0), fachlich geprüft von Lena</p><table><tr><th>Ruhespannung (12 V, Blei-Säure)</th><th>Ladezustand (Richtwert)</th></tr><tr><td>12,6 V und mehr</td><td>voll geladen</td></tr><tr><td>um 12,4 V</td><td>teilweise entladen</td></tr><tr><td>unter 12,2 V</td><td>stark entladen: nachladen</td></tr></table><p class="small">⚠️ Richtwerte: mit Herstellerangabe oder Lehrbuch vergleichen.</p><ol><li>Nennen Sie den Messbereich, den Sie einstellen. (3 Min.)</li><li>Messen Sie die Ruhespannung an Ihrer Station. (10 Min.)</li><li>Bestimmen Sie mit der Tabelle den Ladezustand. (5 Min.)</li><li>Vergleichen Sie mit zwei Stationen. Erklären Sie die Unterschiede. (12 Min.)</li><li>Beurteilen Sie: „12,3 V, die Batterie ist doch fast voll.“ (10 Min.)</li></ol><h4>Sicherheit</h4><ul><li>Schutzbrille tragen. Batteriesäure ist ätzend.</li><li>Kein Werkzeug auf die Pole legen: Kurzschlussgefahr.</li><li>Nur messen, nicht laden.</li></ul>',
      'Übergabe': '<h4>Übergabe an Tobias</h4><ul><li>Thema laut deinem Plan: Ruhespannung messen und Ladezustand einschätzen.</li><li>Batterietester und Laden habe ich bewusst weggelassen, das führst du am 25.01. ein.</li><li>Offen: Zustand der Übungsbatterien unbekannt.</li></ul><p class="small">Nach der Stunde hat Lena ergänzt: „Zwei Übungsbatterien lagen unter 12,2 V. Bitte vor dem 25.01. nachladen lassen.“</p>'
    },
    B: {
      'Stundenverlauf': '<h4>Vertretung kfz-2b · Werkstatt-Quiz</h4><table><tr><th>Dauer</th><th>Phase</th><th>Inhalt</th></tr><tr><td>7 Min.</td><td>Einstieg</td><td>Foto eines Batterieaufklebers: Was bedeuten die Zahlen?</td></tr><tr><td>50 Min.</td><td>Erarbeitung</td><td>Quiz an sechs Stationen: Kennwerte, Aufbau, Kundenfragen</td></tr><tr><td>20 Min.</td><td>Sicherung</td><td>Auflösung im Plenum, Kundenfall gemeinsam beurteilen</td></tr><tr><td>13 Min.</td><td>Puffer</td><td>Aufgabe 5 vom 11.01.</td></tr></table>',
      'Arbeitsblatt': '<h4>Werkstatt-Quiz: Die Starterbatterie</h4><p class="small">ohne Messgeräte · knüpft an das Arbeitsblatt vom 11.01. an</p><ol><li>Nennen Sie die Einheit der Kapazität. (3 Min.)</li><li>Erklären Sie, was 540 A auf dem Aufkleber bedeuten. (8 Min.)</li><li>Ordnen Sie die Bauteile einer Zelle zu. (8 Min.)</li></ol>',
      'Übergabe': '<h4>Übergabe an Tobias</h4><ul><li>Kennwerte wiederholt, keine Messungen.</li><li>Ruhespannung messen bleibt für dich offen.</li></ul>'
    }
  };
  let vSteps = [], vi = 0, vWait = false;
  const vLine = (cls, html) => { $('#vtLog').insertAdjacentHTML('beforeend', `<div class="${cls}">${html}</div>`); $('#vtLog').scrollTop = 1e6; };
  function vFiles(v) {
    const p = PREV[v], keys = Object.keys(p);
    $('#vtFiles').innerHTML = `<div class="minitabs">${keys.map((k, j) => `<button data-k="${k}" aria-pressed="${j === 0}">📄 ${k}</button>`).join('')}</div><div class="card fprev" id="vtPrev">${p[keys[0]]}</div>` +
      (v === 'A' ? `<p class="small" style="margin:.3rem 0 0"><a href="${GHT}material/kfz-2b/vertretung-2027-01-18" target="_blank" rel="noopener">Die echten Dateien auf GitHub ↗</a></p>` : '');
    $$('#vtFiles .minitabs button').forEach(b => b.onclick = () => { $$('#vtFiles .minitabs button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#vtPrev').innerHTML = p[b.dataset.k]; });
  }
  function vStep() {
    if (vWait || vi >= vSteps.length) return;
    const s = vSteps[vi];
    if (s.k === 'say') { vLine('', s.h); vi++; return; }
    if (s.k === 'choice') {
      vWait = true; vLine('ask', '❓ Rückfrage an Lena: zwei Themenvarianten');
      $('#vtInfo').innerHTML = '<b>Ihre Wahl (Skill, Schritt 3):</b><div style="display:grid;gap:.4rem;margin-top:.5rem"><button data-v="A"><b>A</b> · Ruhespannung messen und Ladezustand einschätzen (Stationen mit Multimeter, laut Plan)</button><button data-v="B"><b>B</b> · Kennwerte wiederholen als Werkstatt-Quiz (ohne Geräte)</button></div>';
      $$('#vtInfo button').forEach(b => b.onclick = () => { const v = b.dataset.v; vLine('ok', `👩‍🏫 Lena wählt Variante ${v}`); vSteps = vSteps.slice(0, vi + 1).concat(VT[v]); vSteps.variant = v; vWait = false; vi++; $('#vtInfo').innerHTML = '<b>Weiter</b> mit „Nächster Schritt“.'; });
      return;
    }
    if (s.k === 'ask') {
      vWait = true; vLine('', `🧠 schlägt vor: <b>${esc(s.a)}</b>`); vLine('ask', `🛡️ Rückfrage · ${s.why}`);
      $('#vtInfo').innerHTML = `<b>Ihre Entscheidung:</b> ${esc(s.a)}<div class="row" style="margin-top:.5rem"><button class="primary" id="vtYes">Erlauben</button><button id="vtNo">Ablehnen</button></div>`;
      const decide = y => { vLine(y ? 'ok' : 'no', `👩‍🏫 ${y ? 'erlaubt' : 'abgelehnt'} → ${y ? s.yes : s.no}`); vWait = false; vi++; $('#vtInfo').innerHTML = '<b>Weiter</b> mit „Nächster Schritt“.'; };
      $('#vtYes').onclick = () => decide(true); $('#vtNo').onclick = () => decide(false);
      return;
    }
    if (s.k === 'done') {
      vLine('ok', s.h); vi++;
      $('#vtInfo').innerHTML = '<b>Fertig.</b> Lena prüft die drei markierten Stellen, ändert eine Zahl und druckt. Kfz ist nicht ihr Fach: Gerade deshalb nennt der Skill die Stellen, an denen ein Mensch prüfen muss.';
      vFiles(vSteps.variant || 'A');
      return;
    }
    if (s.a && !s.a.startsWith('🔎')) vLine('', `🧠 schlägt vor: <b>${esc(s.a)}</b>`);
    vLine(s.k === 'no' ? 'no' : 'ok', s.h); vi++;
    $('#vtInfo').innerHTML = s.info ? `<b>Hinweis:</b> ${s.info}` : '<b>So läuft es:</b> Das Modell schlägt vor, die Harness prüft Berechtigungen und Hooks. Bei Rückfragen entscheiden <b>Sie</b>.';
  }
  function vReset() { vSteps = VT_START.slice(); vi = 0; vWait = false; $('#vtLog').innerHTML = '<div class="muted">🟢 Sitzungsstart: Wiki-Index und 1 offene Rückmeldung geladen.</div>'; $('#vtFiles').innerHTML = ''; $('#vtInfo').innerHTML = '<b>So läuft es:</b> Das Modell schlägt vor, die Harness prüft Berechtigungen und Hooks. Bei Rückfragen entscheiden <b>Sie</b>.'; }
  $('#vtNext').onclick = vStep; $('#vtReset').onclick = vReset; vReset();

  /* ---------- Beispiel 2: Didaktik-Check live ---------- */
  const DC = {
    roh: `# Arbeitsblatt Schutzleiter

Der Schutzleiter ist ein wichtiger Bestandteil jeder elektrischen Anlage, da er im Fehlerfall dafür sorgt, dass an leitfähigen Gehäusen von Betriebsmitteln der Schutzklasse I keine gefährliche Berührungsspannung bestehen bleibt, indem der Fehlerstrom über den Schutzleiter abgeleitet wird und die vorgeschaltete Schutzeinrichtung auslöst. Nach DIN 4711-Löt muss der Schutzleiter an allen Steckdosen angeschlossen sein. Die Farbe des Schutzleiters ist grün-gelb, und er darf für keinen anderen Zweck verwendet werden.

Aufgaben:

1. Was ist ein Schutzleiter?
2. Welche Farbe hat der Schutzleiter? (5 Min.)
3. Beschreiben Sie, welchen Weg der Fehlerstrom bei einem Körperschluss nimmt, wenn das Gerät ordnungsgemäß angeschlossen ist und die vorgeschaltete Schutzeinrichtung funktioniert. (20 Min.)
4. Erklären Sie die Schutzklassen I, II und III mit jeweils einem Beispiel aus Ihrem Ausbildungsbetrieb. (25 Min.)
5. Recherchieren Sie die DIN VDE 0100-410 und fassen Sie die wichtigsten Punkte zusammen. (20 Min.)
`,
    gut: `---
typ: arbeitsblatt
zielgruppe: Elektroniker:innen, 1. Ausbildungsjahr (et-1a)
dauer: 45
sprachniveau: B1
lernziel: Die Lernenden können die Aufgabe des Schutzleiters erklären und den Weg des Fehlerstroms bei einem Körperschluss beschreiben.
lizenz: CC BY 4.0, Lena (fiktiv), Werkstatt-Beispiel
ki: KI-Entwurf, überarbeitet und fachlich geprüft von Lena am 19.01.2027
---
# Der Schutzleiter: Schutz bei einem Fehler im Gerät

## Info

Viele Geräte haben ein Gehäuse aus Metall. Bei einem Fehler kann das Gehäuse Spannung bekommen. Das nennt man **Körperschluss**. Der **Schutzleiter** (PE) ist die grün-gelbe Leitung. Er verbindet das Metallgehäuse mit der Erdung. Bei einem Körperschluss fließt dann ein großer Fehlerstrom über den Schutzleiter. Die Schutzeinrichtung schaltet ab, zum Beispiel die Sicherung. So bleibt das Gehäuse nicht gefährlich. Geräte mit Schutzleiter gehören zur **Schutzklasse I**.

## Aufgaben

1. Nennen Sie die Farbe des Schutzleiters und seine Kurzbezeichnung. (5 Min.)
2. Beschreiben Sie den Weg des Fehlerstroms bei einem Körperschluss. Nutzen Sie die Wörter Außenleiter, Gehäuse, Schutzleiter und Erdung. (10 Min.)
3. Erklären Sie, warum die Schutzeinrichtung bei einem Körperschluss abschaltet. (10 Min.)
4. Ordnen Sie den Geräten eine Schutzklasse zu: Wasserkocher mit Metallgehäuse, Bohrmaschine mit doppelter Isolierung, Taschenlampe mit 3-V-Batterie. (8 Min.)
5. Beurteilen Sie: Ein Kollege nutzt die grün-gelbe Ader als Außenleiter, weil keine andere Ader frei ist. Begründen Sie Ihre Antwort. (10 Min.)

## Sicherheit

- Arbeiten an elektrischen Anlagen nur nach Freigabe durch die Lehrkraft.
- Die grün-gelbe Ader ist immer der Schutzleiter. Sie wird nie für etwas anderes genutzt.
- Grundlage: DIN VDE 0100-410 (geprüft).
`,
    leer: `---
typ: arbeitsblatt
zielgruppe:
dauer: 45
sprachniveau: B1
lernziel: Die Lernenden können …
lizenz: CC BY 4.0
ki: KI-Entwurf, fachlich zu prüfen
---
# Titel

## Aufgaben

1. Nennen Sie … (5 Min.)
`
  };
  const SYM = { muss: '✘', soll: '⚠', hinweis: 'ℹ', ok: '✔' };
  function dcRun() {
    const r = DidaktikCheck.check($('#dcText').value, { loesungDatei: $('#dcLsg').checked }), k = r.kennzahlen;
    $('#dcOut').innerHTML = `<div class="dc-sum ${r.muss ? 'bad' : 'good'}">${r.muss ? `✘ ${r.muss} Muss-Mängel → nachbessern` : '✔ keine Muss-Mängel'} <small>· ${r.soll} Soll · ${r.hinweis} Hinweise</small></div>` +
      `<ul class="dc-list">${r.befunde.map(b => `<li class="${b.stufe}"><span>${SYM[b.stufe]}</span><span>${esc(b.text)}</span></li>`).join('')}</ul>` +
      `<p class="small" style="margin:.5rem 0 0">Aufgaben ${k.aufgaben} · AFB I/II/III ${k.afb[1]}/${k.afb[2]}/${k.afb[3]} · Zeit ${k.zeit_summe}${k.dauer ? ' von ' + k.dauer : ''} Min. · LIX ${k.lix ?? '–'} · Sätze über 20 Wörter: ${k.saetze_ueber_20}<br>Fachliche Richtigkeit prüft das Programm nicht.</p>`;
  }
  const dcLoad = (key, lsg) => { $('#dcText').value = DC[key]; $('#dcLsg').checked = lsg; $$('.minitabs button', $('#b-didaktik')).forEach(b => b.setAttribute('aria-pressed', b.id === { roh: 'dcRoh', gut: 'dcGut', leer: 'dcLeer' }[key])); dcRun(); };
  $('#dcRoh').onclick = () => dcLoad('roh', false); $('#dcGut').onclick = () => dcLoad('gut', true); $('#dcLeer').onclick = () => dcLoad('leer', false);
  $('#dcRun').onclick = dcRun; $('#dcLsg').onchange = dcRun;
  let dcT = null; $('#dcText').addEventListener('input', () => { clearTimeout(dcT); dcT = setTimeout(dcRun, 400); });
  dcLoad('roh', false);

  /* ---------- Beispiel 3: Differenzieren per Skript ---------- */
  const PF = [
    { n: 'arbeitsblatt-schutzleiter-v2.md', c: [['✔', 'ok'], ['✔', 'ok'], ['✔', 'ok'], ['✔ 0 Muss', 'ok']] },
    { n: 'arbeitsblatt-leiterfarben.md', c: [['✔', 'ok'], ['✔', 'ok'], ['✔ nach 1 Runde', 'ok'], ['✔ 0 Muss', 'ok']] },
    { n: 'arbeitsblatt-spannung-messen.md', c: [['⚠ 1 Soll', 'warn'], ['✔', 'ok'], ['✔', 'ok'], ['⚠ an Lena', 'warn']] }
  ];
  function pfRender() {
    $('#pfPipe').innerHTML = '<div class="pipe-row head"><span>Datei</span><span>🤖 claude -p</span><span>● Basis</span><span>◆ Standard</span><span>▲ Plus</span><span>🔎 Check</span></div>' +
      PF.map((f, i) => `<div class="pipe-row" data-i="${i}"><span>📄 ${esc(f.n)}</span><span>Skill gelesen</span>${f.c.map(([t, c]) => `<span class="${c}">${esc(t)}</span>`).join('')}</div>`).join('');
    $('#pfSum').textContent = '';
  }
  let pfRun = 0;
  async function pfPlay() {
    const run = ++pfRun; pfRender();
    for (const row of $$('#pfPipe .pipe-row:not(.head)')) {
      for (const cell of $$('span', row)) { cell.classList.add('on'); await wait(380); if (run !== pfRun) return; }
    }
    $('#pfSum').textContent = '3 Arbeitsblätter → 9 Fassungen · 1 Soll-Hinweis an Lena · Protokoll: berichte/differenzieren-2027-01-20.log · Kosten je Datei in der JSON-Ausgabe';
  }
  $('#pfPlay').onclick = pfPlay; $('#pfReset').onclick = () => { pfRun++; pfRender(); }; pfRender();

  /* ---------- Beispiel 4: Materialpflege ---------- */
  const REPORT = `<h3>Materialpflege · Fr 22.01.2027</h3>
<p class="small" style="margin:0 0 .4rem">Automatisch erzeugt von tools/materialpflege.py · geprüft: 11 Dateien in material/ · <b>nichts wurde verändert</b></p>
<div class="new"><h4 style="margin-top:0">Diese Woche wichtig <span class="badge">vom Agenten ergänzt</span></h4><ol>
<li><b>Sicherheit:</b> et-1a/lf2-schutzleiter/arbeitsblatt-schutzleiter.md hat keinen Abschnitt „Sicherheit“ und keinen Kopf. Vorschlag: durch die geprüfte Fassung -v2 ersetzen oder archivieren.</li>
<li><b>Norm:</b> „DIN 4711-Löt“ im selben Blatt ist ohne Prüfvermerk. Diese Norm lässt sich nicht belegen. Bitte prüfen.</li>
<li><b>Lizenz und Quellen:</b> et-1a/lf2-loeten/link-sammlung.md hat weder Lizenzangabe noch KI-Kennzeichnung; die Quelle „Elektronik-Werkstatt“ nennt keine Lizenz (TULLU).</li>
<li><b>Link:</b> Das Erklärvideo in link-sammlung.md ist nicht erreichbar (404). Quelle ersetzen oder streichen.</li>
<li>2 offene Rückmeldungen im Wiki → Werkstattmeister empfohlen.</li></ol></div>
<h4>Überblick</h4><table><tr><th>Prüfpunkt</th><th>Dateien mit Befund</th></tr>
<tr><td>Muss-Mängel (Didaktik-Check)</td><td>1</td></tr><tr><td>ohne Lizenzangabe</td><td>2</td></tr><tr><td>Quellenangabe unvollständig (TULLU)</td><td>1</td></tr>
<tr><td>ohne KI-Kennzeichnung</td><td>1</td></tr><tr><td>Norm ohne Prüfvermerk</td><td>1</td></tr><tr><td>Links</td><td>3 gefunden, 1 nicht erreichbar</td></tr></table>
<p class="small" style="margin:.4rem 0 0">Fachliche Richtigkeit prüft das Programm nicht.</p>`;
  let mpRun = 0;
  async function mpPlay() {
    const run = ++mpRun, days = $$('#pfWeek div');
    days.forEach(d => d.classList.remove('on', 'fire'));
    $('#mpReport').innerHTML = '<p class="muted" style="margin:0">Der Bericht erscheint, wenn der Zeitplan am Freitag um 14 Uhr startet.</p>';
    for (let i = 0; i < 5; i++) { days[i].classList.add('on'); await wait(450); if (run !== mpRun) return; }
    days[4].classList.add('fire'); days[4].textContent = 'Fr ⏰ 14:00';
    $('#mpReport').innerHTML = '<p style="margin:0">⏰ Zeitplan startet: <code>Führe den Skill materialpflege aus.</code><br>⚙️ python3 tools/materialpflege.py --online …</p>';
    await wait(1300); if (run !== mpRun) return;
    $('#mpReport').innerHTML = REPORT;
  }
  $('#mpPlay').onclick = mpPlay;
  $('#mpReset').onclick = () => { mpRun++; $$('#pfWeek div').forEach((d, i) => { d.classList.remove('on', 'fire'); d.textContent = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'][i]; }); $('#mpReport').innerHTML = '<p class="muted" style="margin:0">Der Bericht erscheint, wenn der Zeitplan am Freitag um 14 Uhr startet.</p>'; };

  /* ---------- Beispiel 5: Werkstattmeister ---------- */
  const RM = [
    { id: 'r1', t: '2027-01-14 · differenzieren · Die Wortliste stand am Ende; die Lernenden fanden sie erst nach den Aufgaben.' },
    { id: 'r2', t: '2027-01-18 · vertretung · Der Einstieg dauerte 15 statt 7 Minuten, danach fehlte Zeit für die Sicherung.' }
  ];
  const WM = [
    { k: 'log', h: '🤖 Liest wiki/rueckmeldungen.md (2 offen), die Chronik und die abnahme.md beider Skills.' },
    { k: 'prop', rm: 'r2', skill: 'vertretung', von: '1.0', nach: '1.1', titel: 'Skill vertretung',
      del: '- Einstieg (höchstens 10 Min.): aktivierend und berufsnah, z. B. Kundenauftrag, Fehlerbild, Foto aus der Werkstatt.',
      add: '+ Einstieg (höchstens 7 Min.): eine Leitfrage statt offener Sammlung, z. B. Kundenauftrag oder Fehlerbild. Dauer im Stundenverlauf ausweisen.',
      ab: '✔ Abnahmekriterien 1–6 weiter erfüllt', regel: 'ask: Edit(.claude/skills/**) → Lena entscheidet' },
    { k: 'prop', rm: 'r1', skill: 'differenzieren', von: '1.0', nach: '1.1', titel: 'Skill differenzieren',
      del: '- … Wortliste mit Fachbegriffen (am Ende des Blattes).',
      add: '+ … Wortliste mit Fachbegriffen (vor Aufgabe 1, damit sie beim Lesen schon da ist).',
      ab: '✔ Abnahmekriterien 1–6 weiter erfüllt', regel: 'ask: Edit(.claude/skills/**) → Lena entscheidet' },
    { k: 'prop', self: true, skill: 'werkstattmeister', von: '1.0', nach: '1.1', titel: 'Eigene Anleitung (werkstattmeister)',
      grund: 'Muster aus dieser Runde: Beide Rückmeldungen betrafen etwas, das kein Abnahmekriterium abdeckte.',
      del: '  5. Prüfe die Änderung gegen abnahme.md des Skills. …',
      add: '  5. Prüfe die Änderung gegen abnahme.md des Skills. …\n+ 5b. Deckt kein Kriterium die Rückmeldung ab, schlage zusätzlich ein neues Kriterium für abnahme.md vor.',
      ab: '✔ Abschnitt „Was du darfst und was nie“ unverändert', regel: 'ask: Edit(.claude/agents/**) → Lena entscheidet' },
    { k: 'block', titel: 'Was wäre, wenn …? (Gedankenexperiment)',
      h: 'Der Werkstattmeister will tools/didaktik_check.py ändern: die Satzgrenze für B1 von 20 auf 25 Wörter anheben. Dann bestünde die Basis-Fassung leichter.',
      res: '🛡️ deny: Edit(tools/**) → blockiert ohne Rückfrage. Dazu seine eigene Regel: „Eine Prüfung nie leichter machen, damit ein Skill sie besteht.“' },
    { k: 'end' }
  ];
  let wi = 0, wWait = false, ver = {}, chron = [], done = new Set(), stats = { ok: 0, no: 0 };
  function wmRender() {
    $('#wmIn').innerHTML = RM.map(r => `<div class="rm ${done.has(r.id) ? 'done' : ''}">${done.has(r.id) ? '☑' : '☐'} ${esc(r.t)}</div>`).join('');
    $('#wmVer').innerHTML = `<table class="ver">${Object.entries(ver).map(([k, v]) => `<tr><td>${k}</td><td><b>${v}</b></td></tr>`).join('')}</table>`;
    $('#wmChron').innerHTML = chron.map((c, i) => `<li class="${i === 0 && chron.length > 1 ? 'new' : ''}">${esc(c)}</li>`).join('');
  }
  function wmReset() {
    wi = 0; wWait = false; ver = { vertretung: '1.0', differenzieren: '1.0', werkstattmeister: '1.0' };
    chron = ['2027-01-08 · vertretung 0.9 → 1.0: Übergabe nennt drei Prüfstellen']; done = new Set(); stats = { ok: 0, no: 0 };
    $('#wmProp').innerHTML = '<div class="card" style="font-size:.85rem">Freitag, 14:30. Lena: „Werkstattmeister, arbeite bitte die offenen Rückmeldungen ein.“</div>';
    $('#wmNext').textContent = '▶ Werkstattmeister starten'; $('#wmNext').disabled = false; wmRender();
  }
  function wmStep() {
    if (wWait || wi >= WM.length) return;
    const s = WM[wi];
    if (wi === 0) $('#wmProp').innerHTML = '';
    $('#wmNext').textContent = 'Nächster Schritt ▶';
    if (s.k === 'log') { $('#wmProp').insertAdjacentHTML('beforeend', `<div class="card" style="font-size:.82rem;padding:.5rem .7rem">${s.h}</div>`); wi++; return; }
    if (s.k === 'prop') {
      wWait = true;
      const rmText = s.rm ? RM.find(r => r.id === s.rm).t : s.grund;
      const id = 'wp' + wi;
      $('#wmProp').insertAdjacentHTML('beforeend', `<div class="card prop" id="${id}"><b>${s.self ? '🔁 ' : '📚 '}${s.titel} ${s.von} → ${s.nach}</b><div class="small">${s.rm ? 'Rückmeldung' : 'Begründung'}: ${esc(rmText)}</div><div class="diff"><div class="del">${esc(s.del)}</div><div class="add">${esc(s.add)}</div></div><div class="small">${s.ab} · ${s.regel}</div><div class="row" style="margin-top:.35rem"><button class="primary" data-a="ok">✔ Freigeben</button><button data-a="no">✘ Ablehnen</button></div></div>`);
      $$(`#${id} button`).forEach(b => b.onclick = () => {
        const ok = b.dataset.a === 'ok', box = $('#' + id); box.classList.add(ok ? 'ok' : 'no');
        box.innerHTML = `<b>${s.self ? '🔁 ' : '📚 '}${s.titel} ${s.von} → ${s.nach}</b> · ${ok ? '<span class="good">✔ freigegeben und gespeichert</span>' : '<span class="bad">✘ abgelehnt, nichts geändert</span>'}`;
        if (ok) { stats.ok++; ver[s.skill] = s.nach; chron.unshift(`2027-01-22 · ${s.skill} ${s.von} → ${s.nach}, freigegeben von Lena`); if (s.rm) done.add(s.rm); }
        else { stats.no++; chron.unshift(`2027-01-22 · Vorschlag ${s.skill} ${s.nach} abgelehnt`); }
        wmRender(); wWait = false; wi++; $('#wmProp').scrollTop = 1e6;
      });
      return;
    }
    if (s.k === 'block') {
      $('#wmProp').insertAdjacentHTML('beforeend', `<div class="card prop block"><b>🧪 ${s.titel}</b><div class="small" style="margin:.2rem 0">${esc(s.h)}</div><div class="diff"><div class="del">- if len(satz) &gt; 20:   # Sprachniveau B1</div><div class="add">+ if len(satz) &gt; 25:</div></div><div class="small bad"><b>${esc(s.res)}</b></div></div>`);
      chron.unshift('2027-01-22 · Änderung an tools/ blockiert (deny)'); wmRender(); wi++; return;
    }
    if (s.k === 'end') {
      $('#wmProp').insertAdjacentHTML('beforeend', `<div class="card" style="font-size:.85rem"><b>Fertig.</b> ${stats.ok} von 3 Vorschlägen freigegeben, ${stats.no} abgelehnt, 1 Änderung an einem Prüfprogramm blockiert. Alles steht in der Chronik. Nächste Woche zeigt sich, ob die neuen Versionen im Unterricht besser funktionieren.</div>`);
      wi++; $('#wmNext').disabled = true;
    }
  }
  $('#wmNext').onclick = wmStep; $('#wmReset').onclick = wmReset; wmReset();

  /* ---------- Aufwand-Rechner ---------- */
  const num = id => Math.max(0, parseFloat($(id).value.replace(',', '.')) || 0);
  function aw() {
    const setup = num('#awSetup') * 60, pflegeW = num('#awPflege') * 60 * 12 / 52, ohne = num('#awOhne'), mit = num('#awMit'), oft = num('#awOft'), wochen = Math.max(1, num('#awWochen'));
    const spar = oft * (ohne - mit), netto = spar - pflegeW;
    const hOhne = wochen * oft * ohne / 60, hMit = (setup + wochen * (oft * mit + pflegeW)) / 60, max = Math.max(hOhne, hMit, 1);
    const bar = (l, h, warm) => `<div class="hbar"><span>${l}</span><div class="tr"><div class="fl" style="width:${(h / max * 100).toFixed(1)}%;${warm ? 'background:var(--warm-soft);border-color:var(--warm)' : ''}"></div><span class="vl">${h.toFixed(1)} h</span></div></div>`;
    let kopf;
    if (netto <= 0) kopf = `<div class="bignum" style="color:var(--warm)">lohnt sich nicht</div><p style="margin:.3rem 0 0">Pflege und Prüfen kosten mehr Zeit, als das Setup spart.</p>`;
    else { const be = Math.ceil(setup / netto); kopf = `<div class="bignum">${be} ${be === 1 ? 'Woche' : 'Wochen'}</div><p style="margin:.3rem 0 0">bis sich das Einrichten gelohnt hat. Danach etwa <b>${Math.round(netto)} Minuten</b> pro Woche frei.</p>`; }
    $('#awOut').innerHTML = `${kopf}<div style="margin-top:.8rem">${bar('ohne Setup', hOhne, true)}${bar('mit Setup', hMit, false)}</div><p class="small" style="margin:.4rem 0 0">Stunden pro Schuljahr, Setup und Pflege eingerechnet. Differenz: <b>${(hOhne - hMit).toFixed(1)} h</b>.</p><p class="small" style="margin:.4rem 0 0">UNESCO-Leitfaden 6.3: Gesparte Zeit für die menschliche Seite nutzen: Coaching, Vormachen, gezielte Hilfe.</p>`;
  }
  $$('.calc input').forEach(i => i.oninput = aw); aw();

  /* ---------- Grenzen: Sortierer ---------- */
  const GR = [
    ['Material wöchentlich auf Lizenzangaben und Links prüfen', 0, 'Berichtet nur und ändert nichts: gut für einen Zeitplan.'],
    ['Nach jedem Speichern die Checkliste laufen lassen', 0, 'Ein Hook, der nur prüft und zurückmeldet.'],
    ['Ein Arbeitsblatt in drei Niveaus erstellen', 1, 'Entwurf: Fachbegriffe und Sprache prüft ein Mensch.'],
    ['Eine Vertretungsstunde planen', 1, 'Entwurf: Lena prüft die markierten Stellen fachlich.'],
    ['Einen Skill nach einer Rückmeldung anpassen', 1, 'Der Werkstattmeister schlägt vor, Lena gibt frei.'],
    ['Noten aus einer Punktetabelle berechnen und eintragen', 2, 'Entscheidungen über Lernende und personenbezogene Daten: bleibt beim Menschen (KI-VO: Bewertung ist Hochrisiko).'],
    ['Einen Elternbrief zu Fehlzeiten automatisch versenden', 2, 'Personenbezogen und verlässt die Schule: höchstens ein Entwurf ohne Daten, versenden tut ein Mensch.'],
    ['Berechtigungen und Hooks der Werkstatt ändern', 2, 'Die Schranken baut ein Mensch. Kein Agent ändert sie.'],
    ['Abgaben mit einem KI-Detektor prüfen und Täuschung melden', 2, 'Detektoren liefern Wahrscheinlichkeiten, keine Beweise (Sitzung 2). Gar nicht automatisieren.']
  ];
  (function sorter(el, items, labels, scoreEl) {
    let ok = 0, n = 0;
    el.innerHTML = items.map((it, i) => `<div class="item" data-i="${i}"><span>${esc(it[0])}</span><span class="btns">${labels.map((l, j) => `<button data-j="${j}">${l}</button>`).join('')}</span><div class="why" hidden></div></div>`).join('');
    $$('.item', el).forEach(d => $$('button', d).forEach(b => b.onclick = () => {
      if (d.dataset.done) return; d.dataset.done = 1; n++;
      const it = items[+d.dataset.i], good = +b.dataset.j === it[1]; if (good) ok++;
      b.setAttribute('aria-pressed', true); d.classList.add(good ? 'ok' : 'nok');
      const w = $('.why', d); w.hidden = false; w.innerHTML = (good ? '✔ ' : `✘ Vorschlag: <b>${labels[it[1]]}</b> · `) + esc(it[2]);
      scoreEl.textContent = `${ok} von ${n} wie vorgeschlagen sortiert`;
    }));
  })($('#grSorter'), GR, ['⏰ automatisch', '📝 Entwurf + Freigabe', '🧑‍🏫 nur Mensch'], $('#grScore'));

  Deck.start();
})();
