const express = require("express");
const ExpressError = require("../errors");
const items = require("../fakeDb");

const router = new express.Router();

/** GET /items
 * Returns list of items
 */
router.get("/", function (req, res) {
  return res.json(items);
});

/** POST /items
 * Adds new item {name, price}
 */
router.post("/", function (req, res, next) {
  const { name, price } = req.body;

  if (!name || !price) {
    throw new ExpressError("Name and price required", 400);
  }

  const newItem = { name, price };
  items.push(newItem);

  return res.status(201).json({ added: newItem });
});

/** GET /items/:name
 * Returns a single item
 */
router.get("/:name", function (req, res, next) {
  const item = items.find(i => i.name === req.params.name);

  if (!item) {
    throw new ExpressError("Item not found", 404);
  }

  return res.json(item);
});

/** PATCH /items/:name
 * Updates item name and/or price
 */
router.patch("/:name", function (req, res, next) {
  const item = items.find(i => i.name === req.params.name);

  if (!item) {
    throw new ExpressError("Item not found", 404);
  }

  if (req.body.name !== undefined) {
    item.name = req.body.name;
  }

  if (req.body.price !== undefined) {
    item.price = req.body.price;
  }

  return res.json({ updated: item });
});

/** DELETE /items/:name
 * Deletes an item
 */
router.delete("/:name", function (req, res, next) {
  const index = items.findIndex(i => i.name === req.params.name);

  if (index === -1) {
    throw new ExpressError("Item not found", 404);
  }

  items.splice(index, 1);
  return res.json({ message: "Deleted" });
});

module.exports = router;
