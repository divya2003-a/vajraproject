import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { useEffect, useState } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function WorkGraph() {

  const [isMobile, setIsMobile] = useState(window.innerWidth < 600);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth < 600);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const data = {
    labels: [
      "Neonatal intensive care unit",
      "Radiology",
      "Nursing Department",
      "Trauma and Emergency care",
      "Oncology"
    ],
    datasets: [
      {
        label: "Open",
        data: [20, 6, 10, 6, 2],
        backgroundColor: "#0a2845ff",
        stack: "total"
      },
      {
        label: "Closed",
        data: [7, 8, 9, 4, 3],
        backgroundColor: "#dbeeff",
        stack: "total"
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: isMobile ? "x" : "y",

    scales: {
      x: {
        stacked: true,
        beginAtZero: true,
        max: 30,
        ticks: { stepSize: 5 },
        grid: { display: true }
      },
      y: {
        stacked: true,
        grid: { display: false }
      }
    },

    plugins: {
      legend: {
        position: "top"
      },

      // ✅ SAFE datalabels usage
      datalabels: {
        anchor: "center",
        align: "center",
        color: "#000",
        font: {
          size: 11,
          weight: "bold"
        }
      }
    }
  };

  return (
     <div className="chart-card" style={{height:"320px", background:"white", borderRadius:"20px", marginBottom:"30px"}}>
    
          <h4>Work order Reported - 12</h4>

      <div className="chart-container" style={{height:"300px", background:"white", borderRadius:"20px"}}>
        <Bar
          data={data}
          options={options}
          plugins={[ChartDataLabels]}
        />
      </div>
    </div>
  );
}