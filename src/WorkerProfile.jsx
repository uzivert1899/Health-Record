import React, { useContext, useState, useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { AppContext } from "./AppContext";
import { QRCodeSVG } from "qrcode.react";

// Example AI evaluation function (simple logic)
function getAIAlert(metrics) {
  const { bp, sugar, weight, height } = metrics;
  // Simple heuristic: if any metric empty, show "No data"
  if (!bp || !sugar || !weight || !height) return "No health data available.";
  // Check critical values
  const bpAlert = bp.includes("140") || bp.includes("150");
  const sugarVal = parseInt(sugar.split(" ")[0], 10);
  const sugarAlert = sugarVal > 180;
  const weightVal = parseFloat(weight);
  const weightAlert = weightVal > 100 || weightVal < 40;

  if (bpAlert || sugarAlert || weightAlert)
    return "Alert: High risk detected. Seek medical advice immediately.";
  // borderline condition if sugar between 140-180 or weight between 40-50 or 90-100
  if (
    (sugarVal > 140 && sugarVal <= 180) ||
    (weightVal >= 40 && weightVal < 50) ||
    (weightVal > 90 && weightVal <= 100)
  )
    return "Warning: Borderline values detected. Follow-up recommended.";
  return "Your health status is normal. Keep up the good work!";
}

const prescriptionHistory = [
  {
    date: "2025-09-01",
    doctor: { en: "Dr. Sharma", hi: "डॉ. शर्मा", ml: "ഡോ. ശർമ" },
    details: {
      en: "BP meds prescribed",
      hi: "बीपी मेड्स प्रिस्क्रिप्शन",
      ml: "ആർദ്രതാ മരുന്നുകൾ നൽകി",
    },
  },
  {
    date: "2025-08-15",
    doctor: { en: "Dr. Gupta", hi: "डॉ. गुप्ता", ml: "ഡോ. ഗുപ്ത" },
    details: {
      en: "Sugar monitoring",
      hi: "शुगर मॉनिटरिंग",
      ml: "പഞ്ചസാര നിരീക്ഷണം",
    },
  },
];

const statusStyles = {
  normal: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  borderline:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  alert: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

function WorkerProfile() {
  const { t, language, theme, profileMetrics } = useContext(AppContext);
  const { healthID } = useParams();
  const location = useLocation();
  const nav = useNavigate();

  // Use location.state for worker info or fallback
  const worker = location.state || { name: "Ram Kumar", healthID };

  const [qrRef, setQrRef] = useState(null);

  // AI Alert message based on current metrics
  const aiAlertMessage = getAIAlert(profileMetrics);

  // Health Metrics array including Height & Weight
  const healthMetrics = [
    {
      key: "bp",
      label: { en: "Blood Pressure", hi: "रक्तचाप", ml: "രക്തസമ്മർദം" },
      value: profileMetrics.bp || "--",
      status:
        profileMetrics.bp &&
        (profileMetrics.bp.includes("140") || profileMetrics.bp.includes("150"))
          ? "borderline"
          : "normal",
    },
    {
      key: "sugar",
      label: { en: "Blood Sugar", hi: "रक्त शुगर", ml: "രക്തത്തില്‍ പഞ്ചസാരം" },
      value: profileMetrics.sugar || "--",
      status:
        profileMetrics.sugar && parseInt(profileMetrics.sugar, 10) > 126
          ? "borderline"
          : "normal",
    },
    {
      key: "height",
      label: { en: "Height (cm)", hi: "कद (सेमी)", ml: "ഉയരം (സെം)" },
      value: profileMetrics.height || "--",
      status: "normal",
    },
    {
      key: "weight",
      label: { en: "Weight (kg)", hi: "वजन (किग्रा)", ml: "ഭാരം (കിലോ)" },
      value: profileMetrics.weight || "--",
      status: "normal",
    },
    {
      key: "lastCheckup",
      label: { en: "Last Checkup", hi: "अंतिम जांच", ml: "അവസാന പരിശോധന" },
      value: profileMetrics.lastCheckup || "--",
      status: "normal",
    },
    {
      key: "aiRisk",
      label: { en: "AI Risk Score", hi: "एआई जोखिम स्तर", ml: "AI അപകട സൂചിക" },
      value: profileMetrics.aiRisk || "--",
      status: profileMetrics.aiRisk === "Moderate" ? "alert" : "normal",
    },
  ];

  const downloadQR = () => {
    if (!qrRef) return;
    const svg = qrRef;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svg);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = document.createElement("img");
    img.onload = function () {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      const pngUrl = canvas.toDataURL("image/png");
      const dlEl = document.createElement("a");
      dlEl.href = pngUrl;
      dlEl.download = `${worker.healthID || "qr"}.png`;
      dlEl.click();
    };
    img.src = "data:image/svg+xml;base64," + btoa(svgStr);
  };

  return (
    <div
      className={`min-h-screen p-4 max-w-6xl mx-auto bg-gradient-to-b ${
        theme === "dark"
          ? "from-gray-900 via-gray-800 to-gray-900"
          : "from-blue-100 to-white"
      }`}
    >
      <header
        className={`rounded-xl shadow-xl px-8 py-8 mb-8 flex flex-col md:flex-row items-center gap-8 ${
          theme === "dark"
            ? "bg-gradient-to-r from-blue-700 via-blue-900 to-indigo-900 text-white"
            : "bg-gradient-to-r from-blue-400 to-blue-600 text-white"
        }`}
      >
        <div className="flex-1">
          <h2 className="text-2xl font-semibold mb-2">
            {t.welcome}, {worker.name}
          </h2>
          <div className="mb-2">
            {t.healthID}:{" "}
            <span className="font-mono underline">{worker.healthID}</span>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              className="bg-white text-blue-700 px-4 py-2 rounded shadow hover:bg-blue-50 transition font-semibold"
              onClick={downloadQR}
            >
              {t.downloadQR}
            </button>
            <button
              className="bg-blue-700 text-white px-4 py-2 rounded shadow hover:bg-blue-900 transition font-semibold"
              onClick={() => nav(`/worker/${worker.healthID}/update`)}
            >
              {t.scanUpdate}
            </button>
          </div>
        </div>
        <div>
          <QRCodeSVG
            value={`${window.location.origin}/worker/${worker.healthID}`}
            size={150}
            ref={setQrRef}
            bgColor={theme === "dark" ? "#222" : "#fff"}
            fgColor={theme === "dark" ? "#fff" : "#222"}
          />
        </div>
      </header>

      {/* AI Alert message */}
      <section
        className={`mb-6 p-4 rounded-md ${
          theme === "dark"
            ? "bg-yellow-600 text-white"
            : "bg-yellow-400 text-black"
        }`}
      >
        <p className="text-lg font-semibold">{aiAlertMessage}</p>
      </section>

      <section>
        <h3
          className={`text-3xl font-bold mb-4 ${
            theme === "dark" ? "text-white" : "text-black"
          }`}
        >
          {t.healthStats}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {healthMetrics.map(({ key, value, label, status }) => (
            <div
              key={key}
              className={`p-5 rounded-lg shadow-md flex flex-col items-center ${
                theme === "dark"
                  ? "bg-gray-700 text-white"
                  : "bg-white text-black"
              }`}
            >
              <span className="uppercase text-sm font-bold mb-2">
                {label[language] || label.en}
              </span>
              <span className="text-2xl font-bold">{value}</span>
              <span
                className={`mt-2 px-3 py-1 rounded-full font-semibold text-sm ${statusStyles[status]}`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Prescription and Alerts remain same as you had ... */}
      {/* ... */}
    </div>
  );
}

export default WorkerProfile;
