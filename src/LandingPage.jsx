import React, { useContext } from "react";
import { AppContext } from "./AppContext";
import { useNavigate } from "react-router-dom";

function LandingPage() {
  const { theme, t } = useContext(AppContext);
  const nav = useNavigate();

  return (
    <div
      className={`flex flex-col items-center py-24 px-4 min-h-[70vh] ${
        theme === "dark" ? "bg-gray-900" : "bg-blue-50"
      }`}
    >
      <div
        className={`bg-gradient-to-r from-blue-800 via-blue-900 to-indigo-900 p-10 rounded-3xl shadow-xl w-full max-w-2xl flex flex-col items-center mb-8`}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
          {t.welcome}
        </h2>
        <p className="text-lg text-blue-200 mb-8 text-center">
          Digitally manage health records for workers, doctors, and officials
          with state-of-the-art analytics and security.
        </p>
        <div className="space-y-4 w-full">
          <button
            className="w-full bg-white text-blue-800 font-bold rounded-xl py-3 shadow hover:bg-blue-50 transition"
            onClick={() => nav("/worker/register")}
          >
            {t.registerWorker}
          </button>
          <button
            className="w-full bg-blue-600 text-white font-bold rounded-xl py-3 shadow hover:bg-blue-700 transition"
            onClick={() => nav("/govt-dashboard")}
          >
            {t.government}
          </button>
        </div>
      </div>
    </div>
  );
}
export default LandingPage;
