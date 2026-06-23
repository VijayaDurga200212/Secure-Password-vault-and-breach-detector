import { useEffect, useState } from "react";
import axios from "axios";

import Vault from "./Vault";
import StrengthChecker from "./StrengthChecker";
import BreachDetector from "./BreachDetector";
import PasswordGenerator from "./PasswordGenerator";
import PasswordExpiry from "./ExpiryAlert";

export default function Dashboard() {
  const name = localStorage.getItem("name");
  const userId = localStorage.getItem("userId");

  const [activePage, setActivePage] = useState("home");
  const [expiryCount, setExpiryCount] = useState(0);
  const [breachCount, setBreachCount] = useState(0);

  /* ================= LOAD ALERT COUNTS ================= */
  useEffect(() => {
    const loadAlerts = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5000/api/vault/view",
          { userId }
        );

        const today = Date.now();

        const expiring = res.data.filter((v) => {
          const ref = new Date(v.updatedAt || v.createdAt);
          const diffDays =
            (today - ref.getTime()) / (1000 * 60 * 60 * 24);
          return 90 - diffDays <= 10;
        });

        const breached = res.data.filter((v) => v.isBreached);

        setExpiryCount(expiring.length);
        setBreachCount(breached.length);
      } catch (err) {
        console.error(err);
      }
    };

    loadAlerts();
  }, [userId]);

  /* ================= PAGE RENDER ================= */
  const renderContent = () => {
    switch (activePage) {
      case "vault":
        return <Vault />;
      case "strength":
        return <StrengthChecker />;
      case "breach":
        return <BreachDetector />;
      case "generator":
        return <PasswordGenerator />;
      case "expiry":
        return <PasswordExpiry />;
      default:
        return (
          <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Welcome, {name} 👋</h2>
            <p>Select a feature from the sidebar</p>
          </div>
        );
    }
  };

  /* ================= LOGOUT ================= */
  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="dashboard-container">
      <aside className="sidebar">
        <h2>Secure Vault</h2>

        <button onClick={() => setActivePage("vault")} style={{ position: "relative" }}>
          Vault
          {breachCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-5px",
                right: "-5px",
                background: "red",
                color: "#fff",
                borderRadius: "50%",
                padding: "2px 7px",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {breachCount}
            </span>
          )}
        </button>

        <button onClick={() => setActivePage("strength")}>
          Strength Checker
        </button>

        <button onClick={() => setActivePage("breach")}>
          Breach Detection
        </button>

        <button onClick={() => setActivePage("generator")}>
          Password Generator
        </button>

        <button
          onClick={() => setActivePage("expiry")}
          style={{ position: "relative" }}
        >
          Expiry Alerts
          {expiryCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-5px",
                right: "-5px",
                background: "orange",
                color: "#fff",
                borderRadius: "50%",
                padding: "2px 7px",
                fontSize: "12px",
                fontWeight: "bold",
              }}
            >
              {expiryCount}
            </span>
          )}
        </button>

        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </aside>

      <main className="main-content">{renderContent()}</main>
    </div>
  );
}
