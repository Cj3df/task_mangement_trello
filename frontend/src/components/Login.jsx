import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("credentials"); // credentials | otp
  const navigate = useNavigate();

  const handleCredentialsSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      if (res.status === 200) {
        alert("OTP sent to your email");
        setStep("otp");
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("Invalid credentials or error sending OTP");
    }
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/verify-otp", {
        email,
        otp,
      });
      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        window.location.href = "/";
      }
    } catch (error) {
      console.error("OTP Verification failed:", error);
      alert("Invalid or expired OTP");
    }
  };

  return (
    <div className="auth-container">
      {step === "credentials" ? (
        <form onSubmit={handleCredentialsSubmit} className="auth-form">
          <h2>Login</h2>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Send OTP</button>
          <button type="button" onClick={() => navigate("/signup")}>
            Signup
          </button>
        </form>
      ) : (
        <form onSubmit={handleOtpSubmit} className="auth-form">
          <h2>Enter OTP</h2>
          <p>Please enter the OTP sent to {email}</p>
          <input
            type="text"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          <button type="submit">Verify OTP</button>
          <button type="button" onClick={() => setStep("credentials")}>
            Back
          </button>
        </form>
      )}
    </div>
  );
};

export default Login;
