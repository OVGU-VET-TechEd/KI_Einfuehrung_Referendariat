/* Sitzung 1 – interaktive Elemente. Alles läuft lokal im Browser, es wird kein KI-Dienst aufgerufen. */
(() => {
  const { $, $$, esc, store } = Deck;

  /* ---------- UNESCO AI CFT: 5 Aspekte × 3 Stufen ---------- */
  const levels = ['Aneignen (Acquire)', 'Vertiefen (Deepen)', 'Gestalten (Create)'];
  const cft = [
    ['1 · Menschenzentrierte Haltung', [
      ['Menschliche Handlungsfähigkeit', 'KI ist von Menschen gemacht: Entscheidungen der Entwickler:innen wirken auf Autonomie und Rechte. Bei Auswahl und Nutzung von KI die eigene Handlungsfähigkeit bewahren.', 'K1, K6'],
      ['Menschliche Rechenschaft', 'Verantwortung für den KI-Einsatz übernehmen; Entscheidungen bleiben nachvollziehbar beim Menschen.', ''],
      ['Soziale Verantwortung', 'Sich an einer inklusiven, nachhaltigen Gestaltung von KI in Schule und Gesellschaft beteiligen.', '']]],
    ['2 · Ethik der KI', [
      ['Ethische Prinzipien', 'Kernprinzipien kennen und im eigenen Handeln anwenden: Schaden vermeiden, Verhältnismäßigkeit, Nichtdiskriminierung, Nachhaltigkeit, menschliche Entscheidung, Transparenz und Erklärbarkeit.', 'K1, K3, K7'],
      ['Sicherer, verantwortungsvoller Einsatz', 'Datenschutz, Urheberrecht und Sicherheit im Unterricht umsetzen; Risiken einzelner Werkzeuge einschätzen.', 'K7'],
      ['Ethische Regeln mitgestalten', 'Gemeinsam mit Kollegium und Lernenden Regeln für den KI-Einsatz entwickeln.', '']]],
    ['3 · KI-Grundlagen & Anwendungen', [
      ['Grundlegende KI-Techniken', 'Wissen, wie KI-Modelle trainiert werden, welche Rolle Daten und Algorithmen spielen; die Eignung konkreter Werkzeuge für Bildung prüfen.', 'K4, K5, K6'],
      ['Anwendungskompetenz', 'KI-Werkzeuge gezielt und kritisch für Lehr- und Arbeitsaufgaben einsetzen.', 'K5, K8'],
      ['Mit KI gestalten', 'Werkzeuge anpassen oder eigene Lösungen entwickeln, z. B. Assistenten oder Agenten.', '']]],
    ['4 · KI-Pädagogik', [
      ['KI-gestütztes Lehren', 'Pädagogischen Nutzen von KI für Planung, Unterricht und Bewertung erkennen und Risiken mindern.', 'K3, K7'],
      ['KI in die Pädagogik integrieren', 'KI in Lernarrangements einbinden, z. B. für Differenzierung und Feedback.', ''],
      ['Pädagogische Transformation', 'Lehr-Lern-Settings mit KI grundlegend neu denken.', '']]],
    ['5 · KI für die berufliche Entwicklung', [
      ['Lebenslanges berufliches Lernen', 'KI nutzen, um den eigenen Lernbedarf zu erkennen und die eigene Weiterbildung zu gestalten.', 'K2, K8'],
      ['Organisationales Lernen', 'Mit KI das Lernen im Kollegium und in der Schule stärken.', ''],
      ['Berufliche Transformation', 'Die eigene Profession mit KI weiterentwickeln und andere dabei unterstützen.', '']]]
  ];
  const mine = new Set(JSON.parse(store.get('ref-cft') || '[]'));
  const grid = $('#cftGrid');
  grid.innerHTML = '<div></div>' + levels.map(l => `<div class="h">${l}</div>`).join('') + cft.map(([asp, cells], a) =>
    `<div class="asp">${asp}</div>` + cells.map(([name, , cov], l) => {
      const k = `${a}-${l}`;
      return `<button data-k="${k}" class="${l === 0 ? 'acq' : ''}${cov ? ' cov' : ''}${mine.has(k) ? ' me' : ''}">${name}</button>`;
    }).join('')).join('');
  const info = k => {
    const [a, l] = k.split('-').map(Number), [name, desc, cov] = cft[a][1][l];
    $('#cftInfo').innerHTML = `<div class="small">${esc(cft[a][0])} · ${levels[l]}</div><h3 style="margin:.2rem 0 .4rem">${esc(name)}</h3><p style="margin:0">${esc(desc)}</p>` +
      (cov ? `<p class="small" style="margin:.5rem 0 0">In diesen Sitzungen: <b>${cov}</b></p>` : `<p class="small" style="margin:.5rem 0 0">Spätere Stufe – nicht Ziel dieser Einführung.</p>`);
  };
  $$('#cftGrid button').forEach(b => {
    b.onclick = () => info(b.dataset.k);
    b.ondblclick = () => { b.classList.toggle('me'); b.classList.contains('me') ? mine.add(b.dataset.k) : mine.delete(b.dataset.k); store.set('ref-cft', JSON.stringify([...mine])); };
  });
  $('#cftInfo').innerHTML = '<h3>Wählen Sie ein Feld</h3><p style="margin:0">Die linke Spalte (Aneignen) ist das Ziel dieser Einführung – für alle fünf Aspekte. Die Stufen bauen aufeinander auf; Lehrkräfte müssen nicht überall „Gestalten“ erreichen.</p><p class="small" style="margin:.5rem 0 0">Quelle: UNESCO (2024), Miao & Cukurova, CC BY-SA 3.0 IGO; deutsche Kurzfassung OVGU.</p>';

  /* ---------- Wer regelt was? ---------- */
  const layers = {
    eu: '<b>KI-Verordnung (EU) 2024/1689</b>: <b>Art. 4</b> verlangt seit 02.02.2025 ausreichende KI-Kompetenz beim Personal von Einrichtungen, die KI einsetzen. <b>Art. 5</b> verbietet u. a. Emotionserkennung in Bildungseinrichtungen. KI-Systeme für Zulassung, Bewertung von Lernergebnissen oder Prüfungsüberwachung gelten als <b>Hochrisiko</b> (Anhang III). <b>DSGVO</b>: Personenbezogene Daten von Lernenden nur mit Rechtsgrundlage in freigegebene Systeme; Gesundheitsdaten sind besonders geschützt (Art. 9). <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj" target="_blank" rel="noopener">Verordnungstext ↗</a>',
    kmk: '<b>KMK-Handlungsempfehlung (10.10.2024)</b> für die Bildungsverwaltung: kritisch-konstruktiver Umgang statt Verbot; Auswirkungen auf Lernen und Didaktik, gleicher Zugang, Prüfungsformate, Fortbildung. <b>SWK-Impulspapier (Jan. 2024)</b> zu Large Language Models: Potenziale und Risiken, Übergangsphase mit offener Fehlerkultur. <a href="https://www.kmk.org/fileadmin/veroeffentlichungen_beschluesse/2024/2024_10_10-Handlungsempfehlung-KI.pdf" target="_blank" rel="noopener">KMK-PDF ↗</a>',
    land: '<b>Sachsen-Anhalt</b> stellt Schulen den Landesdienst <b>emuKI</b> und den länderübergreifenden Chatbot <b>AIS.chat</b> (bis 2026 „telli“, betreut über das FWU) über den Bildungsserver bereit. Welche Modelle freigeschaltet sind und welche Daten erlaubt sind, regeln die Hinweise des Landes – <b>bitte jeweils aktuell prüfen</b>.',
    schule: '<b>Schule</b>: Schulordnung und Regeln zur Leistungsbewertung (Täuschung, Kennzeichnungspflicht), Medienbildungskonzept, Absprachen in Bildungsgängen und Fachgruppen, Datenschutzbeauftragte:r. Laut UNESCO-Leitfaden braucht es vor einer tieferen Integration eine einfache <b>KI-Nutzungsregel</b> und eine verantwortliche Person für Datengovernance.',
    ich: '<b>Ich als Lehrkraft</b>: Professionelles Urteil im Rahmen der Regeln – Zweck klären, Werkzeug wählen, Ergebnisse fachlich prüfen, Nutzung offenlegen, mit Lernenden besprechen. Das UNESCO-Rahmenwerk beschreibt die Kompetenzen dafür; die KI-Verordnung macht KI-Kompetenz zur Pflicht der Einrichtung.'
  };
  const showLayer = k => { $$('#layers button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); $('#layerInfo').innerHTML = layers[k]; };
  $$('#layers button').forEach(b => b.onclick = () => showLayer(b.dataset.k)); showLayer('eu');

  /* ---------- Literatur ---------- */
  const L = [
    ['UNESCO (2024): AI competency framework for teachers', 'Miao & Cukurova. 15 Kompetenzen, 5 Aspekte, 3 Stufen. Der Kompass für Lernprioritäten.', 'https://unesdoc.unesco.org/ark:/48223/pf0000391104', ['start', 'rahmen']],
    ['Yang, Wu & Tegelbeckers (2026): Integrating AI in TVET – A practical guide for institutions', 'UNESCO-UNEVOC, CC BY-SA. Prinzipien, vier Phasen, Readiness-Werkzeug (Anhang A), Empfehlungen für Lehrkräfte (6.3).', 'https://connect.unevoc.unesco.org/home/UNESCO+Publications/lang=en/akt=detail/qs=6849', ['start', 'rahmen']],
    ['UNESCO (2023): Guidance for generative AI in education and research', 'Miao & Holmes. Erste globale Orientierung zu generativer KI in Bildung.', 'https://unesdoc.unesco.org/ark:/48223/pf0000386693', ['rahmen']],
    ['Europäische Kommission (2022): Ethische Leitlinien für Lehrkräfte über die Nutzung von KI und Daten', 'Leitfragen und Beispiele für den Schulalltag (2026 aktualisiert).', 'https://op.europa.eu/de/publication-detail/-/publication/d81a0d54-5348-11ed-92ed-01aa75ed71a1', ['rahmen']],
    ['KMK (2024): Handlungsempfehlung zum Umgang mit KI in schulischen Bildungsprozessen', 'Kritisch-konstruktiv: Lernen, Zugang, Prüfungen, Fortbildung.', 'https://www.kmk.org/fileadmin/veroeffentlichungen_beschluesse/2024/2024_10_10-Handlungsempfehlung-KI.pdf', ['de']],
    ['SWK (2024): Large Language Models und ihre Potenziale und Risiken für Lehren und Lernen in der Schule', 'Impulspapier der Ständigen Wissenschaftlichen Kommission. Zitierfähig für Ausarbeitungen.', 'https://www.kmk.org/fileadmin/Dateien/pdf/KMK/SWK/2024/SWK-2024-Impulspapier_LargeLanguageModels.pdf', ['start', 'de']],
    ['Tegelbeckers, Dietrich, Bünning & Zug (2025): European Insights – AI Integration in TVET', 'UNESCO-UNEVOC Research Brief: Politik und Praxis in Europa, Lücke bei der Lehrkräftebildung.', 'https://atlas.unevoc.unesco.org/research-briefs/european-insights-ai-integration-in-tvet-policies-practices-and-pathways-for-inclusive-innovation', ['de', 'rahmen']],
    ['Wolfram (2023): What Is ChatGPT Doing … and Why Does It Work?', 'Ausführlicher, gut lesbarer Erklärtext zur Funktionsweise.', 'https://writings.stephenwolfram.com/2023/02/what-is-chatgpt-doing-and-why-does-it-work/', ['start', 'technik']],
    ['3Blue1Brown (2024): Large Language Models explained briefly', '8-Minuten-Video, sehr anschaulich (englisch, Untertitel).', 'https://www.youtube.com/watch?v=LPZh9BOjkQs', ['start', 'technik']],
    ['Alammar: The Illustrated Transformer', 'Bildreiche Erklärung von Embeddings und Attention.', 'https://jalammar.github.io/illustrated-transformer/', ['technik']],
    ['Vaswani et al. (2017): Attention Is All You Need', 'Der Originalartikel zur Transformer-Architektur.', 'https://arxiv.org/abs/1706.03762', ['technik']],
    ['Bender, Gebru et al. (2021): On the Dangers of Stochastic Parrots', 'Kritische Perspektive: Daten, Verzerrung, Umweltkosten.', 'https://doi.org/10.1145/3442188.3445922', ['technik']],
    ['Kasneci et al. (2023): ChatGPT for good?', 'Learning and Individual Differences 103. Chancen und Herausforderungen für Bildung.', 'https://doi.org/10.1016/j.lindif.2023.102274', ['start', 'didaktik']],
    ['Mollick & Mollick (2023): Assigning AI – Seven Approaches for Students, with Prompts', 'KI als Tutor, Coach, Teammitglied … mit Beispielprompts.', 'https://doi.org/10.2139/ssrn.4475995', ['didaktik']],
    ['Long & Magerko (2020): What is AI Literacy?', 'CHI 2020. Kompetenzen und Gestaltungsprinzipien für KI-Bildung.', 'https://doi.org/10.1145/3313831.3376727', ['didaktik']],
    ['Schmohl, Watanabe & Schelling (Hrsg.) (2023): Künstliche Intelligenz in der Hochschulbildung', 'transcript, Open Access. Deutschsprachiger Sammelband.', 'https://doi.org/10.14361/9783839457696', ['didaktik']],
    ['UNESCO (2019): Recommendation on Open Educational Resources', 'Die maßgebliche OER-Definition.', 'https://www.unesco.org/en/legal-affairs/recommendation-open-educational-resources-oer', ['oer']],
    ['OERinfo – Informationsstelle OER', 'Hintergrund, Recht, TULLU-Regel.', 'https://open-educational-resources.de', ['oer']],
    ['Wiley: Defining the “Open” in Open Content (5R)', 'Behalten, nutzen, bearbeiten, neu mischen, weitergeben.', 'https://opencontent.org/definition/', ['oer']],
    ['KI-Campus', 'Kostenlose Online-Kurse zu KI, auch für Lehrkräfte.', 'https://ki-campus.org', ['kurs']],
    ['Elements of AI', 'Einführungskurs ohne Vorkenntnisse, deutsch.', 'https://www.elementsofai.de', ['kurs']],
    ['Prompt-Arten verstehen (OVGU)', 'Lerneinheit zu Interaktions-, System-, Skill-, Harness-, Loop- und Wiki-Prompts.', 'https://ovgu-vet-teched.github.io/KI_Promptarten/', ['kurs']]
  ];
  const tagName = { start: '⭐ Start', rahmen: 'Rahmen', de: 'Deutschland', technik: 'Technik', didaktik: 'Didaktik', oer: 'OER', kurs: 'Kurs' };
  const showLit = k => {
    $$('#litTabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
    $('#litList').innerHTML = L.filter(x => x[3].includes(k)).map(([t, d, u, tags]) =>
      `<div class="card"><a href="${u}" target="_blank" rel="noopener"><b>${esc(t)}</b> ↗</a><br><span>${esc(d)}</span><br>${tags.map(g => `<span class="pill">${tagName[g]}</span>`).join('')}</div>`).join('');
  };
  $$('#litTabs button').forEach(b => b.onclick = () => showLit(b.dataset.k)); showLit('start');

  /* ---------- Lizenz-Baukasten ---------- */
  const lic = new Set();
  function renderLic() {
    $$('#licBtns button').forEach(b => b.setAttribute('aria-pressed', lic.has(b.dataset.l)));
    if (lic.has('cc0')) { $('#licName').textContent = 'CC0 1.0'; $('#licOut').innerHTML = 'Gemeinfrei: alles erlaubt, auch ohne Namensnennung. <span class="good">✔ OER</span>'; return; }
    if (lic.has('sa') && lic.has('nd')) { $('#licName').textContent = 'gibt es nicht'; $('#licOut').innerHTML = 'SA (gleiche Bedingungen für Bearbeitungen) und ND (keine Bearbeitung) schließen sich aus.'; return; }
    const parts = ['BY', lic.has('nc') && 'NC', lic.has('sa') && 'SA', lic.has('nd') && 'ND'].filter(Boolean);
    $('#licName').textContent = 'CC ' + parts.join('-') + ' 4.0';
    const can = ['nutzen und weitergeben (mit Namensnennung)'];
    if (!lic.has('nd')) can.push('bearbeiten, übersetzen, mit KI anpassen');
    if (!lic.has('nc')) can.push('auch kommerziell nutzen');
    const must = ['Urheber:in, Titel, Lizenz nennen (TULLU)'];
    if (lic.has('sa')) must.push('Bearbeitungen wieder unter CC BY-SA');
    const oer = lic.has('nd') ? '<span class="bad">✘ im Sinne der 5R nicht offen (keine Bearbeitung)</span>' : lic.has('nc') ? '<span class="muted">◐ OER mit Einschränkung (nicht kommerziell)</span>' : '<span class="good">✔ OER-Standardlizenz</span>';
    $('#licOut').innerHTML = `<b>Erlaubt:</b> ${can.join(' · ')}<br><b>Pflicht:</b> ${must.join(' · ')}<br>${oer}`;
  }
  $$('#licBtns button').forEach(b => b.onclick = () => {
    const l = b.dataset.l;
    if (l === 'cc0') { const on = !lic.has('cc0'); lic.clear(); if (on) lic.add('cc0'); }
    else { lic.delete('cc0'); lic.has(l) ? lic.delete(l) : lic.add(l); }
    renderLic();
  });
  renderLic();

  /* ---------- Nächstes Token ---------- */
  const cand = [['30 mA', 3.2, true], ['300 mA', 1.9, false], ['10 mA', 1.1, true], ['0,03 A', 0.8, true], ['500 mA', 0.3, false]];
  let draws = [];
  const probs = T => { const e = cand.map(c => Math.exp(c[1] / T)), s = e.reduce((a, b) => a + b, 0); return e.map(x => x / s); };
  function renderNtk() {
    const T = +$('#ntkT').value; $('#ntkTv').textContent = T.toFixed(1);
    const p = probs(T);
    $('#ntkBars').innerHTML = cand.map((c, i) => `<div class="ntk-row${c[2] ? '' : ' bad'}"><span>${c[0]}${c[2] ? '' : ' ⚠️'}</span><div class="ntk-track"><div class="ntk-fill" style="width:${(p[i] * 100).toFixed(1)}%"></div></div><span class="p">${(p[i] * 100).toFixed(1)} %</span></div>`).join('');
  }
  function draw(n) {
    const p = probs(+$('#ntkT').value); let last;
    for (let k = 0; k < n; k++) { let r = Math.random(), i = 0; while (i < p.length - 1 && (r -= p[i]) > 0) i++; draws.push(i); last = i; }
    $('#ntkGen').textContent = cand[last][0] + ' …';
    const wrong = draws.filter(i => !cand[i][2]).length;
    $('#ntkStats').innerHTML = `<b>${draws.length} gezogen</b> · davon <b class="${wrong ? 'bad' : 'good'}">${wrong} falsch</b> (300 oder 500 mA)<br><small>Letzte Ziehungen: ${draws.slice(-20).map(i => cand[i][0]).join(' · ')}</small><br><button id="ntkReset" style="margin-top:.4rem">Zurücksetzen</button>`;
    $('#ntkReset').onclick = () => { draws = []; $('#ntkGen').textContent = '…'; $('#ntkStats').innerHTML = '<b>Zurückgesetzt.</b>'; };
  }
  $('#ntkT').oninput = renderNtk; $('#ntkDraw').onclick = () => draw(1); $('#ntkDraw20').onclick = () => draw(20);
  renderNtk();

  /* ---------- Token-Schätzung ---------- */
  function tok() {
    const t = $('#tokIn').value, parts = t.match(/[A-Za-zÄÖÜäöüß]+|[0-9]+|[^\sA-Za-zÄÖÜäöüß0-9]/g) || [], st = [];
    parts.forEach(p => { if (/^[0-9]+$/.test(p)) { for (let i = 0; i < p.length; i += 3) st.push(p.slice(i, i + 3)); } else for (let i = 0; i < p.length; i += 6) st.push(p.slice(i, i + 6)); });
    const words = (t.match(/[A-Za-zÄÖÜäöüß0-9]+/g) || []).length;
    $('#tokOut').innerHTML = st.map(s => `<span>${esc(s)}</span>`).join('');
    $('#tokN').textContent = st.length; $('#tokW').textContent = words; $('#tokR').textContent = words ? (st.length / words).toFixed(1).replace('.', ',') : '0';
  }
  $('#tokIn').oninput = tok; tok();

  /* ---------- Gewichte ---------- */
  function weights() {
    const P = +$('#wP').value, B = +$('#wB').value, gb = P * B / 8 * 1.2;
    $('#wPv').textContent = P; $('#wBv').textContent = B; $('#wGB').textContent = gb < 10 ? gb.toFixed(1).replace('.', ',') : Math.round(gb);
    $('#wWhere').innerHTML = gb <= 6 ? '💻 läuft auf einem normalen <b>Laptop</b> (8–16 GB)' : gb <= 24 ? '🖥️ braucht einen <b>starken Rechner</b> mit viel Grafikspeicher' : gb <= 128 ? '🏫 passt auf einen <b>KI-Server</b> der Schule oder Uni (z. B. GX10 mit 128 GB)' : '🏭 nur im <b>Rechenzentrum</b> – Größenordnung der großen Cloud-Modelle';
  }
  $('#wP').oninput = weights; $('#wB').oninput = weights; weights();

  /* ---------- Kontextfenster ---------- */
  const CAP = 14;
  function ctx() {
    const n = +$('#cxN').value; $('#cxNv').textContent = n;
    const msgs = Array.from({ length: n }, (_, i) => i % 2 ? `KI ${Math.ceil(i / 2)}` : `Ich ${i / 2 + 1}`);
    const out = Math.max(0, n - (CAP - 1));
    $('#cxWin').innerHTML = '<span class="m sys">📋 System</span>' + msgs.map((m, i) => `<span class="m ${m.startsWith('Ich') ? 'u' : ''}${i < out ? ' out' : ''}">${m}</span>`).join('');
    $('#cxCap').textContent = out ? `Fenster voll: ${out} frühe Nachricht(en) fallen heraus oder werden zusammengefasst. Der Systemprompt bleibt.` : `Noch Platz: ${CAP - 1 - n} von ${CAP - 1} Plätzen frei (vereinfachtes Fenster).`;
  }
  $('#cxN').oninput = ctx; ctx();

  Deck.start();
})();
