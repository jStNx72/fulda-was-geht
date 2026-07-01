# Datenbank (Supabase)

## Tabellen

### events
- id (uuid)
- title (text)
- description (text)
- category_id (uuid)
- start_datetime (timestamp)
- end_datetime (timestamp)
- location_name (text) — Anzeigename des Ortes (z. B. „VILLA“, „Schlossgarten“)
- address (text) — vollständige Straßenadresse (z. B. „Zieherser Weg 27, 36037 Fulda“)
- latitude (float) — Karte & Navigation
- longitude (float) — Karte & Navigation
- image_url (text)
- ticket_link (text)
- price (text)
- organizer_id (uuid)
- status (pending | approved | featured | archived)
- created_at (timestamp)

**Location-Regeln:**
- `location_name` und `address` koexistieren — nicht gegenseitig ersetzen
- Routing/Karte nutzen ausschließlich `latitude` + `longitude`

### categories
- id
- name
- icon
- sort_order

### users
- id
- email
- display_name
- push_token
- saved_events (array)
- subscribed_categories (array)

### organizers
- id
- name
- contact_email
- verified (bool)

### notifications_log
- id
- event_id
- category_id
- sent_at
- recipient_count
