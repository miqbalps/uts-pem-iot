import express from "express";
import pool from "../db/conn.js";

const router = express.Router();

router.get("/sensors", async (req, res) => {
  try {
    const [results] = await pool.query(
      "SELECT * FROM sensor_data ORDER BY timestamp DESC LIMIT 50"
    );
    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/sensors/summary", async (req, res) => {
  const sql = "SELECT * FROM sensor_data ORDER BY timestamp ASC";

  try {
    const [results] = await pool.query(sql);

    if (results.length === 0) {
      return res.json({
        suhumax: null,
        suhumin: null,
        suhurata: null,
        nilai_suhu_max_humid_max: [],
        month_year_max: [],
      });
    }

    const suhuList = results.map((r) => r.temperature);
    const humidList = results.map((r) => r.humidity);

    const suhumax = Math.max(...suhuList);
    const suhumin = Math.min(...suhuList);
    const suhurata = parseFloat(
      (suhuList.reduce((a, b) => a + b, 0) / suhuList.length).toFixed(2)
    );

    const maxHumid = Math.max(...humidList);
    const nilai_suhu_max_humid_max = results
      .filter((r) => r.temperature === suhumax && r.humidity === maxHumid)
      .map((r) => ({
        idx: r.id,
        suhun: r.temperature,
        humid: r.humidity,
        kecerahan: r.lux,
        timestamp: r.timestamp,
      }));

    const month_year_max = nilai_suhu_max_humid_max.map((r) => {
      const date = new Date(r.timestamp);
      return {
        month_year: `${date.getMonth() + 1}-${date.getFullYear()}`,
      };
    });

    res.json({
      suhumax,
      suhumin,
      suhurata,
      nilai_suhu_max_humid_max,
      month_year_max,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
