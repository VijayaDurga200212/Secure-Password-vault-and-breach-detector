import axios from "axios";
import { useState, useEffect } from "react";

/* ===== PASSWORD STRENGTH FUNCTION ===== */
const getStrength = (pwd) => {
  if (pwd.length < 6) return "Weak";
  if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/) && pwd.match(/[@$!%*?&]/))
    return "Strong";
  return "Medium";
};

export default function Vault() {
  const [form, setForm] = useState({
    website: "",
    username: "",
    password: "",
  });

  const [vault, setVault] = useState([]);
  const [verified, setVerified] = useState(false);
  const [visibleId, setVisibleId] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editedPassword, setEditedPassword] = useState("");

  const userId = localStorage.getItem("userId");
  const email = localStorage.getItem("email");

  /* ================= AUTO HIDE AFTER 10 SECS ================= */
  useEffect(() => {
    if (visibleId) {
      const timer = setTimeout(() => setVisibleId(null), 10000);
      return () => clearTimeout(timer);
    }
  }, [visibleId]);

  /* ================= SAVE PASSWORD ================= */
  const add = async () => {
    if (!form.website || !form.username || !form.password) {
      return alert("All fields are required");
    }

    try {
      await axios.post("http://localhost:5000/api/vault/add", {
        ...form,
        userId,
      });

      alert("Password saved securely 🔐");
      setForm({ website: "", username: "", password: "" });
    } catch {
      alert("Failed to save password");
    }
  };

  /* ================= VIEW (RE-AUTH) ================= */
  const view = async () => {
    const loginPassword = prompt("Re-enter your login password");
    if (!loginPassword) return;

    try {
      await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password: loginPassword,
      });

      const res = await axios.post(
        "http://localhost:5000/api/vault/view",
        { userId }
      );

      setVault(res.data);
      setVerified(true);
    } catch {
      alert("Authentication failed ❌");
    }
  };

  /* ================= DELETE ================= */
  const del = async (id) => {
    await axios.delete(`http://localhost:5000/api/vault/${id}`);
    setVault(vault.filter((v) => v._id !== id));
  };

  /* ================= EDIT ================= */
  const startEdit = (item) => {
    setEditId(item._id);
    setEditedPassword(item.password);
  };

  const saveEdit = async (id) => {
    await axios.put(`http://localhost:5000/api/vault/update/${id}`, {
      password: editedPassword,
    });

    setVault(
      vault.map((v) =>
        v._id === id ? { ...v, password: editedPassword, isBreached: false } : v
      )
    );

    setEditId(null);
  };

  /* ================= COPY ================= */
  const copyPassword = (pwd) => {
    navigator.clipboard.writeText(pwd);
    alert("Password copied 🔐");
  };

  return (
    <div className="dashboard">
      <h2>🔐 Password Vault</h2>

      {/* ===== ADD PASSWORD ===== */}
      <input
        placeholder="Website"
        value={form.website}
        onChange={(e) => setForm({ ...form, website: e.target.value })}
      />

      <input
        placeholder="Username / Email"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />

      {form.password && (
        <p>
          Strength: <b>{getStrength(form.password)}</b>
        </p>
      )}

      <button onClick={add}>Save Password</button>
      <button onClick={view}>View Saved Passwords</button>

      {/* ===== VAULT LIST ===== */}
      {verified && vault.length === 0 && <p>No passwords stored yet</p>}

      {verified &&
        vault.map((v) => (
          <div className="vault-item" key={v._id}>
            <div>
              <p><b>Website:</b> {v.website}</p>
              <p><b>Username:</b> {v.username}</p>

              <p>
                <b>Password:</b>{" "}
                {visibleId === v._id ? v.password : "••••••••"}
              </p>

              {visibleId === v._id && (
                <p>
                  Strength: <b>{getStrength(v.password)}</b>
                </p>
              )}

              {/* 🚨 BREACH WARNING */}
              {v.isBreached && (
                <p style={{ color: "red", fontWeight: "bold" }}>
                  ⚠️ This password is BREACHED
                </p>
              )}

              {editId === v._id && (
                <>
                  <input
                    value={editedPassword}
                    onChange={(e) => setEditedPassword(e.target.value)}
                  />
                  <p>
                    Strength: <b>{getStrength(editedPassword)}</b>
                  </p>
                </>
              )}
            </div>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button onClick={() => setVisibleId(v._id)}>View</button>

              {visibleId === v._id && (
                <button onClick={() => copyPassword(v.password)}>Copy</button>
              )}

              {editId === v._id ? (
                <button onClick={() => saveEdit(v._id)}>Save</button>
              ) : (
                <button onClick={() => startEdit(v)}>Edit</button>
              )}

              <button onClick={() => del(v._id)}>Delete</button>
            </div>
          </div>
        ))}
    </div>
  );
}
