import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({});
  const nav = useNavigate();

  const submit = async () => {
  try {
    if (form.password !== form.confirm)
      return alert("Passwords do not match");

    await axios.post("http://localhost:5000/api/auth/register", {
      name: form.name,
      email: form.email,
      password: form.password
    });

    alert("Registration successful");
    nav("/login");

  } catch (err) {
    alert(err.response?.data || "Registration failed");
  }
};

  return (
    <div className="auth">
      <h2>Create Account</h2>
      <input placeholder="Name" onChange={e => setForm({...form,name:e.target.value})}/>
      <input placeholder="Email" onChange={e => setForm({...form,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e => setForm({...form,password:e.target.value})}/>
      <input type="password" placeholder="Re-enter Password" onChange={e => setForm({...form,confirm:e.target.value})}/>
      <button onClick={submit}>Register</button>
    </div>
  );
}
