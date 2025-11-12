export default {
  mqtt: {
    host:
      process.env.MQTT_HOST ||
      "df4b0b2cd73046df9d3a71929b78f42f.s1.eu.hivemq.cloud",
    port: parseInt(process.env.MQTT_PORT) || 8883,
    username: process.env.MQTT_USER || "acerbiru",
    password: process.env.MQTT_PASS || "Biru1234",
    topics: {
      sensor: "esp32/sensors",
      relay: "esp32/relay/control",
    },
  },
  db: {
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "",
    database: process.env.DB_NAME || "sensor_db",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  },
  server: {
    port: parseInt(process.env.PORT) || 3000,
  },
};
