import React, { useState, useContext } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { AppContext } from "./AppContext";

function UpdateRecordForm() {
  const { theme, t, profileMetrics, updateProfileMetrics } =
    useContext(AppContext);
  const { healthID } = useParams();
  const nav = useNavigate();
  const location = useLocation();

  const [metrics, setMetrics] = useState({
    bp: profileMetrics.bp,
    sugar: profileMetrics.sugar,
    height: profileMetrics.height || "",
    weight: profileMetrics.weight || "",
    lastCheckup: new Date().toISOString().slice(0, 10),
    aiRisk: profileMetrics.aiRisk,
  });

  const handleChange = (e) =>
    setMetrics((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    // Update profile metrics globally
    updateProfileMetrics({
      ...metrics,
      lastCheckup: metrics.lastCheckup || new Date().toISOString().slice(0, 10),
      aiRisk: metrics.aiRisk || "Moderate",
    });
    nav(`/worker/${healthID}`);
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh] p-4 bg-blue-900">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg bg-gradient-to-r from-indigo-900 via-blue-900 to-blue-800 rounded-3xl shadow-2xl p-10 text-white"
      >
        <h2 className="text-3xl font-bold mb-6 text-center border-b border-blue-500 pb-2">
          Doctor Update Record
        </h2>
        <div className="mb-5">
          <label className="block mb-1 font-semibold">Blood Pressure</label>
          <input
            className="w-full p-2 rounded bg-gray-100 text-gray-900 border border-blue-400"
            type="text"
            name="bp"
            required
            value={metrics.bp}
            onChange={handleChange}
            placeholder="e.g. 120/80 mmHg"
          />
        </div>
        <div className="mb-5">
          <label className="block mb-1 font-semibold">Blood Sugar</label>
          <input
            className="w-full p-2 rounded bg-gray-100 text-gray-900 border border-blue-400"
            type="text"
            name="sugar"
            required
            value={metrics.sugar}
            onChange={handleChange}
            placeholder="e.g. 110 mg/dL"
          />
        </div>
        <div className="mb-5">
          <label className="block mb-1 font-semibold">Height (cm)</label>
          <input
            className="w-full p-2 rounded bg-gray-100 text-gray-900 border border-blue-400"
            type="number"
            name="height"
            value={metrics.height}
            onChange={handleChange}
            placeholder="e.g. 170"
          />
        </div>
        <div className="mb-5">
          <label className="block mb-1 font-semibold">Weight (kg)</label>
          <input
            className="w-full p-2 rounded bg-gray-100 text-gray-900 border border-blue-400"
            type="number"
            name="weight"
            value={metrics.weight}
            onChange={handleChange}
            placeholder="e.g. 65"
          />
        </div>
        <button
          className="w-full bg-yellow-400 text-blue-900 font-bold rounded-xl py-3 mt-4 shadow hover:bg-yellow-300 transition"
          type="submit"
        >
          Update & Save
        </button>
      </form>
    </div>
  );
}
export default UpdateRecordForm;
