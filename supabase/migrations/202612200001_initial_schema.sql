create extension if not exists pgcrypto;
create type public.project_status as enum (
    'AVAILABLE',
    'COMING_SOON',
    'SOLD_OUT',
    'ARCHIVED',
    'DEMO'
);
create type public.enquiry_status as enum (
    'NEW',
    'CONTACTED',
    'INTERESTED',
    'SITE_VISIT_SCHEDULED',
    'CONVERTED',
    'NOT_INTERESTED'
);
create type public.verification_status as enum ('UNVERIFIED', 'PENDING', 'VERIFIED', 'REJECTED');
create table public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    role text not null default 'OWNER' check(role in ('OWNER', 'ADMIN')),
    full_name text,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);
create table public.business_settings (
    id uuid primary key default gen_random_uuid(),
    business_name text not null,
    phone text,
    whatsapp text,
    address text,
    updated_at timestamptz default now()
);
create table public.projects (
    id uuid primary key default gen_random_uuid(),
    slug text unique not null check(slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
    name text not null,
    name_te text,
    location text,
    location_te text,
    category text,
    status public.project_status default 'COMING_SOON',
    published boolean default false,
    is_demo boolean default false,
    description text,
    description_te text,
    cover_image text,
    plot_sizes jsonb default '[]',
    price text,
    price_unit text,
    map_url text,
    amenities jsonb default '[]',
    landmarks jsonb default '[]',
    connectivity jsonb default '[]',
    approvals jsonb default '[]',
    faqs jsonb default '[]',
    brochure_url text,
    layout_url text,
    seo_title text,
    seo_description text,
    published_at timestamptz,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);
create table public.project_images (
    id uuid primary key default gen_random_uuid(),
    project_id uuid not null references public.projects(id) on delete cascade,
    storage_path text not null,
    alt_text text,
    sort_order int default 0,
    is_cover boolean default false,
    created_at timestamptz default now()
);
create table public.project_documents (
    id uuid primary key default gen_random_uuid(),
    project_id uuid not null references public.projects(id) on delete cascade,
    name text not null,
    storage_path text not null,
    document_type text check(
        document_type in ('BROCHURE', 'LAYOUT', 'APPROVAL', 'OTHER')
    ),
    private boolean default false,
    created_at timestamptz default now()
);
create table public.project_amenities (
    id uuid primary key default gen_random_uuid(),
    project_id uuid not null references public.projects(id) on delete cascade,
    label text not null,
    label_te text,
    sort_order int default 0
);
create table public.project_faqs (
    id uuid primary key default gen_random_uuid(),
    project_id uuid not null references public.projects(id) on delete cascade,
    question text not null,
    answer text not null,
    question_te text,
    answer_te text,
    sort_order int default 0
);
create table public.marketing_templates (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    category text not null,
    config jsonb not null default '{}',
    active boolean default true,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);
create table public.saved_designs (
    id uuid primary key default gen_random_uuid(),
    owner_id uuid not null references auth.users(id),
    project_id uuid references public.projects(id),
    name text not null,
    config jsonb not null default '{}',
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);
create table public.banner_history (
    id uuid primary key default gen_random_uuid(),
    owner_id uuid not null references auth.users(id),
    project_id uuid references public.projects(id),
    saved_design_id uuid references public.saved_designs(id),
    template_id uuid references public.marketing_templates(id),
    storage_path text,
    dimensions text,
    created_at timestamptz default now()
);
create table public.enquiries (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    phone text not null check(
        length(regexp_replace(phone, '[^0-9]', '', 'g')) between 10 and 15
    ),
    email text,
    project_id uuid references public.projects(id),
    enquiry_type text default 'GENERAL',
    message text,
    preferred_date date,
    consent boolean not null default false,
    status public.enquiry_status default 'NEW',
    source_ip_hash text,
    created_at timestamptz default now(),
    updated_at timestamptz default now(),
    unique(name, phone, project_id, preferred_date)
);
create table public.enquiry_notes (
    id uuid primary key default gen_random_uuid(),
    enquiry_id uuid not null references public.enquiries(id) on delete cascade,
    author_id uuid references auth.users(id),
    note text not null,
    created_at timestamptz default now()
);
create table public.site_visits (
    id uuid primary key default gen_random_uuid(),
    enquiry_id uuid references public.enquiries(id),
    project_id uuid references public.projects(id),
    scheduled_at timestamptz not null,
    status text default 'SCHEDULED' check(
        status in (
            'SCHEDULED',
            'COMPLETED',
            'CANCELLED',
            'RESCHEDULED'
        )
    ),
    notes text,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);
create table public.activity_logs (
    id uuid primary key default gen_random_uuid(),
    actor_id uuid references auth.users(id),
    action text not null,
    entity_type text,
    entity_id uuid,
    metadata jsonb default '{}',
    created_at timestamptz default now()
);
create index on public.projects(published, status, category);
create index on public.project_images(project_id, sort_order);
create index on public.enquiries(status, created_at);
create index on public.enquiries(phone);
create index on public.site_visits(scheduled_at, status);
alter table public.profiles enable row level security;
alter table public.business_settings enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.project_documents enable row level security;
alter table public.project_amenities enable row level security;
alter table public.project_faqs enable row level security;
alter table public.marketing_templates enable row level security;
alter table public.saved_designs enable row level security;
alter table public.banner_history enable row level security;
alter table public.enquiries enable row level security;
alter table public.enquiry_notes enable row level security;
alter table public.site_visits enable row level security;
alter table public.activity_logs enable row level security;
create or replace function public.is_admin() returns boolean language sql stable security definer
set search_path = public as $$
select exists(
        select 1
        from public.profiles
        where id = auth.uid()
            and role in ('OWNER', 'ADMIN')
    );
$$;
create policy public_read_published_projects on public.projects for
select to anon,
    authenticated using(
        published = true
        and is_demo = false
    );
create policy public_read_project_images on public.project_images for
select to anon,
    authenticated using(
        exists(
            select 1
            from public.projects p
            where p.id = project_id
                and p.published = true
                and p.is_demo = false
        )
    );
create policy admin_manage_projects on public.projects for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy admin_manage_images on public.project_images for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy admin_manage_documents on public.project_documents for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy public_settings on public.business_settings for
select to anon,
    authenticated using(true);
create policy admin_settings on public.business_settings for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy public_submit_enquiry on public.enquiries for
insert to anon,
    authenticated with check(consent = true);
create policy admin_read_enquiries on public.enquiries for
select to authenticated using(public.is_admin());
create policy admin_update_enquiries on public.enquiries for
update to authenticated using(public.is_admin()) with check(public.is_admin());
create policy admin_notes on public.enquiry_notes for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy admin_visits on public.site_visits for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy admin_profiles on public.profiles for
select to authenticated using(
        public.is_admin()
        or id = auth.uid()
    );
create policy admin_marketing on public.marketing_templates for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy owner_designs on public.saved_designs for all to authenticated using(owner_id = auth.uid()) with check(owner_id = auth.uid());
create policy owner_history on public.banner_history for all to authenticated using(owner_id = auth.uid()) with check(owner_id = auth.uid());
create policy admin_logs on public.activity_logs for
select to authenticated using(public.is_admin());
create policy admin_insert_logs on public.activity_logs for
insert to authenticated with check(public.is_admin());
insert into storage.buckets(id, name, public)
values ('project-media', 'project-media', true),
    ('private-documents', 'private-documents', false) on conflict(id) do nothing;