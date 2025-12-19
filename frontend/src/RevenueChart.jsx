import { Line } from "react-chartjs-2";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function RevenueChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/dashboard/revenue")
      .then(res => setData(res.data));
  }, []);

  return (
    <Line
      data={{
        labels: data.map(d => d._id),
        datasets: [
          {
            data: data.map(d => d.total),
            borderColor: "#0f766e",
            backgroundColor: "rgba(15,118,110,0.15)",
            tension: 0.4,
            fill: true,
            pointRadius: 0
          }
        ]
      }}
      options={{
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: { grid: { color: "#eee" } }
        }
      }}
    />
  );
}
