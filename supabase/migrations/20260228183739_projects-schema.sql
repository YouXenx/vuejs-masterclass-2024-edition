drop table if exists projects;
drop type if exists current_status;

create type current_status as enum ('in-progress', 'completed');

create table projects (
    id bigint primary key generated always as identity,
    created_at timestamptz not null default now(),
    name text not null,
    slug text not null unique,
    status current_status not null default 'in-progress',
    collaborators text[] not null default '{}'
);

insert into projects (name, slug)
values ('project one', 'project-one');