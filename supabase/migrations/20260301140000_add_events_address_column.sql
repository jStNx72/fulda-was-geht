-- Dual-field location system: add canonical routing/display address column.
-- location_name, latitude, and longitude are unchanged.

alter table public.events
  add column if not exists address text;

comment on column public.events.location_name is 'Human-readable venue name (e.g. VILLA, Schlossgarten)';
comment on column public.events.address is 'Full street address (e.g. Zieherser Weg 27, 36037 Fulda)';
