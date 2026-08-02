-- Limit expected test week to 1–4
alter table public.profiles
  drop constraint if exists profiles_expected_test_week_check;

alter table public.profiles
  add constraint profiles_expected_test_week_check
  check (expected_test_week is null or (expected_test_week between 1 and 4));
