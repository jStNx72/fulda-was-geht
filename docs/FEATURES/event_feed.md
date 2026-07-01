# Event Feed

## Ziel
Zentrale Liste aller Events in chronologischer Reihenfolge.

## Funktionen
- Liste aller Events
- Filter nach Kategorie
- Sortierung nach Datum
- Featured Events oben

## Datenquelle
Supabase events table

## Edge Cases
- keine Events → Empty State
- kein Internet → Cache anzeigen

## Akzeptanzkriterien
- Feed lädt unter 2 Sekunden
- Filter reagiert sofort