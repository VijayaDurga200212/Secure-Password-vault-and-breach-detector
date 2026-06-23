import axios from "axios";
import { useEffect, useState } from "react";

export default function PasswordExpiry() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const fetchVault = async () => {
      try {
        const res = await axios.post(
          "http://localhost:5000/api/vault/view",
          { userId: localStorage.getItem("userId") }
        );

        const alertsData = res.data.map(v => {
          // ✅ Use updatedAt if edited, else createdAt
          const referenceDate = v.updatedAt
            ? new Date(v.updatedAt)
            : new Date(v.createdAt);

          const diffDays = Math.floor(
            (Date.now() - referenceDate) / (1000 * 60 * 60 * 24)
          );

          const daysLeft = 90 - diffDays;

          return {
            ...v,
            daysLeft,
            expired: daysLeft <= 0,
          };
        });

        setAlerts(alertsData);
      } catch (err) {
        console.error(err);
      }
    };

    fetchVault();
  }, []);

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        maxWidth: "700px",
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      <h2>Password Expiry Alerts ⏳</h2>
      <p>Expiry is calculated from the <b>last password update</b>.</p>

      <div style={{ marginTop: "30px" }}>
        {alerts.length === 0 ? (
          <p style={{ color: "lime", fontWeight: "bold" }}>
            All passwords are up to date ✅
          </p>
        ) : (
          alerts.map(a => (
            <div
              key={a._id}
              style={{
                background: a.expired
                  ? "rgba(255,0,0,0.25)"
                  : "rgba(255,255,255,0.15)",
                padding: "15px",
                borderRadius: "10px",
                margin: "10px 0",
                color: "#fff",
              }}
            >
              <strong>{a.website}</strong> | {a.username} <br />
              {a.expired
                ? "⚠️ Password expired!"
                : `⏳ ${a.daysLeft} day${a.daysLeft > 1 ? "s" : ""} left until expiry`}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
