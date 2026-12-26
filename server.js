require("dotenv").config();
const express = require("express");
const { MongoClient } = require("mongodb");
const path = require("path");

const app = express();
const client = new MongoClient(process.env.MONGODB_URI);

async function start() {
  await client.connect();
  const projects = client.db("myPortfolio").collection("projects");

  await projects.updateOne(
    { title: "Sound Wave" },
    { $set: { description: "College mini-project." } },
    { upsert: true }
  );

  app.get("/api/projects", async (req, res) => {
    res.json(await projects.find({}).toArray());
  });

  for (const file of ["index.html", "style.css", "script.js"]) {
    app.get("/" + file, (req, res) =>
      res.sendFile(path.join(__dirname, file))
    );
  }
  app.get("/", (req, res) =>
    res.sendFile(path.join(__dirname, "index.html"))
  );

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Portfolio running on port ${PORT}`);
});
}

start().catch(error => console.error("Startup failed:", error.message));
