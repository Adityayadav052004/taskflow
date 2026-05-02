import { useState } from "react";
import API from "../api/api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const login = async () => {
    try {
      const res = await API.post("/auth/login", form);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      window.location.href = "/dashboard";
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div   className="d-flex justify-content-center align-items-center vh-100 px-3"
  style={{
    background: "linear-gradient(135deg, #1e1e2f, #2c2c54)"
  }}>
      <div className="text-center mb-4">
    <h1 className="text-white fw-bold mb-2">TaskFlow</h1>
    <p className="text-light mb-2">Aditya Kumar Yadav</p>
    <p className="text-light small">adityakumar052004@gmail.com</p>
  </div>
      <div className="card p-4 shadow-lg border-0 mx-auto" style={{ maxWidth: "350px", width: "100%", borderRadius: "15px" }}>
        <h3 className="text-center mb-3">Login</h3>

        <input
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="btn btn-primary w-100" onClick={login}>
          Login
        </button>

        <div className="text-center mt-3">
  <p className="mb-2">New user?</p>

  <a href="/register" className="btn btn-danger w-100">
    Register
  </a>
</div>
      </div>
    </div>
  );
}