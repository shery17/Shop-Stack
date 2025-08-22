// db.js file for importing/exporting database connection logic

import pg from "pg";       // import PostgreSQL database driver for node
import "dotenv/config";    // imports dotenv/config -> immediately calls dotenv.config() behind the scenes
                           // .env file is parsed, and its values are injected into process.env

// connection pool - is a set of database connection that the express app can reuse
// connection pool removes the need to keep opening brand-new db connections, you can grab one from the pool, use it and return it.
const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,  // tells db driver how and where to connect to the database
    
    max: 10,                  // maximum number of simultaneous connections (clients) in the pool
    idleTimeoutMillis: 30000  // close an idle client after 30 seconds to free resources
});


// first parameter sql - takes in the sql string to run against the database
// second parameter params - takes in array of values for SQL placeholders ($1, $2, ...). '= []' is the default value when params is undefined
export async function query(sql, params = []) {
    const start = Date.now();                                       // start time for db connection
    const res = await pool.query(sql, params);                      // uses a connection from pool -> sends sql string and params to PostgreSQL db -> db runs query and returns results -> releases connection back to pool 
    const duration = Date.now() - start;                            // time taken for connection - start time of connection = time taken for connection
    console.log(`db query ${duration}ms`, { rows: res.rowCount });  // logs how long the query took + how many rows were returned/affected
    return res;                                                     // returns the response object, which has the data results from the queries
}

export async function healthCheck() {
    const r = await query("SELECT 1 as ok");  // select the literal number '1' -> returns single row with value 1. 'AS ok' -> renames the column from '?column?' to 'ok'
    return r.rows[0]?.ok === 1;               // r.rows -> gives array of row objects [ { ok: 1 } ].
}                                             // r.rows[0] -> gives row object at index 0 { ok: 1 }.
                                              // r.rows[0]?.ok -> if row exists, get value of 'ok' property. If row does not exist -> return undefined instead of throwing error
                                              // r.rows[0]?.ok === 1   -> checks if value is exactly 1