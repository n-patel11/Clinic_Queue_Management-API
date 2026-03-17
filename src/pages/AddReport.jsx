import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function AddReport() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();

  const [diagnosis, setDiagnosis] = useState("");
  const [tests, setTests] = useState("");
  const [remarks, setRemarks] = useState("");

  const token = localStorage.getItem("token");

  const handleSubmit = () => {
    fetch(`https://cmsback.sampaarsh.cloud/reports/${appointmentId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        diagnosis: diagnosis,
        tests: tests.split(","),
        remarks: remarks
      })
    })
      .then(res => res.json())
      .then(data => {
        alert("Report added successfully!");
        navigate("/doctor-queue");
      })
      .catch(err => console.log(err));
  };

  const containerStyle = {
    width: "100%",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fb"
  };

  const cardStyle = {
    width: "420px",
    background: "#ffffff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
    backgroundColor: "#ffffff",
    color: "#000000",
    boxSizing: "border-box",
    outline: "none"
  };

  const buttonStyle = {
    padding: "12px",
    border: "none",
    borderRadius: "6px",
    background: "#1976d2",
    color: "#fff",
    fontSize: "15px",
    cursor: "pointer"
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#000" }}>
          Add Report
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input
            placeholder="Diagnosis"
            value={diagnosis}
            onChange={(e) => setDiagnosis(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Tests (comma separated)"
            value={tests}
            onChange={(e) => setTests(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Remarks"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            style={inputStyle}
          />

          <button onClick={handleSubmit} style={buttonStyle}>
            Submit Report
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddReport;