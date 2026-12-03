/* Didaktik-Check im Browser: Nachbau von materialien/werkstatt/tools/didaktik_check.py mit denselben Regeln.
   Läuft vollständig lokal; es wird nichts gesendet. MIT-Lizenz.
   Einzige Abweichung: Im Browser gibt es keine Nachbardateien, eine Lösung zählt nur als Abschnitt im Text
   (oder über opts.loesungDatei = true). */
(function (root) {
  const OPERATOREN = {
    1: 'nennen nenne nenn angeben gib geben aufzählen zähle zählen benennen benenne beschreiben beschreibe ' +
       'wiedergeben skizzieren skizziere zeichnen zeichne kennzeichnen kennzeichne beschriften beschrifte ' +
       'markieren markiere notieren notiere zusammenfassen fasse fassen',
    2: 'erklären erkläre erläutern erläutere berechnen berechne bestimmen bestimme ermitteln ermittle ' +
       'vergleichen vergleiche zuordnen ordne ordnen messen miss prüfen prüfe untersuchen untersuche ' +
       'auswerten werte werten anwenden wende wenden darstellen stelle stellen analysieren analysiere ' +
       'unterscheiden unterscheide einschätzen schätze schätzen',
    3: 'beurteilen beurteile bewerten bewerte begründen begründe entscheiden entscheide entwickeln entwickle ' +
       'entwerfen entwirf planen plane gestalten gestalte diskutieren diskutiere erörtern erörtere ' +
       'optimieren optimiere'
  };
  const OP = {};
  for (const afb of [1, 2, 3]) for (const w of OPERATOREN[afb].split(' ')) OP[w] = afb;

  const SICHERHEIT = /spannung|strom|säure|saeure|elektrolyt|batterie|akku|löt|loet|hochvolt|knallgas|kurzschluss|chemikali|gefahrstoff|laser|maschine|(?<!\p{L})heiß(?:e|er|es)?(?!\p{L})|\bbrand\b|brandgefahr/iu;
  const NORM = /\b(?:DIN(?:\s+(?:EN|VDE|ISO|IEC))*|VDE|EN|ISO|IEC|DGUV(?:\s+(?:Vorschrift|Regel|Information))?|ASR|TRGS|TRBS)\s+[A-Z]?\s?\d[\p{L}\p{N}_\-–./:]*/gu;
  const EMAIL = /[\w.+-]+@[\w-]+\.[\w.]+/;
  const TELEFON = /\b(?:tel\.?|telefon|handy|mobil)\s*[:.]?\s*[+\d]/i;
  const PERSONENBEZUG = /klassenliste|notenliste|fehlzeiten|förderplan|foerderplan/i;
  const PLATZHALTER = /\bTODO\b|\bXXX\b|lorem ipsum|\[\.\.\.\]|\[…\]|«[^»\n]{0,40}»/i;
  const WORT = /[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*/g;
  const ZEIT = /\((?:ca\.\s*)?(\d{1,3})\s*Min/i;
  const ZEIT_G = /\((?:ca\.\s*)?(\d{1,3})\s*Min/gi;
  const ABK = ['z. B.', 'z.B.', 'd. h.', 'd.h.', 'u. a.', 'u.a.', 'ca.', 'bzw.', 'Min.', 'Nr.', 'usw.',
    'evtl.', 'ggf.', 'inkl.', 'vgl.', 'max.', 'mind.', 'Abb.', 'Tab.', 'bzgl.', 'u. U.', 'o. Ä.'];
  const NIEDRIG = new Set(['A1', 'A2', 'B1']);
  const STUFEN = ['muss', 'soll', 'hinweis', 'ok'];
  const worte = s => s.match(WORT) || [];

  function liesKopf(text) {
    const kopf = {};
    if (text.startsWith('---')) {
      const z = text.split('\n');
      for (let i = 1; i < z.length; i++) {
        if (z[i].trim() === '---') {
          for (const l of z.slice(1, i)) {
            if (l.includes(':') && !l.trimStart().startsWith('#')) {
              const k = l.slice(0, l.indexOf(':')), v = l.slice(l.indexOf(':') + 1);
              kopf[k.trim().toLowerCase()] = v.replace(/\s+#.*$/, '').trim().replace(/^["']+|["']+$/g, '');
            }
          }
          return [kopf, z.slice(i + 1).join('\n')];
        }
      }
    }
    return [kopf, text];
  }

  function zeilen(inhalt) {
    const out = []; let h = '', code = false;
    for (const z of inhalt.split('\n')) {
      if (z.trim().startsWith('```')) { code = !code; continue; }
      if (code) continue;
      const m = z.match(/^#{1,6}\s+(.*)/);
      if (m) { h = m[1].trim(); out.push([h, z, true]); } else out.push([h, z, false]);
    }
    return out;
  }

  function findeAufgaben(inhalt) {
    const zs = zeilen(inhalt);
    const nicht = /sicherheit|lösung|loesung|quelle|lizenz|material|info|wortliste|glossar|hinweis|verlauf/i;
    const sammeln = passt => {
      const liste = []; let aktuell = null, vorherLeer = true, kopfAufgabe = false;
      for (const [h, z, istH] of zs) {
        if (istH) {
          const m = h.match(/^aufgabe\s*(\d+)\s*[:.)]?\s*(.*)/i);
          kopfAufgabe = !!m && passt(h);
          aktuell = kopfAufgabe ? { nr: +m[1], text: m[2] } : null;
          if (aktuell) liste.push(aktuell);
          vorherLeer = true; continue;
        }
        if (!z.trim()) { vorherLeer = true; continue; }
        const m = z.match(/^\s{0,3}(\d{1,2})[.)]\s+(.*)/);
        if (m && passt(h) && !kopfAufgabe) { aktuell = { nr: +m[1], text: m[2].trim() }; liste.push(aktuell); }
        else if (aktuell && (kopfAufgabe || z.startsWith('  ') || z.startsWith('\t') ||
                 (!vorherLeer && !/^\s*([-*+|>]|\d+[.)])/.test(z)))) aktuell.text += ' ' + z.trim();
        else aktuell = null;
        vorherLeer = false;
      }
      return liste;
    };
    const l = sammeln(h => /aufgabe/i.test(h));
    return l.length ? l : sammeln(h => !nicht.test(h));
  }

  function operator(text) {
    for (const w of worte(text.toLowerCase())) if (OP[w]) return OP[w];
    return null;
  }

  function bloecke(inhalt) {
    const out = []; let absatz = [];
    for (const [h, z, istH] of zeilen(inhalt)) {
      const s = z.trim(), lp = z.match(/^\s*(\d+[.)]|[-*+])\s+/), loes = /lösung|loesung/i.test(h);
      if (istH || !s || s.startsWith('|') || s.startsWith('>') || loes || lp) {
        if (absatz.length) { out.push(absatz.join(' ')); absatz = []; }
        if (lp && !loes) absatz = [z.slice(lp[0].length).trim()];
        continue;
      }
      absatz.push(s);
    }
    if (absatz.length) out.push(absatz.join(' '));
    return out;
  }

  function saetze(bl) {
    const out = [];
    for (let b of bl) {
      b = b.replace(ZEIT_G, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').split('**').join('').split('`').join('');
      for (const a of ABK) b = b.split(a).join(a.split('.').join(''));
      for (const s of b.split(/(?<=[.!?])\s+/)) { const w = worte(s); if (w.length) out.push(w); }
    }
    return out;
  }

  function check(text, opts = {}) {
    const [kopf, inhalt] = liesKopf(text.replace(/\r\n/g, '\n'));
    const typ = (kopf.typ || opts.typ || 'arbeitsblatt').toLowerCase();
    const voll = typ === 'arbeitsblatt', unterricht = voll || typ === 'stundenverlauf';
    const niveau = (opts.niveau || kopf.sprachniveau || '').toUpperCase().slice(0, 2);
    const b = [], befund = (id, stufe, t) => b.push({ id, stufe, text: t });

    const erste = inhalt.split('\n').find(z => z.trim()) || '';
    befund('titel', erste.startsWith('# ') ? 'ok' : 'muss', erste.startsWith('# ') ? 'Titel vorhanden.' : 'Kein Titel: Die erste Zeile sollte „# Titel“ sein.');

    if (unterricht) {
      const lz = kopf.lernziel || '';
      if (!lz) befund('kopf-lernziel', 'muss', 'Kein Lernziel im Kopf (lernziel: Die Lernenden können …).');
      else if (operator(lz) === null) befund('lernziel-operator', 'soll', `Lernziel ohne erkennbaren Operator: „${lz.slice(0, 70)}“ – beobachtbar formulieren (nennen, erklären, beurteilen …).`);
      else befund('kopf-lernziel', 'ok', 'Lernziel mit Operator.');
      for (const [k, n] of [['zielgruppe', 'Zielgruppe'], ['dauer', 'Dauer']]) if (!kopf[k]) befund('kopf-' + k, 'soll', `${n} fehlt im Kopf (${k}: …).`);
    }
    let dauer = null;
    if (kopf.dauer) { const m = kopf.dauer.match(/\d+/); dauer = m ? +m[0] : null; }

    const aufgaben = findeAufgaben(inhalt), afb = { 1: 0, 2: 0, 3: 0 }, ohneOp = [], zeiten = [];
    for (const a of aufgaben) {
      const o = operator(a.text); if (o) afb[o]++; else ohneOp.push(String(a.nr));
      const m = a.text.match(ZEIT); if (m) zeiten.push(+m[1]);
    }
    const summe = zeiten.reduce((x, y) => x + y, 0);
    if (voll) {
      if (!aufgaben.length) befund('aufgaben', 'muss', 'Keine nummerierten Aufgaben gefunden.');
      else {
        befund('aufgaben', 'ok', `${aufgaben.length} Aufgaben · AFB I: ${afb[1]}, II: ${afb[2]}, III: ${afb[3]}.`);
        if (ohneOp.length) befund('operatoren', 'soll', `Aufgabe ${ohneOp.join(', ')}: kein Operator erkennbar (z. B. nennen, erklären, beurteilen).`);
        if (aufgaben.length >= 3 && afb[2] + afb[3] === 0) befund('afb', 'soll', 'Nur Aufgaben im AFB I (Wiedergeben): mindestens eine Aufgabe zum Anwenden oder Beurteilen ergänzen.');
        else if (aufgaben.length >= 3 && afb[3] === 0) befund('afb', 'hinweis', 'Keine Aufgabe im AFB III (beurteilen, begründen, entwickeln).');
      }
      if (aufgaben.length && !zeiten.length) befund('zeit', 'hinweis', 'Keine Zeitangaben bei den Aufgaben, z. B. „(10 Min.)“.');
      else if (zeiten.length && dauer && summe > dauer) befund('zeit', 'muss', `Zeitbudget überschritten: Aufgaben ${summe} Min., Dauer ${dauer} Min.`);
      else if (zeiten.length && dauer) befund('zeit', 'ok', `Zeit: ${summe} von ${dauer} Min. verplant.`);
      else if (zeiten.length) befund('zeit', 'hinweis', `Aufgaben zusammen ${summe} Min., aber keine Dauer im Kopf.`);
    }

    const s = saetze(bloecke(inhalt)), n = s.reduce((x, y) => x + y.length, 0);
    const lang15 = s.filter(x => x.length > 15), lang20 = s.filter(x => x.length > 20);
    let lix = null;
    if (n >= 30) {
      const lange = s.reduce((x, y) => x + y.filter(w => w.replace(/-/g, '').length > 6).length, 0);
      lix = Math.round((n / s.length + 100 * lange / n) * 10) / 10;
      const einfach = NIEDRIG.has(niveau), [gLix, gSatz] = einfach ? [50, 20] : [60, 25];
      const zuLang = s.filter(x => x.length > gSatz);
      if (zuLang.length) befund('sprache-saetze', einfach ? 'soll' : 'hinweis',
        `${zuLang.length} Satz/Sätze mit mehr als ${gSatz} Wörtern${einfach ? ' (Sprachniveau ' + niveau + ')' : ''}. Beispiel: „${zuLang[0].slice(0, 9).join(' ')} …“`);
      else if (einfach && lang15.length) befund('sprache-saetze', 'hinweis', `${lang15.length} Satz/Sätze mit 16–20 Wörtern: für ${niveau} eher kürzen.`);
      if (lix > gLix) befund('sprache-lix', einfach ? 'soll' : 'hinweis', `Lesbarkeitsindex LIX ${lix.toFixed(1)} (Richtwert für ${einfach ? 'B1' : 'Fachtexte'}: höchstens ${gLix}). Kürzere Sätze, Fachbegriffe erklären.`);
      else befund('sprache-lix', 'ok', `Lesbarkeitsindex LIX ${lix.toFixed(1)} (Richtwert höchstens ${gLix}).`);
    }

    if (unterricht) {
      const treffer = [];
      for (const w of worte(inhalt)) if (SICHERHEIT.test(w) && !treffer.some(t => t.toLowerCase() === w.toLowerCase())) treffer.push(w);
      const abschnitt = zeilen(inhalt).some(([h, , istH]) => istH && /sicherheit/i.test(h));
      if (treffer.length && !abschnitt) befund('sicherheit', 'muss', `Abschnitt „## Sicherheit“ fehlt – der Text behandelt ${treffer.slice(0, 3).join(', ')}.`);
      else if (treffer.length) befund('sicherheit', 'ok', 'Abschnitt Sicherheit vorhanden.');
    }

    const normen = [];
    for (const z of inhalt.split('\n')) {
      if (z.toLowerCase().includes('geprüft')) continue;
      for (const m of z.matchAll(NORM)) { const x = m[0].replace(/[.,;:–-]+$/, ''); if (!normen.includes(x)) normen.push(x); }
    }
    for (const x of normen.slice(0, 5)) befund('norm', 'hinweis', `Norm/Vorschrift prüfen: „${x}“ – gibt es sie, ist der Ausgabestand aktuell? Danach „(geprüft)“ dahinterschreiben.`);
    if (normen.length > 5) befund('norm', 'hinweis', `… und ${normen.length - 5} weitere Normen/Vorschriften prüfen.`);

    if (voll) {
      const hat = zeilen(inhalt).some(([h, , istH]) => istH && /lösung|loesung/i.test(h));
      if (hat || opts.loesungDatei) befund('loesung', 'ok', 'Lösung vorhanden.');
      else befund('loesung', 'soll', 'Keine Lösung gefunden (Abschnitt „## Lösung“ oder Datei …-loesung.md).');
    }
    if (kopf.lizenz || /Lizenz:|\bCC[ -]?(BY|0)\b|gemeinfrei/.test(inhalt)) befund('lizenz', 'ok', 'Lizenzangabe vorhanden.');
    else befund('lizenz', unterricht ? 'soll' : 'hinweis', 'Keine Lizenzangabe (lizenz: …), z. B. CC BY 4.0.');
    if (kopf.ki || /KI-Entwurf|mit KI|KI-gestützt|KI-generiert|ohne KI/i.test(inhalt)) befund('ki', 'ok', 'KI-Anteil gekennzeichnet.');
    else befund('ki', unterricht ? 'muss' : 'soll', 'KI-Anteil nicht gekennzeichnet (ki: KI-Entwurf, fachlich geprüft … oder ki: ohne KI).');

    if (EMAIL.test(text) || TELEFON.test(text)) befund('datenschutz', 'muss', 'E-Mail-Adresse oder Telefonnummer gefunden: keine personenbezogenen Daten in Material.');
    if (PERSONENBEZUG.test(text)) befund('datenschutz', 'hinweis', 'Begriff deutet auf personenbezogene Daten hin (Klassenliste, Fehlzeiten …): prüfen.');
    const ph = inhalt.match(PLATZHALTER);
    if (ph) befund('platzhalter', 'muss', `Platzhalter gefunden („${ph[0]}“): Material ist noch nicht fertig.`);

    b.sort((x, y) => STUFEN.indexOf(x.stufe) - STUFEN.indexOf(y.stufe));
    const zahl = st => b.filter(x => x.stufe === st).length;
    return {
      typ, kopf, befunde: b,
      kennzahlen: { aufgaben: aufgaben.length, afb, zeit_summe: summe, dauer, saetze: s.length, worte: n, lix, saetze_ueber_20: lang20.length, sprachniveau: niveau || null },
      muss: zahl('muss'), soll: zahl('soll'), hinweis: zahl('hinweis')
    };
  }

  const api = { check };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DidaktikCheck = api;
})(typeof window !== 'undefined' ? window : globalThis);
