-- this init file creates the table and seeds the data the first time the PostgreSQL container starts,
-- because Docker runs any .sql scripts mounted into /docker-entrypoint-initdb.d/

CREATE TABLE IF NOT EXISTS items (
    id SERIAL PRIMARY KEY,                                    -- SERIAL specifies id is INTEGER type and auto-increments integer with each new id
    name TEXT NOT NULL,
    price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()             -- Short for TIMESTAMP WITH TIME ZONE, stores date, time and UTC offset (timezone)
);
-- DEFAULT now() = if no value given, fills with current timestamp (PostgreSQL stores now() as UTC internally, but shows it in the session's timezone)



INSERT INTO items (name, price_cents) VALUES
    ('Notebook', 599),
    ('pencil', 199)
ON CONFLICT DO NOTHING;    -- if there is an conflict in adding data (error), PostgreSQL skips that row instead of failing