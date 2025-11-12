import mqtt from "mqtt";
import config from "../config/config.js";
import pool from "../db/conn.js";

class MqttService {
  constructor() {
    this.client = null;
    this.config = config.mqtt;
  }

  connect() {
    this.client = mqtt.connect(
      `mqtts://${this.config.host}:${this.config.port}`,
      {
        username: this.config.username,
        password: this.config.password,
        rejectUnauthorized: false,
      }
    );

    this.client.on("connect", () => this.handleConnect());
    this.client.on("message", (topic, message) =>
      this.handleMessage(topic, message)
    );
    this.client.on("error", (err) => console.error("❌ MQTT Error:", err));
  }

  handleConnect() {
    console.log("✅ Terhubung ke HiveMQ Cloud");
    this.client.subscribe(this.config.topics.sensor, (err) => {
      if (err) console.error("❌ Subscribe error:", err);
      else console.log(`📡 Subscribe ke ${this.config.topics.sensor}`);
    });
  }

  async handleMessage(topic, message) {
    if (topic !== this.config.topics.sensor) return;

    try {
      const { temperature, humidity, lux } = JSON.parse(message.toString());
      await pool.execute(
        "INSERT INTO sensor_data (temperature, humidity, lux) VALUES (?, ?, ?)",
        [temperature, humidity, lux]
      );
      console.log("💾 Data sensor disimpan:", { temperature, humidity, lux });
    } catch (err) {
      console.error("❌ Gagal memproses pesan:", err);
    }
  }

  publish(topic, message, options = { qos: 1 }) {
    return new Promise((resolve, reject) => {
      this.client.publish(topic, message, options, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }
}

export default new MqttService();
