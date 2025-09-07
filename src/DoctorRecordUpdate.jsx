import React, { useState } from "react";

export default function DoctorRecordUpdate() {
  const [healthID, setHealthID] = useState("");
  const [workerData, setWorkerData] = useState(null);
  const [form, setForm] = useState({
    bp: "",
    sugar: "",
    weight: "",
    prescription: "",
  });
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleLoad = async () => {
    if (!healthID) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/worker/${healthID}`);
      if (res.ok) {
        const data = await res.json();
        setWorkerData(data);
        setForm({
          bp: data.bloodPressure || "",
          sugar: data.bloodSugar || "",
          weight: data.weight || "",
          prescription: data.prescription || "",
        });
        setMessage(null);
      } else {
        setMessage("Worker not found");
        setWorkerData(null);
        setForm({ bp: "", sugar: "", weight: "", prescription: "" });
      }
    } catch {
      setMessage("Error fetching data");
    }
    setLoading(false);
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch(`/api/worker/${healthID}/update`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setMessage("Update successful!");
      } else {
        setMessage("Update failed");
      }
    } catch {
      setMessage("Update failed");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow mt-10 space-y-6">
      <h2 className="text-2xl font-semibold">Doctor Record Update</h2>

      <div className="flex space-x-2">
        <input
          type="text"
          placeholder="Enter or scan Worker Health ID"
          value={healthID}
          onChange={(e) => setHealthID(e.target.value)}
          className="flex-grow border rounded p-3"
        />
        <button
          onClick={handleLoad}
          className="bg-blue-600 text-white px-4 rounded hover:bg-blue-700"
        >
          Load
        </button>
      </div>

      {loading && <p>Loading...</p>}

      {workerData && (
        <>
          <div>
            <label className="block mb-1 font-semibold">Blood Pressure</label>
            <input
              name="bp"
              value={form.bp}
              onChange={handleChange}
              className="w-full p-3 border rounded"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Blood Sugar</label>
            <input
              name="sugar"
              value={form.sugar}
              onChange={handleChange}
              className="w-full p-3 border rounded"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Weight</label>
            <input
              name="weight"
              value={form.weight}
              onChange={handleChange}
              className="w-full p-3 border rounded"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Prescription</label>
            <textarea
              name="prescription"
              value={form.prescription}
              onChange={handleChange}
              className="w-full p-3 border rounded"
            />
          </div>

          <button
            onClick={handleSave}
            className="bg-green-600 text-white p-3 rounded w-full hover:bg-green-700 font-semibold mt-4"
          >
            Save
          </button>
        </>
      )}

      {message && (
        <p className="text-center mt-4 text-blue-600 font-semibold">
          {message}
        </p>
      )}
    </div>
  );
}
