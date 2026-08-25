require("dotenv").config();
const express = require("express");
const { errorHandler, notFoundMiddleware } = require("./src/middlewares/errorHandler");

const app = express();
app.use(express.json());

app.get("/test", (req, res) => {
  res.json({ success: true, message: "Server is alive" });
});

app.use(notFoundMiddleware);
app.use(errorHandler);

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
