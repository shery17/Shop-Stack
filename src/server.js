import express from 'express';
import "dotenv/config";
import { z } from "zod"; // import z object from zod library
import {query, healthCheck} from "./db.js"; // import functions from db.js

const app = express(); // create and store an instance of an express app (helps define routes, middleware and start server)
app.use(express.json());  // express.json is middleware that parses incoming JSON requests, makes the resulting JS object available as req.body

app.get("/health", async (req, res) => {
   const ok = await healthCheck().catch(() => false); // store a healthcheck on db connection, if there is an error in check, catch it and return false.
   if (!ok) {
    return res.status(500).json({status: "unhealthy"}); // 500 Internal Server Error, .json() sends a JSON response to the client
   }
   res.json({status: "ok"}); // Sends a JSON response to the client, default HTTP status is 200 OK
});

// Learning "clamping" for now instead of error handling
app.get("/items", async (req, res, next) => {
   try {
      const page = Math.max(1, Number(req.query.page ?? 1)); // ?? -> use left value, if undefined/null -> use right value.   // Number() -> convert string to number, if its not possible -> NaN // Math.max() return largest input value
      const limit = Math.min(50, Math.max(1, Number(req.query.limit ?? 10)));  // sets limit between 1 and 50
      const offset = (page - 1) * limit;

      const result = await query( // query function from db.js. run a query against postgres db and return info in JS object
         "SELECT id, name, price_cents, created_at FROM items ORDER BY id LIMIT $1 OFFSET $2",
         [limit, offset]
      );
      res.json({ page, limit, count: result.rowCount, data: result.rows }); // return data back to client
   } catch (e) { next(e); } // next is an express function, skips remaining code, bypassses normal middleware/routes, till control is given to first error handling middleware (the one with err as first parameter)
});

const createItemSchema = z.object({    // reusable schema to validate objects
   name: z.string().min(1),
   price_cents: z.number().int().nonnegative()
});

app.post("/items", async (req, res, next) => {
   try {
      const body = createItemSchema.parse(req.body);  // validate req.body (req.body is the data as JS object), if invalid -> throw error
      const result = await query(
         "INSERT INTO items (name, price_cents) VALUES ($1, $2) RETURNING id, name, price_cents, created_at", // insert single item
         [body.name, body.price_cents]
      );
      res.status(201).json(result.rows[0]); // return the first row (index 0) from the data returned by Postgres
   } catch (e) {
      if (e?.name === "ZodError") {   // ?. optional chain, if e exists, check its name. If not -> return undefined
         return res.status(422).json({error: "ValidationError", details: e.issues });
      }
      next(e); // passes error down to next error handling middleware if error found wasn't due to Zod validation
   }
});


// error handler, log error to console + send back error response
app.use((err, req, res, next) => {
   console.error(err);
   res.status(500).json({ error: "InternalServerError", message: "Something went wrong" });
});


const port = process.env.PORT || 3000;  // remove hardcoded port if you made a .env file

app.listen(port, () => {
   console.log(`api listening on http://localhost:${port}`)
});