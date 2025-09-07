import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "./AppContext";

function genHealthID() {
  const rand = Math.floor(Math.random() * 100000)
    .toString()
    .padStart(5, "0");
  return `HW-2025-${rand}`;
}

function WorkerRegistration() {
  const { t, theme } = useContext(AppContext);
  const nav = useNavigate();

  const [form, setForm] = useState({
    name: "",
    dob: "",
    mobile: "", // New Mobile Number field added
    bloodGroup: "",
    allergies: "",
  });

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();

    const healthID = genHealthID();

    // Clear health metrics on initial registration to load empty metrics in profile
    const emptyMetrics = {
      bp: "",
      sugar: "",
      height: "",
      weight: "",
      lastCheckup: "",
      aiRisk: "",
    };
    localStorage.setItem("worker_metrics", JSON.stringify(emptyMetrics));

    // Navigate to profile page sending form data and healthID
    nav(`/worker/${healthID}`, { state: { ...form, healthID } });
  };

  return (
    <div
      className={`flex justify-center items-center min-h-[70vh] p-4 ${
        theme === "dark" ? "bg-gray-900" : "bg-gray-100"
      }`}
    >
      <form
        onSubmit={handleSubmit}
        className={`w-full max-w-md bg-gradient-to-r from-blue-700 to-indigo-900 rounded-2xl shadow-xl p-8 ${
          theme === "dark" ? "text-white" : "text-black"
        }`}
      >
        <h2 className="text-2xl font-bold mb-6">{t.registerWorker}</h2>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">{t.name}</label>
          <input
            className="w-full p-2 rounded border border-gray-400"
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Enter full name"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">Mobile Number</label>
          <input
            className="w-full p-2 rounded border border-gray-400"
            type="tel"
            name="mobile"
            required
            value={form.mobile}
            onChange={handleChange}
            placeholder="Enter mobile number"
            pattern="[0-9]{10}"
            title="Enter 10 digit mobile number"
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">{t.dob}</label>
          <input
            className="w-full p-2 rounded border border-gray-400"
            type="date"
            name="dob"
            required
            value={form.dob}
            onChange={handleChange}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">{t.bloodGroup}</label>
          <input
            className="w-full p-2 rounded border border-gray-400"
            type="text"
            name="bloodGroup"
            required
            value={form.bloodGroup}
            onChange={handleChange}
            placeholder="A+, O- etc."
          />
        </div>

        <div className="mb-4">
          <label className="block mb-1 font-semibold">{t.allergies}</label>
          <input
            className="w-full p-2 rounded border border-gray-400"
            type="text"
            name="allergies"
            value={form.allergies}
            onChange={handleChange}
            placeholder="e.g. Penicillin"
          />
        </div>

        <button
          className="w-full bg-white text-blue-800 font-bold rounded-xl py-3 mt-4 shadow hover:bg-blue-50 transition"
          type="submit"
        >
          {t.submit}
        </button>
      </form>
    </div>
  );
}

export default WorkerRegistration;
