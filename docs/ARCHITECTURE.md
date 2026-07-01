# Architektur

## Grundstruktur
- Client: React Native App (Expo)
- Backend: Supabase
- Auth: Supabase Auth
- Storage: Supabase Storage

## Datenfluss
User → App → Supabase API → PostgreSQL → App UI

## Hauptmodule
- Event Feed
- Event Details
- Event Submission
- Maps View
- User Profile
- Notifications

## Prinzipien
- Backend ist "single source of truth"
- Keine Logik doppelt im Frontend
- Validierung serverseitig (Supabase Policies + Functions)
- Minimal client-side state