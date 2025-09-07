import React, { useContext, useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react"; // npm install qrcode.react
import { AppContext } from "./AppContext";

export default function WorkerDashboard() {
  const { t } = useContext(AppContext);
  const { healthID } = useParams();
  const location = useLocation();
  // In real app, fetch from API using healthID. Here, get initial details from location (if redirected).
  const [worker, setWorker] = useState(
    location.state || {
      name: "",
      bloodGroup: "",
      allergies: "",
      healthID,
    }
  );
  const [metrics, setMetrics] = useState({
    bp: "",
    sugar: "",
    weight: "",
  });
  const [saved, setSaved] = useState(false);

  // Handle QR Download
  const handleDownloadQR = () => {
    const canvas = document.getElementById("worker-qr");
    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `health-id-${worker.healthID}-qr.png`;
    link.click();
  };

  const handleChange = (e) => {
    setSaved(false);
    setMetrics((m) => ({ ...m, [e.target.name]: e.target.value }));
  };

  const handleSave = () => {
    // API call can be used here
    setSaved(true);
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white dark:bg-gray-800 rounded-xl shadow-xl p-8 space-y-4">
      <h2 className="text-2xl font-bold mb-2">
        {t.healthStats}: {worker.name}
      </h2>
      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="text-center md:w-1/3">
          <span className="block font-mono text-lg">
            {t.healthID}: <b>{healthID}</b>
          </span>
          <QRCodeCanvas
            id="worker-qr"
            value={`${window.location.origin}/worker/${healthID}`}
            size={150}
            bgColor={
              window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "#1f2937"
                : "#fff"
            }
            fgColor={
              window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "#fff"
                : "#000"
            }
            includeMargin={true}
          />
          <button
            className="block mt-2 px-4 py-2 rounded bg-blue-600 text-white font-semibold shadow hover:bg-blue-700"
            onClick={handleDownloadQR}
          >
            {t.downloadQR}
          </button>
        </div>
        <div className="md:w-2/3 space-y-1 text-sm">
          <p>
            <b>{t.name}:</b> {worker.name}
          </p>
          <p>
            <b>{t.bloodGroup}:</b> {worker.bloodGroup}
          </p>
          <p>
            <b>{t.allergies}:</b> {worker.allergies}
          </p>
        </div>
      </div>

      {/* Health metrics form */}
      <form className="mt-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input
            name="bp"
            placeholder={t.bp}
            value={metrics.bp}
            onChange={handleChange}
            className="p-3 rounded border bg-gray-50 dark:bg-gray-700"
          />
          <input
            name="sugar"
            placeholder={t.sugar}
            value={metrics.sugar}
            onChange={handleChange}
            className="p-3 rounded border bg-gray-50 dark:bg-gray-700"
          />
          <input
            name="weight"
            placeholder={t.weight}
            value={metrics.weight}
            onChange={handleChange}
            className="p-3 rounded border bg-gray-50 dark:bg-gray-700"
          />
        </div>
        <button
          type="button"
          className="w-full bg-green-600 hover:bg-green-700 text-white p-3 rounded-xl font-semibold"
          onClick={handleSave}
        >
          {t.save}
        </button>
        {saved && (
          <p className="text-green-600 mt-2 text-center">{t.success}</p>
        )}
      </form>
    </div>
  );
}
