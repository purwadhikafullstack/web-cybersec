const { Pool } = require('pg');

// Connects to PostgreSQL (Neon) using a connection string supplied via
// environment variable. No live connection is established at import time;
// the pool connects lazily on first query.
//
// Prefers Neon's direct (unpooled) endpoint. Every query in this app uses
// unqualified table names, and Neon's pooled endpoint (PgBouncer) starts
// sessions with an empty search_path, so they fail there with
// `relation "..." does not exist`. Falls back to DATABASE_URL when
// DATABASE_URL_UNPOOLED is not set (e.g. a plain Postgres host).
const pool = new Pool({
  connectionString: process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL,
});

module.exports = { pool };
