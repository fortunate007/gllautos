alter table public.cars add column if not exists cif bigint;
alter table public.cars add column if not exists deposit bigint;
alter table public.cars add column if not exists monthly_installment bigint;
alter table public.cars add column if not exists installment_months int;
