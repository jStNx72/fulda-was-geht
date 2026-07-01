# Push Notifications

## Architektur

```
events (approved/featured)
  ↓ DB Trigger (pg_net)
Edge Function: send-event-notifications
  ↓ lib/services/notifications/notificationService.ts
  ├─ notifications_log (Dedup: event_id + category_id)
  ├─ users (subscribed_categories + push_token)
  └─ Expo Push API (Batch)
```

Client:

```
App Start → usePushRegistration → sync/pushRegistrationSync → registerPushToken (service)
Category Toggle → useCategorySubscriptions → updateSubscribedCategories (service)
```

## Deployment

1. Migration ausführen: `supabase db push`
2. Edge Function deployen: `supabase functions deploy send-event-notifications`
3. DB-Settings setzen:
   ```sql
   alter database postgres set app.settings.edge_function_url = 'https://<project>.supabase.co/functions/v1/send-event-notifications';
   alter database postgres set app.settings.service_role_key = '<service-role-key>';
   ```
4. `app.json`: `extra.eas.projectId` für Expo Push Token setzen
5. Development Build verwenden (Push nicht in Expo Go Android SDK 53+)

## Alternative (Option B)

Manueller Aufruf der Edge Function per Cron:

```bash
curl -X POST https://<project>.supabase.co/functions/v1/send-event-notifications \
  -H "Authorization: Bearer <service-role-key>" \
  -H "Content-Type: application/json" \
  -d '{"eventId":"<uuid>"}'
```

## Payload

- **title**: Event-Titel
- **body**: Kurzbeschreibung oder Kategoriename
- **data**: `{ eventId, categoryId, type: "new_event" }`
