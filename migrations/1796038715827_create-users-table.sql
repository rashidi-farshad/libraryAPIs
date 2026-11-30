-- Up Migration
create table users (
id int generated always as identity primary key,
name VARCHAR(100) not null,
username VARCHAR(100) constraint users_username_unique unique not null,
email VARCHAR(100) constraint users_email_unique unique not null,
avatar VARCHAR(255) default null,
password VARCHAR(255) not null,
created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Down Migration
DROP TABLE users;