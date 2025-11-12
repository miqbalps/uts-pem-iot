import express from "express";
import mqttService from "../services/mqttService.js";
import config from "../config/config.js";

const router = express.Router();

router.post("/relay", async (req, res) => {
  const { status } = req.body;

  if (status !== "ON" && status !== "OFF") {
    return res.status(400).json({ error: "Status harus 'ON' atau 'OFF'" });
  }

  try {
    await mqttService.publish(config.mqtt.topics.relay, status);
    console.log(`🔁 Relay dikontrol: ${status}`);
    res.json({ success: true, message: `Relay ${status}` });
  } catch (err) {
    res.status(500).json({ error: "Gagal mengirim MQTT" });
  }
});

export default router;
