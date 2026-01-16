const express = require("express");
const itemsRoutes = require("./routes/items");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/items", itemsRoutes);

// 404 handler
app.use(function (req, res, next) {
  return res.status(404).json({ error: "Not Found" });
});

// Generic error handler
app.use(function (err, req, res, next) {
  const status = err.status || 500;
  const message = err.message;

  return res.status(status).json({
    error: { message, status },
  });
});

module.exports = app;
