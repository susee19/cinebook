import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

export default function Login() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const handleLogin = async () => {

    if (!form.email || !form.password) {
      alert("Please fill all fields.");
      return;
    }

    try {

      const response = await fetch(
        "http://localhost:5001/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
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

      localStorage.setItem(
        "cinebook_user",
        JSON.stringify(data.user)
      );

      alert(data.message);

      navigate("/");

    } catch (err) {

      console.log(err);

      alert("Something went wrong.");

    }

  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1 className="logo">CineBook</h1>

        <h2>Welcome Back</h2>

        <p className="subtitle">
          Sign in to continue booking movies
        </p>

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

        <button
          className="primary-btn"
          onClick={handleLogin}
        >
          LOGIN
        </button>

        <button
          className="secondary-btn"
          onClick={() => navigate("/register")}
        >
          REGISTER
        </button>

      </div>
    </div>
  );

}