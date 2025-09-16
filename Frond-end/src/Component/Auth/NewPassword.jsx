import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function NewPassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "";

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSetPassword = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/enter-new-password?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
        { method: "Post" }
      );
      const text = await response.text();
      setMessage(text);

      if (response.ok) {
        navigate("/"); // ✅ Go to login after success
      }
    } catch (err) {
      console.error("Error setting password:", err);
      setMessage("Something went wrong");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Set New Password for {email}</h2>
      <input
        type="password"
        placeholder="Enter New Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{
          padding: "8px",
          marginBottom: "10px",
          display: "block",
          width: "250px",
          margin: "0 auto"
        }}
      />
      <button onClick={handleSetPassword} style={{ padding: "8px 20px", cursor: "pointer" }}>
        Save Password
      </button>
      {message && <p style={{ marginTop: "10px" }}>{message}</p>}
    </div>
  );
}
