console.log("DB_NAME:", process.env.DB_NAME);
console.log("DB_USER:", process.env.DB_USER);
import express from "express";
import { checkDb } from "./db-connect.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.get("/", async (req, res) => {
  const dbStatus = await checkDb();

  res.json({
    app: "running",
    node_version: process.version,
    database: dbStatus,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});