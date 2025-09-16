import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function VerifyOtp() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [resetDisabled, setResetDisabled] = useState(false);
  const [timer, setTimer] = useState(0);

  const handleVerifyOtp = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/enter-OTP?email=${encodeURIComponent(email)}&otp=${encodeURIComponent(otp)}`,
        { method: "POST" }
      );
      const text = await response.text();
      setMessage(text);

      if (response.ok) {
        navigate("/newpassword", { state: { email } });
      } else {
        setMessage("Invalid OTP. Please try again.");
      }
    } catch (err) {
      console.error("Error verifying OTP:", err);
      setMessage("Something went wrong");
    }
  };

  const handleResetOtp = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/forgot-password?email=${encodeURIComponent(email)}`,
        { method: "GET" }
      );
      const text = await response.text();
      setMessage(text);

      // Start 1 minute cooldown
      setResetDisabled(true);
      setTimer(60);
    } catch (err) {
      console.error("Error resetting OTP:", err);
      setMessage("Something went wrong while resetting OTP");
    }
  };

  // Countdown effect
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setResetDisabled(false);
    }
  }, [timer]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Verify OTP for {email}</h2>

      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        style={{
          padding: "8px",
          marginBottom: "10px",
          display: "block",
          width: "250px",
          margin: "0 auto",
        }}
      />

      <button
        onClick={handleVerifyOtp}
        style={{ padding: "8px 20px", cursor: "pointer", marginRight: "10px" }}
      >
        Verify OTP
      </button>

      <button
        onClick={handleResetOtp}
        disabled={resetDisabled}
        style={{
          padding: "8px 20px",
          cursor: resetDisabled ? "not-allowed" : "pointer",
          background: resetDisabled ? "#ccc" : "#f39c12",
          color: "white",
        }}
      >
        {resetDisabled ? `Reset OTP (${timer}s)` : "Reset OTP"}
      </button>

      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>
  );
}
