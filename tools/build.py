#!/usr/bin/env python3
"""Build all LiaScript documents, their HTML copy and the SCORM package.

    python3 tools/build.py            # LiaScript .md only (fast, no network)
    python3 tools/build.py --all      # + HTML copy (html/) + SCORM 1.2 (scorm/), needs Node.js / npx

Steps
1. liascript/content/*.content.txt  --assemble.py-->  liascript/*.md   (render-tested slide templates)
2. The templates carry fixed English labels ("Predict:", "Model answer" ...). They are replaced by German ones.
3. --all: LiaScript Exporter `web` once (shared runtime, ~28 MB) + one entry page per document in html/.
4. --all: SCORM 1.2 of the self-learning module (Moodle preset: embedded Markdown), manifest IDs sanitised.
"""
import glob, os, re, shutil, subprocess, sys, tempfile, zipfile, xml.dom.minidom

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TPL = os.path.join(ROOT, "tools", "liascript-templates")
LIA = os.path.join(ROOT, "liascript")
EXPORTER = "@liascript/exporter@3.6.4--2.6.2"
DOCS = {  # md name: (entry page in html/, title, SCORM?)
    "S1_Aufgaben": ("s1-aufgaben.html", "KI verstehen – Aufgaben zu Sitzung 1", False),
    "S2_Aufgaben": ("s2-aufgaben.html", "KI anwenden – Aufgaben zu Sitzung 2", False),
    "Selbstlernmodul": ("selbstlernmodul.html", "KI verstehen und anwenden – Selbstlernmodul", True),
}

LABELS = [  # (pattern, replacement) – exact strings first, regexes after
    ("**Try it:** Click ▶ below the code. You can edit the code and run it again.", "**Ausprobieren:** Klicken Sie auf ▶ unter dem Code. Sie können den Code ändern und erneut ausführen."),
    ("**Try it:** Click ▶ below the code.", "**Ausprobieren:** Klicken Sie auf ▶ unter dem Code."),
    ("**Try it:** Move the sliders.", "**Ausprobieren:** Bewegen Sie die Regler."),
    ("**Today you will:**", "**Heute werden Sie:**"),
    ("**Tick:** What can you do now?", "**Abhaken:** Was können Sie jetzt?"),
    ("**Task 1 · Explore:**", "**Aufgabe 1 · Erkunden:**"), ("**Task 2 · Measure:**", "**Aufgabe 2 · Ablesen:**"),
    ("**Task:**", "**Aufgabe:**"),
    ("**Share:** Which argument convinced you most?", "**Teilen:** Welches Argument hat Sie am meisten überzeugt?"),
    ("**Share:** What do you expect from this course?", "**Teilen:** Was erwarten Sie von dieser Veranstaltung?"),
    ("**Reflect:** What is the most important thing you learned today – and what is still unclear?", "**Reflektieren:** Was ist das Wichtigste, das Sie gelernt haben – und was ist noch unklar?"),
    ("**Reflect:**", "**Reflektieren:**"), ("**Recap:**", "**Wiederholen:**"), ("**Read off:**", "**Ablesen:**"),
    ("**Rate yourself:** How much do you already know?", "**Selbsteinschätzung:** Wie viel wissen Sie schon?"),
    ("**Rate yourself:** How familiar are you with ", "**Selbsteinschätzung:** Wie vertraut sind Sie mit dem Thema "),
    ("**Order:** Drag each card into the right gap.", "**Ordnen:** Ziehen Sie jede Karte in die passende Lücke."),
    ("**Mark:** Which of these do you already know? (several possible)", "**Markieren:** Was davon kennen Sie schon? (mehrere möglich)"),
    ("**Locate:** Which step contains the mistake?", "**Finden:** Welcher Schritt enthält den Fehler?"),
    ("**Label:** Drag each name to its number.", "**Beschriften:** Ziehen Sie jeden Namen zu seiner Nummer."),
    ("**Feedback:** How did this session work for you?", "**Feedback:** Wie hilfreich war die Veranstaltung für Sie?"),
    ("**Decide:** Which concept does each statement describe?", "**Entscheiden:** Was passt zu welcher Aussage?"),
    ("**Decide:** True or false?", "**Entscheiden:** Richtig oder falsch?"),
    ("**Choose:** Which modules are you most curious about? (several possible)", "**Auswählen:** Worauf sind Sie am meisten gespannt? (mehrere möglich)"),
    ("**Vote (before):** What is your position?", "**Abstimmen (vorher):** Welche Position vertreten Sie?"),
    ("**Vote (after):** What is your position now?", "**Abstimmen (nachher):** Welche Position vertreten Sie jetzt?"),
    ("**By the end you can …**", "**Am Ende können Sie …**"),
    ("**Predict:**", "**Vorhersage:**"), ("**Repair:**", "**Reparieren:**"), ("**Explore 1:**", "**Erkunden 1:**"),
    ("**Explore 2:**", "**Erkunden 2:**"), ("**Explore:**", "**Erkunden:**"), ("**Explain:**", "**Erklären:**"),
    ("**Decide:**", "**Entscheiden:**"), ("**Correct:**", "**Korrigieren:**"), ("**Conclude:**", "**Folgern:**"),
    ("**Complete:**", "**Ergänzen:**"), ("**Calculate:**", "**Berechnen:**"), ("**Type:**", "**Eingeben:**"),
    ("**Workload:**", "**Aufwand:**"), ("**Assessment:**", "**Bewertung:**"),
    ("**Who:**", "**Wer:**"), ("**What:**", "**Was:**"), ("**Why:**", "**Warum:**"), ("**How:**", "**Wie:**"),
    ("[(none)(basic)(solid)]", "[(neu)(Grundlagen)(sicher)]"),
    ("[(true) (false)]", "[(richtig) (falsch)]"),
    ("[(undecided)] Undecided", "[(unentschieden)] Unentschieden"),
    ("[(1 agree)(2 rather agree)(3 neutral)(4 rather disagree)(5 disagree)]", "[(1 stimme zu)(2 eher ja)(3 neutral)(4 eher nein)(5 stimme nicht zu)]"),
    ("[(1)] New to me", "[(1)] Neu für mich"), ("[(2)] I have heard of it", "[(2)] Davon gehört"),
    ("[(3)] I have used it before", "[(3)] Schon genutzt"), ("[(4)] I am confident with it", "[(4)] Ich bin sicher darin"),
    ("<summary>✅ Model answer</summary>", "<summary>✅ Musterantwort</summary>"),
    ("<summary>✅ Solution</summary>", "<summary>✅ Lösung</summary>"),
    ("<summary>💡 Hint 1</summary>", "<summary>💡 Hinweis 1</summary>"), ("<summary>💡 Hint 2</summary>", "<summary>💡 Hinweis 2</summary>"),
    ("<summary>Text summary of the video</summary>", "<summary>Zusammenfassung des Videos (Text)</summary>"),
    ("| Symbol | Meaning | Unit |", "| Symbol | Bedeutung | Einheit |"), ("| Step | Student solution |", "| Schritt | Inhalt |"),
    ("| No | Module | Format | Duration |", "| Nr. | Modul | Format | Dauer |"), ("| Know | Can do | Value |", "| Wissen | Können | Haltung |"),
    ("**➡️ Next:**", "**➡️ Ausblick:**"),
    ("The pace was appropriate.", "Das Tempo war angemessen."), ("The explanations were clear.", "Die Erklärungen waren verständlich."),
    ("The examples helped me understand.", "Die Beispiele haben mir beim Verstehen geholfen."),
    ("The interactive parts were useful.", "Die interaktiven Teile waren hilfreich."),
    ("| Given | Value |", "| Gegeben | Wert |"), ("| Figure | Value |", "| Angabe | Wert |"), ("| Criterion |", "| Kriterium |"),
]
ALERTS = {"Key message": "Kernaussage", "Why this matters": "Warum das wichtig ist", "What it takes": "Was es braucht",
          "Watch for": "Achten Sie auf", "🧠 Think · 1 min": "🧠 Allein denken · 1 Min.", "👥 Pair · 3 min": "👥 Zu zweit · 3 Min.",
          "📣 Share · 5 min": "📣 Teilen · 5 Min.", "What really happened": "Wie es weiterging", "Remember": "Merken",
          "Observe": "Beobachtung", "Assessment": "Bewertung", "Think about it until next time": "Zum Weiterdenken",
          "Guiding question": "Leitfrage", "Common misconception": "Häufiges Missverständnis", "Problem": "Problem", "Definition": "Definition"}


def germanize(md):
    for a, b in LABELS:
        md = md.replace(a, b)
    md = re.sub(r'\*\*Share:\*\* Which single word comes to mind when you hear "(.*?)"\?', r"**Teilen:** Welches Wort fällt Ihnen zuerst ein, wenn Sie „\1“ hören?", md)
    md = re.sub(r"^(- \[\( ?X?\)\] )Step (\d)$", r"\1Schritt \2", md, flags=re.M)
    md = re.sub(r"Step (\d): \[->\[", r"Schritt \1: [->[", md)
    for en, de in (("Answer", "Antwort"), ("Choose one", "Eine Antwort wählen"), ("Choose all that apply", "Alle zutreffenden wählen"), ("Type", "Eingeben")):
        md = re.sub(r"\*\*(\d) · " + en + r":\*\*", r"**\1 · " + de + ":**", md)
    md = re.sub(r"^(> \[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\] )(.+)$", lambda m: m.group(1) + ALERTS.get(m.group(2).strip(), m.group(2)), md, flags=re.M)
    return md


def build_md():
    for content in sorted(glob.glob(os.path.join(LIA, "content", "*.content.txt"))):
        name = os.path.basename(content).replace(".content.txt", "")
        out = os.path.join(LIA, name + ".md")
        subprocess.run([sys.executable, os.path.join(TPL, "assemble.py"), "build", content, out], check=True)
        with open(out, encoding="utf-8") as f:
            md = germanize(f.read())
        with open(out, "w", encoding="utf-8") as f:
            f.write(md)
        left = [l for l in md.splitlines() if re.search(r"\*\*(Predict|Try it|Share|Reflect|Rate yourself|Order|Decide|Task|Vote)\b", l)]
        if left:
            sys.exit(f"untranslated labels in {name}.md: {left[:3]}")


def export(md, fmt, out, extra=()):
    work = tempfile.mkdtemp()
    shutil.copy(md, work)  # the exporter packs the whole folder: give it only the document and its images
    shutil.copytree(os.path.join(LIA, "img"), os.path.join(work, "img"))
    subprocess.run(["npx", "--yes", EXPORTER, "-i", os.path.join(work, os.path.basename(md)), "-f", fmt, "-o", out, *extra],
                   check=True, stdout=subprocess.DEVNULL)
    shutil.rmtree(work)


def build_html():
    html = os.path.join(ROOT, "html")
    shutil.rmtree(html, ignore_errors=True)
    export(os.path.join(LIA, "Selbstlernmodul.md"), "web", html, ["--web-indexeddb", "ref-ki-2026"])
    for f in glob.glob(os.path.join(html, "*.md")):
        os.remove(f)  # exporter copy with a random name; replaced by stable names below
    with open(os.path.join(html, "index.html"), encoding="utf-8") as f:
        entry = f.read()
    shutil.copytree(os.path.join(LIA, "img"), os.path.join(html, "img"), dirs_exist_ok=True)
    for name, (page, title, _) in DOCS.items():
        shutil.copy(os.path.join(LIA, name + ".md"), os.path.join(html, name + ".md"))
        e = re.sub(r'defaultCourseURL = "[^"]*"', f'defaultCourseURL = "./{name}.md"', entry)
        e = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", e, flags=re.S)
        e = re.sub(r'(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*"', rf'\g<1>{title}"', e)
        with open(os.path.join(html, page), "w", encoding="utf-8") as f:
            f.write(e)
    os.remove(os.path.join(html, "index.html"))
    with open(os.path.join(html, "index.html"), "w", encoding="utf-8") as f:
        f.write('<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=../index.html#material">'
                '<title>HTML-Kopien</title><a href="../index.html#material">Zur Übersicht</a>')
    print("built html/ with", ", ".join(p for p, _, _ in DOCS.values()))


def build_scorm():
    out_dir = os.path.join(ROOT, "scorm")
    os.makedirs(out_dir, exist_ok=True)
    for name, (_, title, scorm) in DOCS.items():
        if not scorm:
            continue
        target = os.path.join(out_dir, name + "_SCORM12")
        export(os.path.join(LIA, name + ".md"), "scorm1.2", target,
               ["--scorm-embed", "--scorm-organization", "OVGU Magdeburg - KI-Einfuehrung Referendariat",
                "--scorm-typicalDuration", "PT2H0M0S"])
        sanitize_manifest(target + ".zip")
        print("built", os.path.relpath(target + ".zip", ROOT))


def sanitize_manifest(z):
    """Exporter IDs may contain characters that strict LMS (ILIAS) reject as XML IDs."""
    ncname = re.compile(r"^[A-Za-z_][A-Za-z0-9._-]*$")
    tmp = z + ".tmp"
    with zipfile.ZipFile(z) as src, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as dst:
        for info in src.infolist():
            data = src.read(info.filename)
            if info.filename == "imsmanifest.xml":
                text = data.decode("utf-8")
                for old in set(re.findall(r'(?:identifier|identifierref|default)="([^"]*)"', text)):
                    new = re.sub(r"_+", "_", re.sub(r"[^A-Za-z0-9._-]", "_", old)).strip("_")
                    if not re.match(r"[A-Za-z_]", new):
                        new = "REF2026." + new
                    text = text.replace(f'"{old}"', f'"{new}"')
                xml.dom.minidom.parseString(text)
                bad = [i for i in re.findall(r'(?:identifier|identifierref|default)="([^"]*)"', text) if not ncname.match(i)]
                if bad:
                    sys.exit(f"invalid identifiers in {z}: {bad}")
                data = text.encode("utf-8")
            dst.writestr(info, data)
    shutil.move(tmp, z)


if __name__ == "__main__":
    build_md()
    if "--all" in sys.argv:
        build_html()
        build_scorm()
