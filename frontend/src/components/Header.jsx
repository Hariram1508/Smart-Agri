import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="app-header">
      <div className="brand">
        <div className="brand-mark">🌾</div>
        <div className="brand-text">
          <h1>உழவன் AI</h1>
          <span>Smart Agriculture System</span>
        </div>
      </div>
      <nav className="app-nav">
        <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
          முகப்பு · Home
        </NavLink>
        {user && (
          <>
            <NavLink to="/crop" className={({ isActive }) => (isActive ? "active" : "")}>
              பயிர் · Crop
            </NavLink>
            <NavLink to="/disease" className={({ isActive }) => (isActive ? "active" : "")}>
              நோய் · Disease
            </NavLink>
            <NavLink to="/history" className={({ isActive }) => (isActive ? "active" : "")}>
              வரலாறு · History
            </NavLink>
          </>
        )}
        {user ? (
          <>
            <span style={{ opacity: 0.85, fontSize: "0.9rem" }}>👤 {user.name}</span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login" className={({ isActive }) => (isActive ? "active" : "")}>
              Login
            </NavLink>
            <NavLink to="/signup" className={({ isActive }) => (isActive ? "active" : "")}>
              Sign Up
            </NavLink>
          </>
        )}
      </nav>
    </header>
  );
}
