#!/usr/bin/env bash
# Differenziert alle Arbeitsblätter eines Ordners in drei Niveaus: ein Befehl, ohne Rückfragen, mit festen Grenzen.
#
# Aufruf im Ordner werkstatt:
#   bash tools/differenzieren_alle.sh material/et-1a/lf2-schutzleiter
#
# Was passiert je Arbeitsblatt?
#   1. claude -p startet den Agenten ohne Chatfenster (headless) mit dem Auftrag, den Skill „differenzieren“ zu befolgen.
#   2. --permission-mode dontAsk: Nur die unten erlaubten Werkzeuge laufen, alles andere wird abgelehnt (niemand sitzt daneben).
#   3. Die Hooks aus .claude/settings.json laufen auch hier: Datenschutz-Wächter und Didaktik-Check.
#   4. Danach prüft dieses Skript selbst noch einmal alle neuen Dateien mit dem Didaktik-Check.
# Kosten: Jeder Durchlauf verbraucht Nutzungskontingent. --max-turns begrenzt die Schritte je Datei.
set -euo pipefail

ordner="${1:?Bitte einen Ordner angeben, z. B. material/et-1a/lf2-schutzleiter}"
log="berichte/differenzieren-$(date +%Y-%m-%d).log"
mkdir -p berichte

for f in "$ordner"/arbeitsblatt*.md; do
  [ -e "$f" ] || { echo "Keine Arbeitsblätter in $ordner"; exit 0; }
  case "$f" in *.basis.md|*.standard.md|*.plus.md|*-loesung.md) continue ;; esac
  stamm="${f%.md}"
  if [ -e "$stamm.basis.md" ]; then echo "⏭  $f (schon differenziert)"; continue; fi

  echo "▶  $f"
  claude -p "Lies .claude/skills/differenzieren/SKILL.md und befolge die Anleitung für die Datei $f. Arbeite ohne Rückfragen; offene Punkte nennst du am Ende." \
    --permission-mode dontAsk \
    --allowedTools "Read" "Glob" "Write(material/**)" "Edit(material/**)" "Bash(python3 tools/didaktik_check.py *)" \
    --max-turns 25 \
    --output-format json > "$log.tmp" || echo "   ⚠ Lauf für $f mit Fehler beendet"

  python3 - "$log.tmp" <<'PY' | tee -a "$log"
import json, sys
try:
    d = json.load(open(sys.argv[1], encoding="utf-8"))
except Exception as e:
    print(f"   ⚠ keine gültige Ausgabe ({e})"); sys.exit()
kosten = d.get("total_cost_usd")
print(f"   Agent: {'Fehler' if d.get('is_error') else 'fertig'} · Schritte: {d.get('num_turns')} · Kosten laut Ausgabe: {kosten if kosten is not None else '?'} USD")
print("   " + (d.get("result") or "").strip().replace("\n", "\n   ")[:1500])
PY

  for n in basis standard plus; do
    if [ -e "$stamm.$n.md" ]; then
      niveau=""; [ "$n" = basis ] && niveau="--niveau B1"
      python3 tools/didaktik_check.py $niveau --json "$stamm.$n.md" \
        | python3 -c 'import json,sys; e=json.load(sys.stdin); m=e["muss"]; print("   %s %s: %d Muss, %d Soll, %d Hinweise" % ("✘" if m else "✔", e["datei"], m, e["soll"], e["hinweis"]))' \
        | tee -a "$log"
    else
      echo "   ✘ $stamm.$n.md fehlt" | tee -a "$log"
    fi
  done
done
rm -f "$log.tmp"
echo "Protokoll: $log · Fachlich prüfen bleibt Ihre Aufgabe."
