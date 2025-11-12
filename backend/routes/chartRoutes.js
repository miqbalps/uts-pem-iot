import express from "express";
import pool from "../db/conn.js";

const router = express.Router();

const createChartHandler = (field, label, unit) => async (req, res) => {
  try {
    const [results] = await pool.query(
      `SELECT id, ${field} AS value, timestamp FROM sensor_data ORDER BY timestamp ASC LIMIT 10`
    );
    res.json({
      label,
      unit,
      data: results.map((r) => ({
        idx: r.id,
        value: r.value,
        timestamp: r.timestamp,
      })),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

router.get(
  "/chart/temperature",
  createChartHandler("temperature", "Temperature (°C)", "°C")
);
router.get(
  "/chart/humidity",
  createChartHandler("humidity", "Humidity (%)", "%")
);
router.get(
  "/chart/lux",
  createChartHandler("lux", "Light Intensity (Lux)", "Lux")
);

export default router;
