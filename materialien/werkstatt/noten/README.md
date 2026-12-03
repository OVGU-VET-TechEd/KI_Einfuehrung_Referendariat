# Gesperrter Ordner

Dieser Ordner zeigt nur, wie die Werkstatt Zugriffe blockiert: Die Deny-Regel `Read(**/noten/**)` und der Hook `datenschutz_waechter.py` halten den Agenten fern.

**In einer echten Werkstatt gibt es diesen Ordner nicht.** Noten, Klassenlisten und andere personenbezogene Daten gehören nicht in einen Ordner, in dem ein Cloud-Agent arbeitet. Ein Wächter ist eine zusätzliche Schranke, keine Garantie.
