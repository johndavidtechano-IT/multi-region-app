const express = require("express");

const app = express();

const region = process.env.AWS_REGION || "local";

app.get("/", (_req, res) => {
  res.type("text/plain").send(`Hello from ${region}!`);
});

const port = Number.parseInt(process.env.PORT, 10) || 8080;

app.listen(port, "0.0.0.0", () => {
  console.log(`Region: ${region}`);
  console.log(`Listening on port ${port}`);
});

