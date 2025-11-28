import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState("request"); // 'request' | 'reset'
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const navigate = useNavigate();

  const handleRequestOTP = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/forgot-password", {
        email,
      });
      alert("Reset OTP sent to your email");
      setStep("reset");
    } catch (error) {
      console.error("Error requesting OTP:", error);
      alert("Error sending OTP. User may not exist.");
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/reset-password", {
        email,
        otp,
        newPassword,
      });
      alert("Password reset successfully. Please login.");
      navigate("/login");
    } catch (error) {
      console.error("Error resetting password:", error);
      alert("Invalid or expired OTP.");
    }
  };

  return (
    <div className="auth-container">
      {step === "request" ? (
        <form onSubmit={handleRequestOTP} className="auth-form">
          <h2>Forgot Password</h2>
          <p style={{textAlign: 'center', marginBottom: '15px'}}>Enter your email to receive a reset OTP.</p>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Send OTP</button>
          <button type="button" onClick={() => navigate("/login")}>
            Back to Login
          </button>
        </form>
      ) : (
        <form onSubmit={handleResetPassword} className="auth-form">
          <h2>Reset Password</h2>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <button type="submit">Reset Password</button>
          <button type="button" onClick={() => setStep("request")}>
            Back
          </button>
        </form>
      )}
    </div>
  );
};

export default ForgotPassword;
