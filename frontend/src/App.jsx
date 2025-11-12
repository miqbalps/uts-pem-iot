import { useEffect, useState } from "react";
import axios from "axios";
import SensorChart from "./components/SensorChart";
import RelayControl from "./components/RelayControl";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:3000";
const MAX_POINTS = Number(import.meta.env.VITE_MAX_POINTS || 10);

export default function App() {
  const [tempChart, setTempChart] = useState({ label: "Suhu (°C)", data: [] });
  const [humidChart, setHumidChart] = useState({
    label: "Kelembapan (%)",
    data: [],
  });
  const [luxChart, setLuxChart] = useState({
    label: "Intensitas Cahaya (Lux)",
    data: [],
  });
  const [summary, setSummary] = useState({
    suhumax: null,
    suhumin: null,
    suhurata: null,
  });

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 5000); // refresh tiap 5 detik
    return () => clearInterval(interval);
  }, []);

  const fetchAll = async () => {
    try {
      const [t, h, l, s] = await Promise.all([
        axios.get(`${API_BASE}/api/chart/temperature`),
        axios.get(`${API_BASE}/api/chart/humidity`),
        axios.get(`${API_BASE}/api/chart/lux`),
        axios.get(`${API_BASE}/api/sensors/summary`),
      ]);
      setTempChart({
        label: t.data.label ?? "Suhu (°C)",
        data: (t.data.data ?? []).slice(-MAX_POINTS),
      });
      setHumidChart({
        label: h.data.label ?? "Kelembapan (%)",
        data: (h.data.data ?? []).slice(-MAX_POINTS),
      });
      setLuxChart({
        label: l.data.label ?? "Intensitas Cahaya (Lux)",
        data: (l.data.data ?? []).slice(-MAX_POINTS),
      });
      setSummary({
        suhumax: s.data.suhumax,
        suhumin: s.data.suhumin,
        suhurata: s.data.suhurata,
      });
    } catch (err) {
      console.error("Gagal mengambil data:", err);
    }
  };

  return (
    <div className="min-h-screen w-screen bg-bg p-6">
      <h1 className="text-3xl font-bold text-primary mb-6 text-center">
        Dashboard Monitoring Sensor
      </h1>

      {/* Ringkasan */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        <div className="rounded-lg p-4 bg-white shadow">
          <div className="text-sm text-gray-500">Suhu Maks</div>
          <div className="text-2xl font-semibold">
            {summary.suhumax ?? "-"} {summary.suhumax != null ? "°C" : ""}
          </div>
        </div>
        <div className="rounded-lg p-4 bg-white shadow">
          <div className="text-sm text-gray-500">Suhu Min</div>
          <div className="text-2xl font-semibold">
            {summary.suhumin ?? "-"} {summary.suhumin != null ? "°C" : ""}
          </div>
        </div>
        <div className="rounded-lg p-4 bg-white shadow">
          <div className="text-sm text-gray-500">Rata-rata Suhu</div>
          <div className="text-2xl font-semibold">
            {summary.suhurata ?? "-"} {summary.suhurata != null ? "°C" : ""}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <SensorChart
          title={tempChart.label}
          data={tempChart.data}
          color="#f97316"
        />
        <SensorChart
          title={humidChart.label}
          data={humidChart.data}
          color="#3b82f6"
        />
        <SensorChart
          title={luxChart.label}
          data={luxChart.data}
          color="#eab308"
        />
      </div>

      {/* Kontrol Relay */}
      <div className="max-w-md mx-auto">
        <RelayControl apiBase={API_BASE} />
      </div>
    </div>
  );
}
