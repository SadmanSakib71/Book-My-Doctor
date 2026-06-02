import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./hooks/useAuth";
import Auth from "./pages/Auth";

/* ── Protected Route: redirect to /auth if not logged in ── */
const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  if (allowedRoles && !allowedRoles.includes(user.role))
    return <Navigate to="/auth" replace />;
  return children;
};

/* ── Placeholder dashboards (replace with real pages later) ── */
const PatientDashboard = () => (
  <h2 style={{ padding: 40 }}>🩺 Patient Dashboard — coming soon</h2>
);
const DoctorDashboard = () => (
  <h2 style={{ padding: 40 }}>👨‍⚕️ Doctor Dashboard — coming soon</h2>
);
const AdminDashboard = () => (
  <h2 style={{ padding: 40 }}>🛡️ Admin Dashboard — coming soon</h2>
);

const App = () => (
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/auth" element={<Auth />} />
        <Route path="/" element={<Navigate to="/auth" replace />} />

        {/* Protected */}
        <Route
          path="/patient/dashboard"
          element={
            <ProtectedRoute allowedRoles={["Patient"]}>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/dashboard"
          element={
            <ProtectedRoute allowedRoles={["Doctor"]}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  </AuthProvider>
);

export default App;
