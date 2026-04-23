-- ═══════════════════════════════════════════════
-- PT Lyle Booking — Supabase Schema
-- Run this in the Supabase SQL Editor
-- ═══════════════════════════════════════════════

create extension if not exists "uuid-ossp";

-- ─── Patients (extends auth.users) ───────────
create table patients (
  id            uuid references auth.users primary key,
  full_name     text not null,
  phone         text,
  whatsapp      text,
  created_at    timestamptz default now()
);

-- ─── Session Packs ───────────────────────────
create table session_packs (
  id                  uuid default uuid_generate_v4() primary key,
  patient_id          uuid references patients(id) on delete cascade,
  package_name        text not null default 'Standard Pack',
  total_sessions      int  not null default 10,
  remaining_sessions  int  not null,
  price_php           numeric not null default 0,
  gcash_payment_link  text,
  is_active           boolean default true,
  created_at          timestamptz default now(),
  renewed_at          timestamptz
);

-- ─── Appointments ────────────────────────────
create table appointments (
  id                    uuid default uuid_generate_v4() primary key,
  patient_id            uuid references patients(id),
  session_pack_id       uuid references session_packs(id),
  contact_name          text,
  contact_email         text,
  contact_whatsapp      text,
  appointment_date      date not null,
  appointment_time      text not null,
  city                  text not null,
  goal                  text,
  body_parts            text[],
  pain_scale            int,
  description           text,
  status                text not null default 'pending_payment'
                          check (status in ('pending_payment','confirmed','completed','cancelled','no_show')),
  commitment_fee_paid   boolean default false,
  paymongo_payment_id   text,
  created_at            timestamptz default now()
);

-- ─── Waitlist ─────────────────────────────────
create table waitlist (
  id               uuid default uuid_generate_v4() primary key,
  patient_id       uuid references patients(id),
  appointment_id   uuid references appointments(id),
  urgency_level    int  default 5,
  is_active        boolean default true,
  notified_at      timestamptz,
  created_at       timestamptz default now()
);

-- ─── Blocked Slots (Google Calendar) ─────────
create table blocked_slots (
  id               uuid default uuid_generate_v4() primary key,
  blocked_date     date not null,
  blocked_start    text not null,
  blocked_end      text not null,
  source           text default 'google_calendar',
  google_event_id  text unique,
  created_at       timestamptz default now()
);

-- ─── Push Subscriptions ──────────────────────
create table push_subscriptions (
  id          uuid default uuid_generate_v4() primary key,
  patient_id  uuid references patients(id),
  endpoint    text not null unique,
  auth        text not null,
  p256dh      text not null,
  created_at  timestamptz default now()
);

-- ─── Patient Intake Forms ─────────────────────
create table intake_forms (
  id                       uuid default uuid_generate_v4() primary key,
  patient_id               uuid references patients(id) on delete cascade,
  appointment_id           uuid references appointments(id),
  emergency_contact_name   text,
  emergency_contact_phone  text,
  known_conditions         text[],
  current_medications      text,
  previous_surgeries       text,
  allergies                text,
  primary_doctor           text,
  activity_level           text check (activity_level in ('sedentary','light','moderate','active','athlete')),
  submitted_at             timestamptz default now()
);

-- ─── Notifications Log ────────────────────────
create table notifications (
  id          uuid default uuid_generate_v4() primary key,
  patient_id  uuid references patients(id),
  type        text not null,
  message     text not null,
  sent_via    text,
  status      text default 'sent',
  sent_at     timestamptz default now()
);

-- ═══ Row Level Security ═══════════════════════

alter table patients           enable row level security;
alter table session_packs      enable row level security;
alter table appointments       enable row level security;
alter table waitlist           enable row level security;
alter table push_subscriptions enable row level security;
alter table blocked_slots      enable row level security;
alter table intake_forms       enable row level security;
alter table notifications      enable row level security;

-- Patients read/write own data
create policy "patients_own"        on patients        for all  using (auth.uid() = id);
create policy "packs_own"           on session_packs   for all  using (auth.uid() = patient_id);
create policy "appts_own"           on appointments    for all  using (auth.uid() = patient_id);
create policy "waitlist_own"        on waitlist        for all  using (auth.uid() = patient_id);
create policy "push_own"            on push_subscriptions for all using (auth.uid() = patient_id);
create policy "intake_own"          on intake_forms       for all using (auth.uid() = patient_id);
create policy "notifications_own"   on notifications      for all using (auth.uid() = patient_id);

-- Blocked slots are public (needed for booking calendar)
create policy "blocked_public_read" on blocked_slots   for select using (true);

-- ═══ Indexes ══════════════════════════════════
create index idx_appointments_patient  on appointments (patient_id);
create index idx_appointments_date     on appointments (appointment_date);
create index idx_appointments_status   on appointments (status);
create index idx_session_packs_patient on session_packs (patient_id, is_active);
create index idx_waitlist_active       on waitlist (is_active, urgency_level desc);
create index idx_blocked_date          on blocked_slots (blocked_date);
