import { useState } from "react";

export default function PasswordGenerator() {
  const [length, setLength] = useState(12);
  const [letters, setLetters] = useState(6);
  const [numbers, setNumbers] = useState(3);
  const [symbols, setSymbols] = useState(3);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    const L = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const N = "0123456789";
    const S = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    let pwd = "";
    for (let i = 0; i < letters; i++) pwd += L[Math.floor(Math.random() * L.length)];
    for (let i = 0; i < numbers; i++) pwd += N[Math.floor(Math.random() * N.length)];
    for (let i = 0; i < symbols; i++) pwd += S[Math.floor(Math.random() * S.length)];

    setPassword(pwd.split("").sort(() => 0.5 - Math.random()).join(""));
  };

  const strength = () => {
    let score = 0;
    if (length >= 12) score += 25;
    if (numbers > 0) score += 25;
    if (symbols > 0) score += 25;
    if (letters >= 6) score += 25;
    return score;
  };

  const copy = () => {
    navigator.clipboard.writeText(password);
    alert("Password copied to clipboard 🔐");
  };

  const preset = (type) => {
    if (type === "weak") {
      setLength(8); setLetters(6); setNumbers(2); setSymbols(0);
    }
    if (type === "strong") {
      setLength(12); setLetters(6); setNumbers(3); setSymbols(3);
    }
    if (type === "ultra") {
      setLength(16); setLetters(8); setNumbers(4); setSymbols(4);
    }
  };

  return (
    <div className="tool-page">
      <h2>⚙️ Password Generator</h2>
      <p>Create secure passwords with full control</p>

      {/* Presets */}
      <div className="preset-buttons">
        <button onClick={() => preset("weak")}>Weak</button>
        <button onClick={() => preset("strong")}>Strong</button>
        <button onClick={() => preset("ultra")}>Ultra</button>
      </div>

      {/* Form */}
      <div className="form-grid">
        <label>Password Length</label>
        <input type="number" value={length} onChange={e => setLength(+e.target.value)} />

        <label>Letters</label>
        <input type="number" value={letters} onChange={e => setLetters(+e.target.value)} />

        <label>Numbers</label>
        <input type="number" value={numbers} onChange={e => setNumbers(+e.target.value)} />

        <label>Symbols</label>
        <input type="number" value={symbols} onChange={e => setSymbols(+e.target.value)} />
      </div>

      {/* Strength Meter */}
      <div className="strength-wrapper">
        <div className="strength-bar">
          <div
            className="strength-fill"
            style={{
              width: `${strength()}%`,
              background:
                strength() < 50 ? "#ef4444" :
                strength() < 75 ? "#facc15" :
                "#22c55e"
            }}
          />
        </div>
        <small>
          Strength: {strength() < 50 ? "Weak" : strength() < 75 ? "Medium" : "Strong"}
        </small>
      </div>

      <button
        className="primary-btn"
        disabled={letters + numbers + symbols !== length}
        onClick={generatePassword}
      >
        Generate Password
      </button>

      {password && (
        <div className="result-box">
          <label>Generated Password</label>
          <input value={password} readOnly />
          <button onClick={copy}>Copy Password</button>
        </div>
      )}
    </div>
  );
}
