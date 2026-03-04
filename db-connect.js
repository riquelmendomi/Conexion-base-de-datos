import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

export const checkDb = async () => {
  const start = Date.now();

  try {
    await pool.query("SELECT 1");

    return {
      ok: true,
      latency_ms: Date.now() - start,
    };
  } catch (error) {
    return {
      ok: false,
      error: error.message,
    };
  }
};