import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false); // For disabling button
  const navigate = useNavigate();

  const handleSendOtp = async () => {
    if (!email.trim()) {
      setMessage("Please enter your email.");
      return;
    }

    setLoading(true); // Disable button
    setMessage(""); // Clear any previous messages

    try {
      const res = await axios.get(
        `http://localhost:8080/forgot-password?email=${encodeURIComponent(email)}`
      );
      setMessage(res.data);
      navigate("/VerifyOtp", { state: { email } });
    } catch (err) {
      setMessage("Error sending OTP. Try again.");
    } finally {
      setLoading(false); // Enable button again
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh"
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
        }}
      >
        <h2>Forgot Password</h2>
        <input
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            marginBottom: "10px",
            border: "1px solid #ccc",
            borderRadius: "5px"
          }}
        />
        <button
          onClick={handleSendOtp}
          disabled={loading} // Disable when loading
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: loading ? "#6c757d" : "#007bff", // Grey when disabled
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Sending..." : "Send OTP"}
        </button>
        {message && <p style={{ marginTop: "10px" }}>{message}</p>}
      </div>
    </div>
  );
}
