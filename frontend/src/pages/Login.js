import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({});
  const nav = useNavigate();

  const login = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/login", form);

    // Store auth details
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("name", res.data.name);
    localStorage.setItem("userId", res.data.userId);

    // ✅ REQUIRED FOR RE-AUTH (Vault / Decrypt)
    localStorage.setItem("email", form.email);

    nav("/dashboard");
  };

  return (
    <div className="auth">
      <h2>Login</h2>

      <input
        placeholder="Email"
        onChange={e => setForm({ ...form, email: e.target.value })}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })}
      />

      <button onClick={login}>Login</button>
    </div>
  );
}
