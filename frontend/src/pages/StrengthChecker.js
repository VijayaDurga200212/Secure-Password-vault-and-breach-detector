import { useState } from "react";

export default function StrengthChecker() {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const calculateStrength = () => {
    let score = 0;
    if (password.length >= 8) score += 25;
    if (/[A-Z]/.test(password)) score += 25;
    if (/[0-9]/.test(password)) score += 25;
    if (/[^A-Za-z0-9]/.test(password)) score += 25;
    return score;
  };

  const strength = calculateStrength();

  const getLabel = () => {
    if (strength < 50) return "Weak";
    if (strength < 75) return "Medium";
    return "Strong";
  };

  const getColor = () => {
    if (strength < 50) return "#ef4444";
    if (strength < 75) return "#facc15";
    return "#22c55e";
  };

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (strength / 100) * circumference;

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Password Strength Checker 🔐</h2>

      {/* Password input with toggle */}
      <div style={{ position: "relative", width: "280px", margin: "20px auto" }}>
        <input
          type={show ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px 45px 12px 12px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            background: "rgba(255,255,255,0.15)",
            color: "#fff",
          }}
        />

        <span
          onClick={() => setShow(!show)}
          style={{
            position: "absolute",
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            cursor: "pointer",
            fontSize: "18px",
            opacity: 0.8,
          }}
        >
          {show ? "🙈" : "👁️"}
        </span>
      </div>

      {/* Circular meter */}
      <div style={{ width: "180px", margin: "20px auto", position: "relative" }}>
        <svg width="180" height="180">
          <circle
            cx="90"
            cy="90"
            r={radius}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="12"
            fill="none"
          />
          <circle
            cx="90"
            cy="90"
            r={radius}
            stroke={getColor()}
            strokeWidth="12"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            transform="rotate(-90 90 90)"
          />
        </svg>

        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            fontSize: "1.4rem",
            fontWeight: "bold",
            color: getColor(),
          }}
        >
          {strength}%
        </div>
      </div>

      <h3 style={{ color: getColor() }}>{getLabel()}</h3>

      <p style={{ opacity: 0.85 }}>
        {strength < 50 && "Add symbols, numbers & uppercase letters"}
        {strength >= 50 && strength < 75 && "Good, but can be stronger"}
        {strength >= 75 && "Excellent! Very strong password 💪"}
      </p>
    </div>
  );
}
