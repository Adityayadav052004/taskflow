import { useState } from "react";
import API from "../api/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "", email: "", password: "", role: "Member"
  });

  const register = async () => {
    await API.post("/auth/register", form);
    alert("Registered!");
    window.location.href = "/";
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: "350px" }}>
        <h3 className="text-center mb-3">Register</h3>

        <input className="form-control mb-2" placeholder="Name"
          onChange={(e)=>setForm({...form,name:e.target.value})}/>

        <input className="form-control mb-2" placeholder="Email"
          onChange={(e)=>setForm({...form,email:e.target.value})}/>

        <input type="password" className="form-control mb-2"
          placeholder="Password"
          onChange={(e)=>setForm({...form,password:e.target.value})}/>

        <select className="form-control mb-3"
          onChange={(e)=>setForm({...form,role:e.target.value})}>
          <option>Member</option>
          <option>Admin</option>
        </select>

        <button
  className="btn btn-danger w-100 rounded-3 fw-bold"
  onClick={register}
  >
  Create Account
    </button>
      </div>
    </div>
  );
}