

create table banners (
    id uuid primary key default gen_random_uuid(),
    title varchar(255) not null,
    image_url varchar(255) not null,
    created_at timestamp default now(),
    updated_at timestamp default now()
);