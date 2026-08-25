const express = require("express");
const { errorHandler, notFoundMiddleware } = require("./middlewares/errorHandler");

const app = express();
app.use(express.json());

app.get("/test", (req, res) => {
  res.json({ success: true, message: "Server is alive" });
});

app.use(notFoundMiddleware);

app.use(errorHandler);

module.exports = app;
