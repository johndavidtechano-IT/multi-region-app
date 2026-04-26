const express = require("express");

const app = express();

app.get("/", (_req, res) => {
  res.type("text/plain").send("Hello from AWS!");
});

const port = Number.parseInt(process.env.PORT, 10) || 8080;

app.listen(port, "0.0.0.0", () => {
  console.log(`Listening on port ${port}`);
});

