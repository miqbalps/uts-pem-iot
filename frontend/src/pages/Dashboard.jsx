import React, { useEffect, useState } from "react";
import axios from "axios";
import SensorChart from "../components/SensorChart";
import RelayControl from "../components/RelayControl";

export default function Dashboard() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/sensors");
      setData(res.data);
    } catch (err) {
      console.error("Error fetch data:", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <SensorChart data={data} />
      </div>
      <div className="lg:col-span-1">
        <RelayControl />
      </div>
    </div>
  );
}
