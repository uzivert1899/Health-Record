import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DoctorLogin() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Replace with real API call for authentication
    if (form.username === "doctor" && form.password === "password") {
      // On success, navigate to doctor worker lookup page
      navigate("/doctor-record-update");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="max-w-sm mx-auto p-6 bg-white rounded shadow mt-20">
      <h2 className="text-2xl font-semibold mb-6 text-center">Doctor Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
          className="w-full p-3 border rounded"
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          className="w-full p-3 border rounded"
        />
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700 font-semibold"
        >
          Login
        </button>
      </form>
    </div>
  );
}
