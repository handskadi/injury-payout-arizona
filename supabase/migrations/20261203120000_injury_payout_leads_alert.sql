-- Result of sending each lead to Alert (Whyte Law's intake call centre).
alter table public.injury_payout_leads
  add column if not exists alert_status text,        -- sent | failed | skipped
  add column if not exists alert_lead_id text,
  add column if not exists alert_message text,
  add column if not exists alert_sent_at timestamptz;
