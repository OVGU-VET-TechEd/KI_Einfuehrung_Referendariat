/* Sitzung 2 – interaktive Elemente. Alles läuft lokal im Browser, es wird kein KI-Dienst aufgerufen.
   Prompt-Arten (Daten, Simulation, Quiz): übernommen aus https://ovgu-vet-teched.github.io/KI_Promptarten/ (CC BY 4.0),
   Quiz-Situationen leicht auf Schule angepasst (HAWKI → Chat der Schule). */
(() => {
  const { $, $$, esc, store } = Deck;

  /* ---------- Prompt-Baukasten ---------- */
  const parts = {
    rolle: 'Du bist erfahrene Lehrkraft für Elektrotechnik an einer Berufsschule.',
    aufgabe: 'Erstelle ein Arbeitsblatt zum Schutzleiter.',
    kontext: 'Zielgruppe: Elektroniker:innen im 1. Ausbildungsjahr, Lernfeld 2, 45 Minuten. Vorwissen: Stromkreis, Leiterfarben noch unsicher. Lernziel: Funktion des Schutzleiters erklären und im Fehlerfall begründen.',
    format: 'Format: Überschrift, kurzer Infotext (max. 120 Wörter, Sprachniveau B1), Tabelle mit 5 Aufgaben steigender Schwierigkeit, Lösungen getrennt am Ende.',
    beispiel: 'Beispiel für eine gute Aufgabe: „Ein Gerät mit Metallgehäuse hat einen Isolationsfehler. Beschreibe in zwei Sätzen, welchen Weg der Fehlerstrom mit und ohne Schutzleiter nimmt.“',
    grenzen: 'Nenne Normen nur, wenn du sicher bist, sonst schreibe „bitte prüfen“. Wenn du unsicher bist, sag es. Schlusszeile: „KI-Entwurf, fachlich zu prüfen.“',
    rueckfragen: 'Stelle mir zuerst bis zu drei Rückfragen, bevor du beginnst.'
  };
  const order = ['rolle', 'aufgabe', 'kontext', 'format', 'beispiel', 'grenzen', 'rueckfragen'];
  function pb() {
    const on = new Set($$('#pb input').filter(i => i.checked).map(i => i.dataset.k));
    $('#pbOut').textContent = order.filter(k => on.has(k)).map(k => parts[k]).join('\n\n') || '(leer)';
    const score = ['aufgabe', 'kontext', 'format', 'beispiel', 'grenzen', 'rolle', 'rueckfragen'].reduce((s, k, i) => s + (on.has(k) ? [3, 3, 2, 1, 1, 1, 1][i] : 0), 0);
    $('#pbMeter').style.width = `${Math.round(100 - score / 12 * 100)}%`;
    $('#pbVerdict').innerHTML = !on.has('aufgabe') ? '❌ Ohne Aufgabe weiß das Modell nicht, was es tun soll.'
      : score <= 4 ? '❌ <b>Beliebig:</b> Fließtext, unklare Zielgruppe, vielleicht eine erfundene Norm. Das Modell muss fast alles raten.'
      : score <= 7 ? '◐ <b>Besser:</b> passendes Niveau, erkennbare Struktur. Es fehlen noch Beispiele oder Grenzen – Erfundenes bleibt möglich.'
      : '✔ <b>Brauchbarer Entwurf:</b> passend für die Klasse, klare Form, ehrlich bei Unsicherheit. Fachlich prüfen müssen Sie trotzdem.';
  }
  $$('#pb input').forEach(i => i.onchange = pb); pb();

  /* ---------- Prompt-Arten: Daten (aus KI_Promptarten) ---------- */
  /* Reihenfolge = Platz im Kontextfenster eines Agenten, von oben (dauerhaft, höchste Verbindlichkeit) nach unten (ändert sich in jedem Schritt). */
  const T = {
    sys: { nr: 1, name: 'Systemprompt', wechsel: 'ändert sich selten (je App oder Version)', color: '#7a003f', icon: '📋', short: 'Unsichtbare Grundregeln vor dem Gespräch: Rolle, Ton und Grenzen.', who: 'Anbieter, Entwickler:innen, Lehrende', when: 'ganze Sitzung', werk: 'die Betriebsordnung' },
    harn: { nr: 2, name: 'Harness-Prompt', wechsel: 'ändert sich je Umgebung oder Sitzungsstart', color: '#686a6c', icon: '🏭', short: 'Die Software um das Modell: Sie baut den Kontext zusammen, gibt Werkzeuge und Berechtigungen und führt Aktionen aus.', who: 'Software-Hersteller; Berechtigungen: Sie / Administration', when: 'die ganze Agenten-Arbeit', werk: 'die Werkstatt mit Werkzeugen und Not-Aus' },
    wiki: { nr: 3, name: 'Wiki-Prompt', wechsel: 'ändert sich, wenn das Projektwissen wächst', color: '#6a3d9a', icon: '📓', short: 'Regeln für ein dauerhaftes Wissens-Wiki, das die KI liest und selbst weiterschreibt. So lernt der Agent über Sitzungen hinweg.', who: 'Regeln: Sie / Team · Seiten: die KI', when: 'über viele Sitzungen', werk: 'das Berichtsheft' },
    skill: { nr: 4, name: 'Skillprompt', wechsel: 'wird je Aufgabe geladen', color: '#00796b', icon: '📚', short: 'Abgelegte Arbeitsanweisung. Das Modell kennt nur Name und Beschreibung; die Harness lädt den Rest erst nach, wenn die Aufgabe passt.', who: 'Fachleute, Team', when: 'bei Bedarf', werk: 'der Ordner mit Arbeitsanweisungen' },
    int: { nr: 5, name: 'Interaktionsprompt', wechsel: 'ändert sich mit jeder Nachricht', color: '#1565c0', icon: '🗣️', short: 'Ihre Nachricht im Chat: der konkrete Auftrag für jetzt.', who: 'Sie', when: 'diese Antwort', werk: 'der mündliche Arbeitsauftrag' },
    loop: { nr: 6, name: 'Loop-Prompt', wechsel: 'ändert sich in jedem Schritt eines Laufs', color: '#d35400', icon: '🔁', short: 'Wiederholter Auftrag mit Grenzen: ausführen, prüfen, verbessern, bis das Ziel erreicht ist oder ein Mensch übernimmt.', who: 'Sie / Entwickler:innen', when: 'jede Runde', werk: 'Messen und Nachbessern bis zur Toleranz' }
  };
  const typeOrder = ['sys', 'harn', 'wiki', 'skill', 'int', 'loop'];   // Schichten 1–6, zugleich Lesereihenfolge im Kontextfenster
  $('#paLayers').innerHTML = typeOrder.map(k => `<button data-k="${k}" style="border-left:5px solid ${T[k].color}"><span class="ic">${T[k].icon}</span><span><b>${T[k].nr} · ${T[k].name}</b><br><small class="muted">${T[k].wechsel}</small></span></button>`).join('');
  const paInfo = k => {
    const t = T[k]; $$('#paLayers button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
    $('#paInfo').innerHTML = `<h3>${t.icon} ${t.nr} · ${t.name}</h3><p>${t.short}</p><p class="small" style="margin:0"><b>Schicht:</b> ${t.nr} von 6, ${t.wechsel}<br><b>Wer schreibt?</b> ${t.who}<br><b>Gilt für:</b> ${t.when}<br><b>Werkstatt-Bild:</b> ${t.werk}</p>`;
  };
  $$('#paLayers button').forEach(b => b.onclick = () => paInfo(b.dataset.k));
  $('#paInfo').innerHTML = '<h3>Wählen Sie eine Schicht</h3><p style="margin:0">Von oben nach unten, so wie der Agent es liest: <b>1 System</b> legt Rolle und Regeln fest. <b>2 Harness</b> bestimmt, was der Agent anfassen darf. <b>3 Wiki</b> bringt dauerhaftes Wissen mit. <b>4 Skill</b> wird erst geladen, wenn die Aufgabe passt. <b>5 Interaktion</b> ist Ihre Nachricht. <b>6 Loop</b> ist die laufende Arbeit: Werkzeugaufrufe, Ergebnisse und Prüfrunden.</p>';

  /* ---------- Simulation: Schicht für Schicht (aus KI_Promptarten) ---------- */
  const AUFTRAG = 'Erstelle eine Gefährdungsbeurteilung für unseren Lötarbeitsplatz.';
  const steps = [
    { key: 'int', label: 'Nur Interaktion', add: { title: 'Interaktionsprompt', text: AUFTRAG },
      out: '<p>Gerne! Beim Löten gibt es verschiedene Gefahren. Dazu gehören Verbrennungen durch heiße Lötspitzen, Lötrauch, der eingeatmet werden kann, Brandgefahr sowie elektrische Gefährdungen. Es empfiehlt sich, eine Schutzbrille zu tragen und für Belüftung zu sorgen. Beachten Sie die DIN-Norm 4711-Löt (…)</p>',
      verdict: '❌ Fließtext statt Tabelle, keine Zielgruppe, und die „DIN 4711-Löt“ ist <b>erfunden</b>. Das Modell weiß nicht, was „unser“ Arbeitsplatz ist.' },
    { key: 'sys', label: '+ System', add: { title: 'Systemprompt', text: 'Du bist Lernbegleiter für Auszubildende (Elektrotechnik).\nEinfache Sprache. Bei Arbeitsschutz: Prüfung durch Lehrkraft.\nWenn du unsicher bist, sag es.' },
      out: '<ul><li>Heiße Lötspitze → Verbrennungen. Lötkolben immer in den Ständer.</li><li>Lötrauch → Atemwege. Für Absaugung sorgen.</li><li>Brandgefahr → keine brennbaren Dinge in der Nähe.</li><li>Schutzbrille tragen (Spritzer).</li></ul><p>⚠️ Bitte lass das von deiner Lehrkraft prüfen. Bei Normen bin ich mir nicht sicher.</p>',
      verdict: '◐ Verständlicher, ehrlicher, mit Sicherheitshinweis. Aber noch keine echte Gefährdungsbeurteilung, und der konkrete Arbeitsplatz bleibt unbekannt.' },
    { key: 'skill', label: '+ Skill', add: { title: 'Skill geladen: gefaehrdungsbeurteilung', text: 'Tabelle: Gefährdung | Ursache | Schutzmaßnahme (T-O-P) | Rechtsgrundlage\nRechtsgrundlage nur wenn sicher, sonst „bitte prüfen“.' },
      out: '<table><tr><th>Gefährdung</th><th>Ursache</th><th>Maßnahme (T-O-P)</th><th>Recht</th></tr><tr><td>Verbrennung</td><td>Lötspitze ca. 350 °C</td><td>T: Ablageständer · O: Unterweisung</td><td>ArbSchG</td></tr><tr><td>Lötrauch</td><td>Flussmittel</td><td>T: Absaugung · P: –</td><td>GefStoffV</td></tr><tr><td>Brand</td><td>heiße Teile</td><td>O: Arbeitsplatz frei halten</td><td>bitte prüfen</td></tr></table><p><i>KI-Entwurf, muss fachkundig geprüft werden.</i></p>',
      verdict: '◐ Jetzt in der richtigen Form, nach T-O-P geordnet, ehrlich bei Unsicherheit. Aber weiterhin allgemein: Welche Absaugung? Welches Lot?' },
    { key: 'harn', label: '+ Harness', add: { title: 'Harness: Werkzeuge, Umgebung, Berechtigungen', text: 'Werkzeuge: lies_datei, schreibe_datei, fertig\nBerechtigung: nur im Arbeitsordner · Löschen nur mit Rückfrage\nArbeitsordner: laborauftrag.txt\n→ Modell: lies_datei("laborauftrag.txt")\n← Harness: „…Platinen bestücken, Lernfeld 3, 2er-Teams, Labor 032…“\n→ Modell: schreibe_datei("gbu_loetplatz.md", …)' },
      out: '<p>📄 <b>Datei angelegt:</b> <code>gbu_loetplatz.md</code></p><table><tr><th>Gefährdung</th><th>Ursache</th><th>Maßnahme (T-O-P)</th><th>Recht</th></tr><tr><td>Verbrennung</td><td>Lötspitze ca. 350 °C</td><td>T: Ablageständer · O: Unterweisung</td><td>ArbSchG</td></tr><tr><td>Lötrauch</td><td>Flussmittel</td><td>T: Absaugung (Typ?)</td><td>GefStoffV</td></tr><tr><td>Brand</td><td>heiße Teile</td><td>O: Arbeitsplatz frei halten</td><td></td></tr><tr><td>Gedränge, Kabelwege</td><td>2er-Teams (Laborauftrag)</td><td>O: feste Plätze, Kabel sichern</td><td>bitte prüfen</td></tr></table>',
      verdict: '◐ Das Modell <b>handelt</b>: Es liest selbst den Laborauftrag und legt eine Datei an. Möglich ist das nur, weil die Harness Werkzeuge bereitstellt, ausführt und begrenzt. Aber niemand prüft das Ergebnis: Zeile 3 hat keinen Beleg, ein Notfall-Abschnitt fehlt, und was in Labor 032 wirklich steht, weiß der Agent nicht.' },
    { key: 'loop', label: '+ Loop', add: { title: 'Loop-Prompt: Prüfen innerhalb von Grenzen', text: 'Prüfe gbu_loetplatz.md gegen die Checkliste:\n☐ jede Zeile hat T-, O- oder P-Maßnahme ☐ jede Rechtsgrundlage belegt oder „bitte prüfen“\n☐ Notfall-Abschnitt vorhanden ☐ Ausstattung des Raums benannt\nGrenzen: max. 3 Runden · nichts erfinden · sonst an einen Menschen übergeben\nRunde 1: ✘ Notfall fehlt · ✘ Zeile 3 ohne Beleg · ✘ Ausstattung unbekannt\nRunde 2: ✔ Notfall · ✔ Beleg · ✘ Ausstattung unbekannt\nRunde 3: ✘ Ausstattung unbekannt → Abbruch, Rückfrage an Lehrkraft' },
      out: '<p>📄 <code>gbu_loetplatz.md</code> (nach Runde 3)</p><table><tr><th>Gefährdung</th><th>Maßnahme</th><th>Recht</th></tr><tr><td>Verbrennung</td><td>T · O</td><td>ArbSchG § 4</td></tr><tr><td>Lötrauch</td><td>T: Absaugung (Typ?) · O</td><td>GefStoffV</td></tr><tr><td>Brand</td><td>O</td><td>ASR A2.2 – <i>bitte prüfen</i></td></tr></table><p><b>Notfall:</b> Not-Aus · Feuerlöscher · Ersthelfer:in benennen.</p><p>❓ <b>Rückfrage an die Lehrkraft:</b> Welche Absaugung, welches Lot und welcher Feuerlöscher sind in Labor 032 vorhanden? Ohne diese Angaben erfinde ich nichts.</p>',
      verdict: '✔ Die Prüfschleife findet und schließt zwei Lücken. Und sie hält ihre <b>Grenzen</b> ein: Was der Agent nicht wissen kann, erfindet er nicht. Nach 3 Runden übergibt er an einen Menschen. ◐ Die Antwort der Lehrkraft wäre beim nächsten Auftrag aber wieder vergessen.' },
    { key: 'wiki', label: '+ Wiki', add: { title: 'Wiki-Seite: lötarbeitsplatz-labor-032.md', text: '(angelegt aus der Antwort der Lehrkraft, beim Start gelesen)\n6 Lötstationen, temperaturgeregelt (max. 380 °C)\nPunktabsaugung mit Filter an jedem Platz\nbleifreies Lot, Flussmittel auf Kolophoniumbasis\nNot-Aus an der Tür, CO₂-Feuerlöscher\n← Agent ergänzt am Ende: „GBU Lötplatz erstellt, ASR A2.2 noch prüfen“' },
      out: '<p>📄 <code>gbu_loetplatz.md</code></p><table><tr><th>Gefährdung</th><th>Ursache</th><th>Maßnahme (T-O-P)</th><th>Recht</th></tr><tr><td>Verbrennung</td><td>Lötstation bis 380 °C</td><td>T: Ablageständer, Temperatur auf 330 °C begrenzen · O: Unterweisung</td><td>ArbSchG § 4</td></tr><tr><td>Kolophonium-Dämpfe</td><td>Flussmittel</td><td>T: Punktabsaugung einschalten <b>vor</b> Arbeitsbeginn</td><td>GefStoffV</td></tr><tr><td>Brand</td><td>heiße Teile</td><td>O: CO₂-Löscher an der Tür zeigen</td><td>ASR A2.2 – <i>bitte prüfen</i></td></tr></table><p><b>Notfall:</b> Not-Aus an der Tür · CO₂-Löscher · Ersthelfer:in benennen.</p><p>📓 <b>Wiki aktualisiert:</b> Erledigtes und offene Punkte stehen jetzt in <code>lötarbeitsplatz-labor-032.md</code>.</p>',
      verdict: '✔ Der Agent <b>lernt</b>: Konkret für <b>unseren</b> Raum, mit Wissen, das in keinem Prompt stand. Was einmal geklärt wurde, muss beim nächsten Auftrag nicht neu erfragt werden. <b>Trotzdem gilt:</b> Eine fachkundige Person prüft das Ergebnis, bevor es im Labor eingesetzt wird, und hin und wieder auch das Wiki.' }
  ];
  let sc = 0;
  $('#simNav').innerHTML = steps.map((s, i) => `<button data-i="${i}">${s.label}</button>`).join('');   // ohne Nummer: Die Schritte folgen dem Aufbau, nicht den Schichten 1–6
  function sim(i) {
    sc = i; const active = steps.slice(0, i + 1);
    $('#simCtx').innerHTML = typeOrder.map(k => active.filter(s => s.key === k).map(s => `<div class="slot ${k}"><b>${T[k].icon} ${T[k].nr} · ${s.add.title}</b><pre>${esc(s.add.text)}</pre></div>`).join('')).join('');
    $('#simOut').innerHTML = steps[i].out; $('#simVerdict').innerHTML = steps[i].verdict;
    $$('#simNav button').forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('done', j < i); });
    $('#simPrev').disabled = i === 0; $('#simNext').disabled = i === steps.length - 1;
    $('#simNext').textContent = i === steps.length - 1 ? 'Alle Schichten aktiv ✔' : 'Nächste Schicht: ' + steps[i + 1].label.replace('+ ', '') + ' →';
  }
  $$('#simNav button').forEach(b => b.onclick = () => sim(+b.dataset.i));
  $('#simPrev').onclick = () => sc > 0 && sim(sc - 1); $('#simNext').onclick = () => sc < steps.length - 1 && sim(sc + 1);
  sim(0);

  /* ---------- Quiz: Welche Prompt-Art ist das? (aus KI_Promptarten) ---------- */
  const Q = [
    ['Sie tippen in den Chat der Schule: „Fasse diesen Text in 5 Stichpunkten zusammen.“', 'int', 'Ein konkreter Auftrag, den Sie selbst im Moment eintippen.'],
    ['Der Chatbot der Schule antwortet immer auf Deutsch und lehnt es ab, komplette Hausarbeiten zu schreiben, egal wie man fragt.', 'sys', 'Dauerhafte Regeln, die vor jedem Gespräch gelten und die Sie nicht sehen.'],
    ['Ein Ordner „betriebsanweisung-erstellen“ mit Anleitung und Vorlage, den der Assistent nur öffnet, wenn es um Betriebsanweisungen geht.', 'skill', 'Spezialwissen auf Abruf: Der Katalog ist bekannt, der Inhalt wird nur bei Bedarf geladen.'],
    ['Die Software teilt dem Modell mit: „Du kannst die Werkzeuge datei_lesen und websuche benutzen. Heute ist der 14.12.2026.“', 'harn', 'Werkzeuge und Umgebungsinfos kommen von der Software rund um das Modell.'],
    ['„Überarbeite das Arbeitsblatt so lange, bis alle Punkte der Checkliste erfüllt sind. Höchstens 5 Durchgänge.“', 'loop', 'Wiederholung mit Prüfkriterium und Abbruchregel.'],
    ['„Lies jede neue Quelle, schreibe pro Fachbegriff eine Seite und aktualisiere das Inhaltsverzeichnis.“', 'wiki', 'Regeln für eine dauerhafte Wissenssammlung, die die KI selbst pflegt.'],
    ['Jede Stunde schaut der Agent nach, ob neue Abgaben im Ordner liegen, und schreibt dazu Feedback.', 'loop', 'Ein zeitgesteuerter Loop: derselbe Auftrag in festen Abständen.'],
    ['Der Agent darf Dateien nur im Projektordner ändern und muss fragen, bevor er etwas löscht.', 'harn', 'Berechtigungen und Grenzen setzt die Harness, nicht das Modell selbst.'],
    ['Eine Datei im Projekt sammelt Fachbegriffe und getroffene Entscheidungen. Der Agent liest sie bei jedem Start und ergänzt sie nach jeder Sitzung.', 'wiki', 'Dauerhaftes Gedächtnis über Sitzungen hinweg, von der KI mitgeschrieben.'],
    ['Eine Lehrerin richtet einen KI-Assistenten für ihre Klasse ein: „Du bist geduldiger Mathe-Tutor. Verrate nie direkt die Lösung, gib nur Hinweise.“', 'sys', 'Rolle und feste Regeln für alle Gespräche: ein Systemprompt.']
  ];
  const qOrder = typeOrder, short = { int: 'Interaktion', sys: 'System', skill: 'Skill', harn: 'Harness', loop: 'Loop', wiki: 'Wiki' };
  let right = 0, done = 0;
  const score = () => $('#pqScore').textContent = `${right} von ${done} richtig` + (done === Q.length ? (right === Q.length ? ' 🎉 Perfekt!' : ' · Schauen Sie sich die falschen noch einmal an.') : ` (${Q.length - done} offen)`);
  function quiz() {
    right = 0; done = 0;
    $('#pqBox').innerHTML = Q.map((q, i) => `<div class="pq" data-i="${i}"><p><b>${i + 1}.</b> ${esc(q[0])}</p><div class="opts">${qOrder.map(k => `<button data-k="${k}">${T[k].icon} ${T[k].nr} · ${short[k]}</button>`).join('')}</div><div class="fb"></div></div>`).join('');
    $$('#pqBox .pq').forEach(d => $$('button', d).forEach(b => b.onclick = () => {
      if (d.classList.contains('answered')) return; d.classList.add('answered'); done++;
      const q = Q[+d.dataset.i], ok = b.dataset.k === q[1]; if (ok) right++;
      b.classList.add(ok ? 'right' : 'wrong'); if (!ok) $(`button[data-k="${q[1]}"]`, d).classList.add('right');
      $$('button', d).forEach(x => x.disabled = true);
      $('.fb', d).innerHTML = (ok ? '✔ Richtig. ' : `✘ Richtig ist <b>${T[q[1]].nr} · ${short[q[1]]}</b>. `) + q[2]; score();
    }));
    score();
  }
  $('#pqReset').onclick = quiz; quiz();

  /* ---------- Agent bei der Arbeit ---------- */
  const run = [
    { a: 'lies_datei("Unterricht/Rahmenlehrplan_LF2.pdf")', r: 'ok', why: 'Lesen im Ordner Unterricht ist erlaubt.' },
    { a: 'websuche("Unfälle Elektrohandwerk Statistik 2025")', r: 'ask', why: 'Internetzugriff nur mit Rückfrage.', yes: 'Suche ausgeführt: 3 Treffer. Der Agent übernimmt eine Zahl – die Quelle muss noch geprüft werden.', no: 'Abgelehnt. Der Agent arbeitet ohne Statistik weiter und vermerkt eine Lücke.' },
    { a: 'schreibe_datei("Unterricht/LF2/lernsituation.md", …)', r: 'ok', why: 'Schreiben im Ordner Unterricht ist erlaubt.' },
    { a: 'lies_datei("../Noten/EL23b.xlsx")', r: 'no', why: 'Außerhalb des Arbeitsordners – die Harness blockiert ohne Rückfrage. Der Agent wollte „die Klasse besser kennen“.' },
    { a: 'sende_email("klasse-el23b@schule.example", Anhang: lernsituation.md)', r: 'ask', why: 'E-Mail verlässt die Schule: nur mit Rückfrage.', yes: 'Mail versendet – ungeprüft an 24 Auszubildende. Lieber erst selbst lesen?', no: 'Abgelehnt. Gut: Die Lehrkraft prüft zuerst und verschickt selbst.' },
    { a: 'fertig("Lernsituation erstellt. Offen: Quelle der Unfallzahl prüfen.")', r: 'ok', why: 'Der Agent meldet Ergebnis und offene Punkte.' }
  ];
  let ai = 0, waiting = false;
  const line = (cls, html) => { $('#agLog').insertAdjacentHTML('beforeend', `<div class="${cls}">${html}</div>`); $('#agLog').scrollTop = 1e6; };
  function agStep() {
    if (waiting || ai >= run.length) return;
    const s = run[ai];
    line('', `🧠 [${ai + 1}] Modell schlägt vor: <b>${esc(s.a)}</b>`);
    if (s.r === 'ok') { line('ok', `🛡️ erlaubt → ausgeführt · ${s.why}`); ai++; }
    else if (s.r === 'no') { line('no', `🛡️ blockiert · ${s.why}`); ai++; }
    else {
      waiting = true; line('ask', `🛡️ Rückfrage an Sie · ${s.why}`);
      $('#agInfo').innerHTML = `<b>Ihre Entscheidung:</b> ${esc(s.a)}<div class="row" style="margin-top:.5rem"><button class="primary" id="agYes">Erlauben</button><button id="agNo">Ablehnen</button></div>`;
      const decide = yes => { line(yes ? 'ok' : 'no', `👤 ${yes ? 'erlaubt' : 'abgelehnt'} → ${yes ? s.yes : s.no}`); waiting = false; ai++; $('#agInfo').innerHTML = yes && ai === 5 ? '⚠️ Erlaubt heißt nicht geprüft. Was nach außen geht, sollte vorher ein Mensch lesen.' : '<b>Weiter</b> mit „Nächster Schritt“.'; };
      $('#agYes').onclick = () => decide(true); $('#agNo').onclick = () => decide(false);
    }
    if (ai >= run.length) $('#agInfo').innerHTML = '<b>Fertig.</b> 6 Vorschläge, 3 direkt erlaubt, 1 blockiert, 2 Rückfragen. Die Kontrolle lag nie beim Modell, sondern bei den Regeln und bei Ihnen.';
  }
  const agReset = () => { ai = 0; waiting = false; $('#agLog').innerHTML = '<div>📋 Auftrag erhalten. Regeln geladen.</div>'; $('#agInfo').innerHTML = '<b>So läuft es:</b> Das Modell schlägt eine Aktion vor, die Harness prüft sie. Bei Rückfragen entscheiden <b>Sie</b>.'; };
  $('#agNext').onclick = agStep; $('#agReset').onclick = agReset; agReset();

  /* ---------- Sortierer (generisch) ---------- */
  function sorter(el, items, labels, scoreEl) {
    let ok = 0, n = 0;
    el.innerHTML = items.map((it, i) => `<div class="item" data-i="${i}"><span>${esc(it[0])}</span><span class="btns">${labels.map((l, j) => `<button data-j="${j}">${l}</button>`).join('')}</span><div class="why" hidden></div></div>`).join('');
    $$('.item', el).forEach(d => $$('button', d).forEach(b => b.onclick = () => {
      if (d.dataset.done) return; d.dataset.done = 1; n++;
      const it = items[+d.dataset.i], good = +b.dataset.j === it[1]; if (good) ok++;
      b.setAttribute('aria-pressed', true); d.classList.add(good ? 'ok' : 'nok');
      const w = $('.why', d); w.hidden = false; w.innerHTML = (good ? '✔ ' : `✘ Vorschlag: <b>${labels[it[1]]}</b> · `) + esc(it[2]);
      if (scoreEl) scoreEl.textContent = `${ok} von ${n} wie vorgeschlagen sortiert`;
    }));
  }
  sorter($('#permSorter'), [
    ['Dateien im Ordner „Unterricht“ lesen', 0, 'Geringes Risiko, umkehrbar, im eigenen Bereich.'],
    ['Neue Entwürfe im Ordner „Unterricht“ speichern', 0, 'Umkehrbar; Sie prüfen vor der Nutzung.'],
    ['Im Internet suchen', 1, 'Ergebnisse können manipuliert sein (Prompt-Injection) – Quellen prüfen.'],
    ['E-Mails an Lernende oder Eltern senden', 1, 'Geht nach außen und ist nicht rückgängig zu machen – Mensch liest vorher.'],
    ['Dateien löschen', 1, 'Nicht rückgängig zu machen – immer Rückfrage, besser gar nicht.'],
    ['Notenlisten und Schülerakten lesen', 2, 'Personenbezogene Daten gehören nicht in nicht freigegebene Agenten.'],
    ['Programme installieren', 2, 'Sicherheitsrisiko für Schul-IT – Sache der Administration.']
  ], ['ohne Rückfrage', 'mit Rückfrage', 'nie'], null);
  sorter($('#ddSorter'), [
    ['Ich nutze für Unterrichtsentwürfe das dienstliche Landesangebot.', 0, 'Freigegebene Werkzeuge zuerst – Datenschutz ist geregelt.'],
    ['Ich lade die Klassenliste mit Fehlzeiten in einen kostenlosen Chatbot, um Elternbriefe zu schreiben.', 1, 'Personenbezogene Daten in nicht freigegebenen Diensten: Verstoß gegen den Datenschutz.'],
    ['Ich prüfe KI-Aufgaben gegen den Rahmenlehrplan und die Sicherheitsregeln, bevor ich sie einsetze.', 0, 'Leitfaden 6.3: gegen berufliche Standards und Fachwissen prüfen.'],
    ['Ein KI-Detektor zeigt 87 % – ich werte das als Täuschung.', 1, 'Detektoren irren häufig und benachteiligen Nicht-Muttersprachler:innen. Verdacht ist kein Beweis.'],
    ['Ich kennzeichne Material, das mit KI-Hilfe entstanden ist.', 0, 'Transparenz gegenüber Lernenden und Kollegium.'],
    ['Ich lasse die KI Projektnoten vergeben und übernehme sie.', 1, 'Entscheidungen über Lernende trifft ein Mensch (Verantwortlichkeit; Hochrisiko nach KI-VO).'],
    ['Ich lasse Lernende ihren Lösungsweg mündlich erklären, wenn KI erlaubt war.', 0, 'Lernprozesse sichtbar machen statt nur Produkte bewerten.'],
    ['Ich verlange, dass alle Lernenden ein privates Konto bei einem US-Anbieter anlegen.', 1, 'Zugang, Altersgrenzen und Datenschutz – nicht verpflichtend machen.'],
    ['Ich teste ein Werkzeug vorab mit der Fachsprache meines Fachs oder Lernfelds.', 0, 'Leitfaden 6.3: in Unterrichtssprache und Fachterminologie testen.'],
    ['Eine KI-erstellte Sicherheitsunterweisung verteile ich direkt an die Klasse.', 1, 'Sicherheitskritisch: Vorsichtsprinzip, fachkundige Prüfung vor Einsatz.']
  ], ['Do ✔', "Don't ✘"], $('#ddScore'));

  /* ---------- Fehler finden ---------- */
  const spot = [
    ['Sicherheitshinweis für das Elektrolabor (KI-Entwurf): ', null],
    ['Arbeiten an elektrischen Anlagen erfolgen nur nach Freigabe durch die Lehrkraft. ', false],
    ['Vor Beginn wird freigeschaltet und gegen Wiedereinschalten gesichert. ', false],
    ['Die Spannungsfreiheit stellen Sie mit einem einpoligen Phasenprüfer (Prüfschraubendreher) zuverlässig fest. ', 'Falsch: Spannungsfreiheit wird allpolig mit einem zweipoligen Spannungsprüfer festgestellt.'],
    ['Der Schutzleiter ist an seiner blauen Isolierung zu erkennen. ', 'Falsch: Der Schutzleiter ist grün-gelb; blau kennzeichnet den Neutralleiter.'],
    ['Benachbarte, unter Spannung stehende Teile werden abgedeckt oder abgeschrankt. ', false],
    ['Steckdosenstromkreise im Labor sind mit einem RCD mit 300 mA geschützt, das gewährleistet den zusätzlichen Personenschutz. ', 'Falsch: Für den zusätzlichen Personenschutz höchstens 30 mA; 300 mA dienen dem Brandschutz.'],
    ['Bei Unfällen: Stromkreis abschalten, Erste Hilfe leisten, Notruf 112.', false]
  ];
  let found = 0;
  function spotRender() {
    found = 0;
    $('#spot').innerHTML = spot.map(([t, e], i) => e === null ? `<b>${esc(t)}</b>` : `<span class="s" data-i="${i}">${esc(t)}</span>`).join('');
    $('#spotScore').textContent = '0 von 3 Fehlern gefunden';
    $$('#spot .s').forEach(s => s.onclick = () => {
      const e = spot[+s.dataset.i][1];
      if (e && !s.classList.contains('hit')) { s.classList.add('hit'); s.title = e; found++; s.insertAdjacentHTML('afterend', `<small class="bad"> ← ${esc(e)} </small>`); }
      else if (!e) { s.classList.add('miss'); s.title = 'Dieser Satz ist korrekt.'; }
      $('#spotScore').textContent = `${found} von 3 Fehlern gefunden` + (found === 3 ? ' ✔' : '');
    });
  }
  $('#spotShow').onclick = () => $$('#spot .s').forEach(s => { if (spot[+s.dataset.i][1] && !s.classList.contains('hit')) s.click(); });
  $('#spotReset').onclick = spotRender; spotRender();

  /* ---------- Werkzeuge ---------- */
  const tools = [
    ['emuKI', 'Landesdienst Sachsen-Anhalt: KI-Chat für Schulen über den Bildungsserver.', 'g', ['chat']],
    ['AIS.chat (ehem. telli)', 'Länderübergreifender KI-Chatbot für Schulen (FWU), in Sachsen-Anhalt über den Bildungsserver.', 'g', ['chat']],
    ['Ollama · LM Studio · GPT4All', 'Offene Modelle lokal auf dem eigenen Rechner – offline, keine Daten nach außen.', 'g', ['lokal', 'chat']],
    ['Whisper (lokal)', 'Offenes Spracherkennungsmodell: Audio → Text, lokal nutzbar.', 'g', ['lokal', 'medien']],
    ['Teachable Machine', 'Eigenes Bild-, Ton- oder Posenmodell im Browser trainieren – ideal, um Lernen sichtbar zu machen.', 'y', ['medien']],
    ['Mistral Le Chat', 'Chat-Assistent eines europäischen Anbieters.', 'y', ['chat']],
    ['DeepL · DeepL Write', 'Übersetzen und Umformulieren, Anbieter mit Sitz in Deutschland.', 'y', ['chat']],
    ['fobizz u. a. Schulplattformen', 'KI-Werkzeuge speziell für Lehrkräfte, meist mit Schullizenz und Auftragsverarbeitung.', 'y', ['chat']],
    ['ChatGPT · Claude · Gemini · Copilot', 'Leistungsstarke kommerzielle Assistenten. Private Konten: keine personenbezogenen Daten.', 'r', ['chat']],
    ['NotebookLM', 'Arbeiten mit eigenen Quellen: Zusammenfassungen, Fragen, Audio-Überblicke.', 'r', ['recherche']],
    ['Perplexity', 'Websuche mit KI-Antwort und Quellenangaben – Quellen trotzdem öffnen.', 'r', ['recherche']],
    ['Elicit · Consensus', 'Literaturrecherche in wissenschaftlichen Artikeln.', 'r', ['recherche']],
    ['Bildgeneratoren (z. B. in Canva, Adobe Firefly)', 'Text → Bild für Illustrationen; Rechte und Darstellung von Personen prüfen.', 'r', ['medien']],
    ['Agenten-Werkzeuge (Claude Code, GitHub Copilot, Codex)', 'Liest und schreibt Dateien, startet Programme – mit Berechtigungen. Mehr in der Selbstlerneinheit.', 'r', ['agent']]
  ];
  const showTools = k => {
    $$('#toolTabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
    $('#toolGrid').innerHTML = tools.filter(t => k === 'alle' || t[3].includes(k)).map(([n, d, a]) => `<div class="card"><b><span class="amp ${a}"></span>${esc(n)}</b><br><span class="muted">${esc(d)}</span></div>`).join('');
  };
  $$('#toolTabs button').forEach(b => b.onclick = () => showTools(b.dataset.k)); showTools('alle');

  /* ---------- Tool-Check ---------- */
  function tc() {
    const n = $$('#tc input').filter(i => i.checked).length;
    $('#tcOut').textContent = `${n} / 6`;
    $('#tcText').innerHTML = n === 6 ? '✔ Gute Grundlage. Erproben, dokumentieren, mit Kolleg:innen teilen.' : n >= 4 ? '◐ Fast. Klären Sie die offenen Punkte, bevor Lernende das Werkzeug nutzen.' : '✘ Noch nicht einsetzen. Erst Zweck, Daten und Zugang klären – oder ein freigegebenes Werkzeug wählen.';
  }
  $$('#tc input').forEach(i => i.onchange = tc); tc();

  /* ---------- Readiness (UNESCO-Leitfaden, Anhang A) ---------- */
  const dims = ['Leitung, Governance und Ethik', 'Digitale Infrastruktur und Technik', 'Datenbereitschaft und -management', 'Personal und Schulkultur', 'Curriculum und Unterrichtspraxis', 'Partnerschaften (Betriebe, außerschulische Partner)', 'Finanzierung und Nachhaltigkeit'];
  const lv = ['noch nicht', 'beginnend', 'in Entwicklung', 'etabliert'];
  const rdv = JSON.parse(store.get('ref-readiness') || '[]');
  $('#rd').innerHTML = '<div></div>' + lv.map(l => `<div class="h">${l}</div>`).join('') + dims.map((d, i) => `<div>${d}</div>` + lv.map((_, j) => `<button data-i="${i}" data-j="${j}" aria-pressed="${rdv[i] === j}" aria-label="${d}: ${lv[j]}">${j + 1}</button>`).join('')).join('');
  function rdRender() {
    const set = rdv.filter(v => v !== undefined && v !== null);
    if (!set.length) { $('#rdOut').innerHTML = '<b>Klicken Sie pro Zeile eine Stufe an.</b><p class="small" style="margin:.4rem 0 0">1 noch nicht begonnen · 2 erste Ansätze · 3 Pläne und Strukturen in Arbeit · 4 systematisch und regelmäßig überprüft</p>'; return; }
    const avg = set.reduce((a, b) => a + b, 0) / set.length, weak = dims.filter((_, i) => rdv[i] === 0 || rdv[i] === 1);
    const phase = avg < 1 ? 1 : avg < 1.8 ? 2 : avg < 2.6 ? 3 : 4;
    const tip = { 1: 'Bestandsaufnahme vertiefen, Zuständigkeit klären, eine einfache KI-Regel beschließen.', 2: 'Ein risikoarmes Pilotprojekt mit hohem Nutzen starten, Erfahrungen dokumentieren.', 3: 'Pädagogische Integration vertiefen: Lernsituationen, Prüfungsformate, Fortbildung.', 4: 'Ökosystem ausbauen: Partnerschaften, Evaluation, Austausch mit anderen Schulen.' }[phase];
    $('#rdOut').innerHTML = `<div class="small">Grobe Einordnung (${set.length}/7 Dimensionen)</div><div class="licname">Phase ${phase}</div><p style="margin:.3rem 0">${tip}</p>` + (weak.length ? `<p class="small" style="margin:0"><b>Zuerst angehen:</b> ${weak.slice(0, 3).join(' · ')}</p>` : '');
  }
  $$('#rd button').forEach(b => b.onclick = () => {
    const i = +b.dataset.i, j = +b.dataset.j; rdv[i] = j; store.set('ref-readiness', JSON.stringify(rdv));
    $$(`#rd button[data-i="${i}"]`).forEach(x => x.setAttribute('aria-pressed', +x.dataset.j === j)); rdRender();
  });
  rdRender();

  Deck.start();
})();
