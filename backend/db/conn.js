import mysql from "mysql2/promise";
import config from "../config/config.js";

const pool = mysql.createPool(config.db);

export const testConnection = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("✅ Terhubung ke MySQL");
  } catch (err) {
    console.error("❌ Gagal konek ke database:", err);
    process.exit(1);
  }
};

export default pool;
