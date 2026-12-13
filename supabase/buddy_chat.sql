-- Buddy chat
-- Run this in the Supabase SQL editor to enable 1:1 chat between matched buddies.
--
-- The frontend expects:
--   - table: public.buddy_messages
--   - realtime INSERT events on that table
--
-- Safety notes:
--   - Only authenticated users can read/write messages they participate in.
--   - A user can only send a message as themselves.
--   - The sender must have a buddy profile (i.e. opted into Buddy).
--   - Messages are limited to 500 characters.

create table if not exists public.buddy_messages (
  id bigint generated always as identity primary key,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(trim(body)) between 1 and 500),
  created_at timestamptz not null default now(),
  constraint buddy_messages_no_self check (sender_id <> recipient_id)
);

create index if not exists buddy_messages_sender_created_idx
  on public.buddy_messages (sender_id, recipient_id, created_at);

create index if not exists buddy_messages_recipient_created_idx
  on public.buddy_messages (recipient_id, sender_id, created_at);

alter table public.buddy_messages enable row level security;

-- Participants can read their own conversations.
drop policy if exists "buddy_messages_select_participants" on public.buddy_messages;
create policy "buddy_messages_select_participants"
  on public.buddy_messages for select
  using (auth.uid() = sender_id or auth.uid() = recipient_id);

-- Only the sender can insert, and only if they have opted into Buddy.
drop policy if exists "buddy_messages_insert_own" on public.buddy_messages;
create policy "buddy_messages_insert_own"
  on public.buddy_messages for insert
  with check (
    auth.uid() = sender_id
    and sender_id <> recipient_id
    and exists (
      select 1 from public.buddy_profiles where user_id = auth.uid()
    )
  );

-- Allow a sender to delete their own message.
drop policy if exists "buddy_messages_delete_own" on public.buddy_messages;
create policy "buddy_messages_delete_own"
  on public.buddy_messages for delete
  using (auth.uid() = sender_id);

-- Realtime: broadcast new rows to subscribed clients.
-- If this errors with "already member of publication", it is safe to ignore.
do $$
begin
  alter publication supabase_realtime add table public.buddy_messages;
exception
  when duplicate_object then null;
end $$;
