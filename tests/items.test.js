const request = require("supertest");
const app = require("../app");
let items = require("../fakeDb");

beforeEach(function () {
  items.push({ name: "popsicle", price: 1.45 });
});

afterEach(function () {
  items.length = 0;
});

describe("GET /items", function () {
  test("Gets all items", async function () {
    const res = await request(app).get("/items");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual([{ name: "popsicle", price: 1.45 }]);
  });
});

describe("POST /items", function () {
  test("Creates a new item", async function () {
    const res = await request(app)
      .post("/items")
      .send({ name: "cheerios", price: 3.4 });

    expect(res.statusCode).toBe(201);
    expect(res.body).toEqual({
      added: { name: "cheerios", price: 3.4 },
    });
  });
});

describe("GET /items/:name", function () {
  test("Gets a single item", async function () {
    const res = await request(app).get("/items/popsicle");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ name: "popsicle", price: 1.45 });
  });

  test("Responds with 404 for invalid item", async function () {
    const res = await request(app).get("/items/not-here");
    expect(res.statusCode).toBe(404);
  });
});

describe("PATCH /items/:name", function () {
  test("Updates an item", async function () {
    const res = await request(app)
      .patch("/items/popsicle")
      .send({ name: "new popsicle", price: 2.45 });

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({
      updated: { name: "new popsicle", price: 2.45 },
    });
  });
});

describe("DELETE /items/:name", function () {
  test("Deletes an item", async function () {
    const res = await request(app).delete("/items/popsicle");
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: "Deleted" });
  });
});
