import request from "supertest";
import "../src/server.js";  // start server
const BASE = "http://localhost:3000";

describe("items api", () => {
    it("health is ok", async () => {
        const res = await request(BASE).get("/health");
        expect(res.status).toBe(200);
        expect(res.body.status).toBe("ok");
    });

    it("lists items", async () => {
        const res = await request(BASE).get("/items?limit=1");
        expect(res.status).toBe(200);
        expect(res.body.data.length).toBeLessThanOrEqual(1);
    });

    it("creates item (validated)", async () => {
        const res = await request(BASE).post("/items").send({ name: "Ruler", price_cents:250 });
        expect(res.status).toBe(201);
        expect(res.body.name).toBe("Ruler");
    });
});