create table user_role
(
    id         serial      not null primary key,
    name       citext      not null,
    is_active  boolean     not null default true,
    created_at timestamptz not null default now(),
    is_root    boolean     not null default false
);

create table users
(
    id         uuid        not null primary key,
    name       citext      not null,
    email      citext      not null,
    password   citext,
    role_id    integer     not null references user_role,
    created_at timestamptz not null default now(),
    updated_at timestamptz
);

insert into user_role (name, is_root)
values ('Admin', true);

insert into users(id, name, email, role_id, password)
values ('3d65466e-2c88-4db5-bf59-6e4ee2db6e31', 'Admin', 'admin@gmail.com', 1,
        '$2a$12$E15YlE7.7nQi4WI3SnbnH.VkPB6HOHh7Xaulwcjpg4tkv9VsLMpk6');