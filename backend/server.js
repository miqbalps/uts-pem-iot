import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import config from "./config/config.js";
import { testConnection } from "./db/conn.js";
import mqttService from "./services/mqttService.js";
import sensorRoutes from "./routes/sensorRoutes.js";
import chartRoutes from "./routes/chartRoutes.js";
import relayRoutes from "./routes/relayRoutes.js";

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use("/api", sensorRoutes);
app.use("/api", chartRoutes);
app.use("/api", relayRoutes);

// Initialize
const startServer = async () => {
  await testConnection();
  mqttService.connect();

  app.listen(config.server.port, () => {
    console.log(
      `🚀 Backend berjalan di http://localhost:${config.server.port}`
    );
  });
};

startServer().catch((err) => {
  console.error("❌ Gagal start server:", err);
  process.exit(1);
});
