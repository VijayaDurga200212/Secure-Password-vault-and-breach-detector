import axios from "axios";
import { useState } from "react";

export default function BreachDetector() {
  const [password, setPassword] = useState("");
  const [result, setResult] = useState(null); // { status: "SAFE" | "BREACHED" | "ERROR", count?: number }
  const [reuseCount, setReuseCount] = useState(0); // Count of times password is already used in vault

  const userId = localStorage.getItem("userId");

  const check = async () => {
    if (!password) return alert("Enter a password first");

    try {
      // 1️⃣ Check password breach via backend API
      const res = await axios.post("http://localhost:5000/api/tools/breach", { password });
      setResult(res.data);

      // 2️⃣ Check password reuse in your vault
      const reuseRes = await axios.post("http://localhost:5000/api/vault/check-reuse", {
        password,
        userId,
      });

      setReuseCount(reuseRes.data.reusedCount);

    } catch (err) {
      console.error(err);
      setResult({ status: "ERROR" });
    }
  };

  // Determine color based on breach status
  const getColor = () => {
    if (!result) return "#fff";
    if (result.status === "SAFE" && reuseCount === 0) return "lime";
    if (result.status === "BREACHED" || reuseCount > 0) return "red";
    return "#ffcc00"; // ERROR
  };

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        maxWidth: "500px",
        marginLeft: "auto",
        marginRight: "auto",
      }}
    >
      <h2>Breach Detection 🔍</h2>
      <p>Check if your passwords have been breached or already used in your vault.</p>

      <input
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          margin: "20px 0 15px",
          borderRadius: "8px",
          border: "none",
          outline: "none",
          background: "rgba(255,255,255,0.15)",
          color: "#fff",
        }}
      />

      <button
        onClick={check}
        style={{
          padding: "12px 28px",
          borderRadius: "30px",
          border: "none",
          background: "linear-gradient(135deg, #00c6ff, #0072ff)",
          color: "#fff",
          fontSize: "1rem",
          cursor: "pointer",
          transition: "all 0.3s ease",
        }}
      >
        Check
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3 style={{ color: getColor() }}>
            {result.status === "SAFE" && reuseCount === 0
              ? "✅ Safe to use"
              : result.status === "BREACHED"
              ? `❌ Breached – Found ${result.count} time${result.count > 1 ? "s" : ""}`
              : "⚠️ Error checking password"}
          </h3>

          {reuseCount > 0 && (
            <p style={{ color: "#ffcc00", fontWeight: "bold" }}>
              ⚠️ This password is already used {reuseCount} time{reuseCount > 1 ? "s" : ""} in your vault — avoid reusing it!
            </p>
          )}
        </div>
      )}
    </div>
  );
}
