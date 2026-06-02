import { useState } from "react";
import { useNavigate } from "react-router-dom";
import RoleCard from "../components/RoleCard";
import { useAuth } from "../hooks/useAuth";
import axios from "axios";

const AUTH_URL = "http://localhost:5000/api/auth";

/* ─── tiny shared field ─── */
const Field = ({ label, type = "text", placeholder, value, onChange }) => (
  <div style={{ marginBottom: "16px" }}>
    <label style={styles.label}>{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={styles.input}
      onFocus={(e) => (e.target.style.borderColor = "#7C3AED")}
      onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
    />
  </div>
);

/* ─── main component ─── */
const Auth = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [tab, setTab] = useState("login");
  const [role, setRole] = useState("Patient");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // login form state
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
    role: "Patient",
  });

  // register form state
  const [regData, setRegData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  /* ─── handlers ─── */
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await axios.post(`${AUTH_URL}/login`, loginData);
      login(data.user, data.token);
      // redirect based on role
      if (data.user.role === "Admin") navigate("/admin/dashboard");
      else if (data.user.role === "Doctor") navigate("/doctor/dashboard");
      else navigate("/patient/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    if (regData.password !== regData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      const { data } = await axios.post(`${AUTH_URL}/register`, {
        firstName: regData.firstName,
        lastName: regData.lastName,
        email: regData.email,
        password: regData.password,
        role,
      });
      login(data.user, data.token);
      if (data.user.role === "Admin") navigate("/admin/dashboard");
      else if (data.user.role === "Doctor") navigate("/doctor/dashboard");
      else navigate("/patient/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  /* ─── render ─── */
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* ── LEFT PANEL ── */}
        <div style={styles.leftPanel}>
          <div style={styles.brand}>
            <div style={styles.brandIcon}>
              <svg
                width="20"
                height="20"
                fill="none"
                stroke="#fff"
                strokeWidth="1.8"
                viewBox="0 0 24 24"
              >
                <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" />
                <path d="M12 8v4M10 10h4" />
              </svg>
            </div>
            <span style={styles.brandName}>MediPortal</span>
          </div>

          <h1 style={styles.leftHeadline}>
            Your health,
            <br />
            our priority.
          </h1>
          <p style={styles.leftSub}>
            A unified platform connecting patients, doctors, and staff for
            seamless healthcare management.
          </p>

          <ul style={styles.featureList}>
            {[
              "Book appointments instantly",
              "Access your medical records",
              "Connect with top specialists",
              "Secure & private platform",
            ].map((f) => (
              <li key={f} style={styles.featureItem}>
                <span style={styles.dot} />
                <span style={styles.featureText}>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div style={styles.rightPanel}>
          {/* Tabs */}
          <div style={styles.tabs}>
            {["login", "register"].map((t) => (
              <button
                key={t}
                onClick={() => {
                  setTab(t);
                  setError("");
                }}
                style={{
                  ...styles.tab,
                  ...(tab === t ? styles.tabActive : {}),
                }}
              >
                {t === "login" ? "Sign in" : "Create account"}
                {tab === t && <span style={styles.tabUnderline} />}
              </button>
            ))}
          </div>

          {/* Error banner */}
          {error && <div style={styles.errorBanner}>{error}</div>}

          {/* ── LOGIN FORM ── */}
          {tab === "login" && (
            <form onSubmit={handleLogin}>
              <h2 style={styles.formTitle}>Welcome back</h2>
              <p style={styles.formSub}>Sign in to your MediPortal account</p>

              <Field
                label="Email address"
                type="email"
                placeholder="you@example.com"
                value={loginData.email}
                onChange={(e) =>
                  setLoginData({ ...loginData, email: e.target.value })
                }
              />

              <div style={{ marginBottom: "4px" }}>
                <Field
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({ ...loginData, password: e.target.value })
                  }
                />
              </div>
              <button type="button" style={styles.forgotBtn}>
                Forgot password?
              </button>

              <div style={{ marginBottom: "20px", marginTop: "16px" }}>
                <label style={styles.label}>Sign in as</label>
                <select
                  style={styles.input}
                  value={loginData.role}
                  onChange={(e) =>
                    setLoginData({ ...loginData, role: e.target.value })
                  }
                >
                  <option>Patient</option>
                  <option>Doctor</option>
                  <option>Admin</option>
                </select>
              </div>

              <button
                type="submit"
                style={styles.btnPrimary}
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>
          )}

          {/* ── REGISTER FORM ── */}
          {tab === "register" && (
            <form onSubmit={handleRegister}>
              <h2 style={styles.formTitle}>Create account</h2>
              <p style={styles.formSub}>Choose your role to get started</p>

              {/* Role selector */}
              <div style={styles.roleGrid}>
                {["Patient", "Doctor", "Admin"].map((r) => (
                  <RoleCard
                    key={r}
                    role={r}
                    selected={role === r}
                    onSelect={setRole}
                  />
                ))}
              </div>

              <div style={styles.row2}>
                <Field
                  label="First name"
                  placeholder="John"
                  value={regData.firstName}
                  onChange={(e) =>
                    setRegData({ ...regData, firstName: e.target.value })
                  }
                />
                <Field
                  label="Last name"
                  placeholder="Doe"
                  value={regData.lastName}
                  onChange={(e) =>
                    setRegData({ ...regData, lastName: e.target.value })
                  }
                />
              </div>

              <Field
                label="Email address"
                type="email"
                placeholder="you@example.com"
                value={regData.email}
                onChange={(e) =>
                  setRegData({ ...regData, email: e.target.value })
                }
              />

              <div style={styles.row2}>
                <Field
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={regData.password}
                  onChange={(e) =>
                    setRegData({ ...regData, password: e.target.value })
                  }
                />
                <Field
                  label="Confirm password"
                  type="password"
                  placeholder="••••••••"
                  value={regData.confirmPassword}
                  onChange={(e) =>
                    setRegData({ ...regData, confirmPassword: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                style={styles.btnPrimary}
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create account"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

/* ─── styles ─── */
const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f5f3ff",
    padding: "24px",
    fontFamily: "'DM Sans', sans-serif",
  },
  card: {
    display: "flex",
    width: "100%",
    maxWidth: "900px",
    minHeight: "580px",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(91,33,182,0.12)",
  },
  leftPanel: {
    flex: 1,
    background: "#2D1B69",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "48px 40px",
    position: "relative",
    overflow: "hidden",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "44px",
  },
  brandIcon: {
    width: "38px",
    height: "38px",
    background: "rgba(255,255,255,0.15)",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    color: "#fff",
    fontSize: "17px",
    fontWeight: "500",
    letterSpacing: "0.3px",
  },
  leftHeadline: {
    color: "#fff",
    fontSize: "28px",
    fontWeight: "500",
    lineHeight: "1.35",
    marginBottom: "14px",
    fontFamily: "'Playfair Display', serif",
  },
  leftSub: {
    color: "rgba(255,255,255,0.65)",
    fontSize: "14px",
    lineHeight: "1.7",
    fontWeight: "300",
  },
  featureList: {
    marginTop: "32px",
    listStyle: "none",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  featureItem: { display: "flex", alignItems: "center", gap: "10px" },
  dot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#A78BFA",
    flexShrink: 0,
  },
  featureText: {
    color: "rgba(255,255,255,0.75)",
    fontSize: "13px",
    fontWeight: "300",
  },
  rightPanel: {
    flex: 1.1,
    background: "#fff",
    display: "flex",
    flexDirection: "column",
    padding: "40px 44px",
    overflowY: "auto",
  },
  tabs: {
    display: "flex",
    borderBottom: "0.5px solid #e5e7eb",
    marginBottom: "28px",
  },
  tab: {
    position: "relative",
    fontSize: "14px",
    fontWeight: "400",
    color: "#9ca3af",
    padding: "0 0 12px",
    cursor: "pointer",
    border: "none",
    background: "none",
    marginRight: "28px",
    fontFamily: "'DM Sans', sans-serif",
  },
  tabActive: { color: "#5B21B6", fontWeight: "500" },
  tabUnderline: {
    position: "absolute",
    bottom: "-0.5px",
    left: 0,
    right: 0,
    height: "2px",
    background: "#5B21B6",
    borderRadius: "2px 2px 0 0",
    display: "block",
  },
  formTitle: {
    fontSize: "22px",
    fontWeight: "500",
    color: "#111827",
    marginBottom: "4px",
    fontFamily: "'Playfair Display', serif",
  },
  formSub: {
    fontSize: "13px",
    color: "#9ca3af",
    marginBottom: "24px",
    fontWeight: "300",
  },
  label: {
    display: "block",
    fontSize: "11px",
    fontWeight: "500",
    color: "#9ca3af",
    marginBottom: "6px",
    letterSpacing: "0.5px",
    textTransform: "uppercase",
  },
  input: {
    width: "100%",
    height: "42px",
    border: "0.5px solid #e5e7eb",
    borderRadius: "8px",
    padding: "0 14px",
    fontSize: "14px",
    background: "#fafafa",
    color: "#111827",
    outline: "none",
    fontFamily: "'DM Sans', sans-serif",
    transition: "border-color 0.2s",
  },
  row2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" },
  roleGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "10px",
    marginBottom: "20px",
  },
  btnPrimary: {
    width: "100%",
    height: "44px",
    background: "#5B21B6",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    letterSpacing: "0.3px",
    marginTop: "6px",
    fontFamily: "'DM Sans', sans-serif",
    transition: "background 0.2s",
  },
  forgotBtn: {
    background: "none",
    border: "none",
    color: "#7C3AED",
    fontSize: "12px",
    cursor: "pointer",
    padding: "0",
    fontFamily: "'DM Sans', sans-serif",
    display: "block",
    textAlign: "right",
    width: "100%",
    marginTop: "-10px",
    marginBottom: "16px",
  },
  errorBanner: {
    background: "#fef2f2",
    border: "0.5px solid #fecaca",
    borderRadius: "8px",
    padding: "10px 14px",
    fontSize: "13px",
    color: "#dc2626",
    marginBottom: "16px",
  },
};

export default Auth;
