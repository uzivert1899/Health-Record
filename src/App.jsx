import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./AppContext";
import Header from "./Header";
import LandingPage from "./LandingPage";
import WorkerRegistration from "./WorkerRegistration";
import WorkerProfile from "./WorkerProfile";
import GovtDashboard from "./GovtDashboard";
import UpdateRecordForm from "./UpdateRecordForm";

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-gray-900">
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/worker/register" element={<WorkerRegistration />} />
            <Route path="/worker/:healthID" element={<WorkerProfile />} />
            <Route
              path="/worker/:healthID/update"
              element={<UpdateRecordForm />}
            />
            <Route path="/govt-dashboard" element={<GovtDashboard />} />
          </Routes>
        </BrowserRouter>
      </div>
    </AppProvider>
  );
}
export default App;
