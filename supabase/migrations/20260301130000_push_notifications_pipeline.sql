-- Push notification pipeline schema additions

alter table public.notifications_log
  add column if not exists category_id uuid references public.categories(id);

create unique index if not exists notifications_log_event_category_uidx
  on public.notifications_log (event_id, category_id);

-- Option A: Database webhook trigger via pg_net (requires pg_net extension)
create extension if not exists pg_net with schema extensions;

create or replace function public.trigger_event_push_notification()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  edge_function_url text;
  service_role_key text;
begin
  if new.status not in ('approved', 'featured') then
    return new;
  end if;

  if tg_op = 'UPDATE' and old.status = new.status then
    return new;
  end if;

  edge_function_url := current_setting('app.settings.edge_function_url', true);
  service_role_key := current_setting('app.settings.service_role_key', true);

  if edge_function_url is null or service_role_key is null then
    raise warning 'Push trigger skipped: app.settings.edge_function_url or service_role_key not configured';
    return new;
  end if;

  perform net.http_post(
    url := edge_function_url,
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || service_role_key
    ),
    body := jsonb_build_object(
      'type', tg_op,
      'record', to_jsonb(new),
      'old_record', case when tg_op = 'UPDATE' then to_jsonb(old) else null end
    )
  );

  return new;
end;
$$;

drop trigger if exists events_push_notification_trigger on public.events;

create trigger events_push_notification_trigger
after insert or update of status on public.events
for each row
execute function public.trigger_event_push_notification();
