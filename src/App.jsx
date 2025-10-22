import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Jobs from "./pages/Jobs.jsx";
import JobForm from "./pages/JobForm.jsx"; // ✅ import manquant
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import JobDetails from "./pages/JobDetails.jsx";
import JobApply from "./pages/JobApply.jsx";
import DashboardKanban from "./pages/DashboardKanban.jsx";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />

          <main className="max-w-5xl mx-auto mt-6 p-4">
            <Routes>
              {/* Routes publiques */}
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/login" element={<Login />} />
              <Route path="/jobs/:id" element={<JobDetails />} />
              <Route path="/jobs/:id/apply" element={<JobApply />} />
              <Route path="/dashboard/kanban" element={<DashboardKanban />} />

              {/* Routes protégées */}
              <Route
                path="/jobs/new"
                element={
                  <ProtectedRoute>
                    <JobForm />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}
