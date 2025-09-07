import React, { useContext } from "react";
import { AppContext } from "./AppContext";
import { Pie, Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
} from "chart.js";

// Register chart components
ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement
);

function GovtDashboard() {
  const { theme } = useContext(AppContext);

  // Demo: Kerala stats snapshot 2025
  const bpPrevalence = 43; // %
  const diabetesPrevalence = 19.4; // %
  const obesityPrevalence = 7.3; // %
  const overweightPrevalence = 13.9; // %

  const deathDistribution = {
    labels: [
      "Cardiovascular",
      "Endocrine/Nutrition",
      "Cancer",
      "Respiratory",
      "Others",
    ],
    datasets: [
      {
        label: "Death % by cause",
        data: [26.4, 18.7, 15.5, 13, 26.4],
        backgroundColor: [
          "#3490dc",
          "#a78bfa",
          "#22d3ee",
          "#f59e42",
          "#6366f1",
        ],
      },
    ],
  };

  const bpChart = {
    labels: ["Hypertensive", "Normotensive", "Prehypertensive"],
    datasets: [
      {
        label: "Blood Pressure (population %)",
        data: [43, 42, 15],
        backgroundColor: ["#fb7185", "#34d399", "#fcd34d"],
      },
    ],
  };

  const diabetesTrend = {
    labels: ["2011", "2015", "2020", "2025"],
    datasets: [
      {
        label: "Diabetes Prevalence (%)",
        data: [14, 15.7, 17, 19.4],
        fill: false,
        borderColor: "#f472b6",
        backgroundColor: "#f472b6",
      },
    ],
  };

  const awareness = [
    "Eat a healthy diet rich in fruits, vegetables, and whole grains.",
    "Be physically active for at least 30 minutes most days.",
    "Limit salt and sugar intake.",
    "Maintain a healthy body weight and check BMI regularly.",
    "Regularly monitor blood pressure and blood sugar.",
    "Don't smoke and limit alcohol.",
    "Practice good hand hygiene to prevent infections.",
    "Get periodic health checkups, especially if at risk.",
    "Wear masks during outbreaks and avoid crowds if ill.",
    "Stay informed: Follow updates from official health sources.",
  ];

  return (
    <div
      className={`py-10 px-4 min-h-[80vh] ${
        theme === "dark" ? "bg-gray-900" : "bg-blue-50"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-r from-indigo-800 to-blue-900 p-8 rounded-3xl shadow-xl mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Kerala State Health Statistics 2025
          </h2>
          <p className="text-blue-200 mb-4">
            Kerala remains a health leader in India, but faces rising lifestyle
            diseases and new challenges in public health.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-12">
            <div className="bg-white rounded-xl p-4 shadow">
              <Pie data={deathDistribution} />
              <p className="text-center mt-2 font-semibold text-blue-800">
                2025: Causes of Death Distribution (%)
              </p>
            </div>
            <div className="bg-white rounded-xl p-4 shadow">
              <Bar data={bpChart} />
              <p className="text-center mt-2 font-semibold text-blue-800">
                Prevalence of Hypertension in Adults
              </p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 mb-8 shadow">
            <Line data={diabetesTrend} />
            <p className="text-center mt-2 font-semibold text-blue-800">
              Diabetes Prevalence Trend (2011-2025)
            </p>
          </div>
          <div className="bg-blue-100 p-6 rounded-xl shadow">
            <h3 className="text-2xl font-bold text-blue-900 mb-2">
              General Health Awareness Tips
            </h3>
            <ul className="list-disc px-6 space-y-2 text-blue-900 text-lg">
              {awareness.map((tip, idx) => (
                <li key={idx}>{tip}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GovtDashboard;
