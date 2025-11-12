import { useState } from "react";
import axios from "axios";
import { FaLightbulb } from "react-icons/fa";

export default function RelayControl() {
  const [status, setStatus] = useState("OFF");
  const [loading, setLoading] = useState(false);

  const toggleRelay = async () => {
    const newStatus = status === "ON" ? "OFF" : "ON";
    setLoading(true);
    try {
      await axios.post("http://localhost:3000/api/relay", {
        status: newStatus,
      });
      setStatus(newStatus);
    } catch (err) {
      console.error("Error sending relay control:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center justify-center">
      <h2 className="text-xl font-semibold mb-3 text-gray-700">
        Relay Control
      </h2>
      <FaLightbulb
        size={80}
        className={`mb-4 transition-all ${
          status === "ON" ? "text-yellow-400 drop-shadow-lg" : "text-gray-300"
        }`}
      />
      <button
        onClick={toggleRelay}
        disabled={loading}
        className={`px-6 py-2 rounded-lg text-white font-semibold ${
          status === "ON"
            ? "bg-red-500 hover:bg-red-600"
            : "bg-green-500 hover:bg-green-600"
        } ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
      >
        {loading ? "Processing..." : status === "ON" ? "Turn OFF" : "Turn ON"}
      </button>
    </div>
  );
}
