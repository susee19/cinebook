import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
});
  const handleChange = (e) => {
    setForm({
        ...form,
        [e.target.name]: e.target.value
    });
  };
  const handleRegister = async () => {

    if (
        !form.name ||
        !form.email ||
        !form.password ||
        !form.confirmPassword
    ) {
        alert("Please fill all fields.");
        return;
    }
    if (form.password !== form.confirmPassword) {
        alert("Passwords do not match.");
        return;
    }
    const response = await fetch(
        "http://localhost:5001/api/register",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: form.name,
                email: form.email,
                password: form.password
            })
        }
    );
    const data = await response.json();
    if (!response.ok) {
        alert(data.error);
        return;
    }
    alert(data.message);
    navigate("/login");
};
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="logo">CineBook</h1>
        <h2>Create Account</h2>
        <p className="subtitle">
          Join CineBook and start booking
        </p>
        <input
          name="name"
          type="text"
          placeholder="Full Name"
          className="auth-input"
          value={form.name}
          onChange={handleChange}
      />
        <input
            name="email"
            type="email"
            placeholder="Email Address"
            className="auth-input"
            value={form.email}
            onChange={handleChange}
        />
        <input
            name="password"
            type="password"
            placeholder="Password"
            className="auth-input"
            value={form.password}
            onChange={handleChange}
        />
        <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            className="auth-input"
            value={form.confirmPassword}
            onChange={handleChange}
        />
        <button className="primary-btn" onClick={handleRegister}>
           REGISTER
        </button>
        <button
          className="secondary-btn"
          onClick={() => navigate("/login")}
        >
          LOGIN
        </button>
      </div>
    </div>
  );
}