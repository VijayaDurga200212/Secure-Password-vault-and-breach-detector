import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Vault from "./pages/Vault";
import StrengthChecker from "./pages/StrengthChecker";
import BreachDetector from "./pages/BreachDetector";
import PasswordGenerator from "./pages/PasswordGenerator";
import ExpiryAlert from "./pages/ExpiryAlert";

import "./styles/main.css";

function App() {
  return (
    <BrowserRouter>
      {/* Navbar visible on all pages */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Optional direct routes (if you want page-level access) */}
        <Route path="/vault" element={<Vault />} />
        <Route path="/strength" element={<StrengthChecker />} />
        <Route path="/breach" element={<BreachDetector />} />
        <Route path="/generator" element={<PasswordGenerator />} />
        <Route path="/expiry" element={<ExpiryAlert />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
