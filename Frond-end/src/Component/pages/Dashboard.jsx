import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [pictures, setPictures] = useState([]);
  const [error, setError] = useState("");
  

  useEffect(() => {
    axios.get("http://localhost:8080/api/pictures")
      .then(res => setPictures(res.data))
      .catch(() => setError("Failed to load pictures. Please try again later."));
  }, []);

  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      {pictures.map((url, i) => (
        <img
          key={i}
          src={url}
          alt="user upload"
          style={{ width: "100%", borderRadius: "8px" }}
        />
      ))}
    </div>
  );
}
