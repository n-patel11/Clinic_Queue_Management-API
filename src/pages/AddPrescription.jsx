import React, { useState } from "react";
import { useParams } from "react-router-dom";

function AddPrescription() {
  const { appointmentId } = useParams();

  const [medicineName, setMedicineName] = useState("");
  const [dosage, setDosage] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch(
      `https://cmsback.sampaarsh.cloud/prescriptions/${appointmentId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          medicines: [
            {
              name: medicineName,
              dosage: dosage,
              duration: duration
            }
          ],
          notes: notes
        })
      }
    );

    const data = await response.json();

    if (response.ok) {
      alert("Prescription added successfully");
      setMedicineName("");
      setDosage("");
      setDuration("");
      setNotes("");
    } else {
      alert(data.error);
    }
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
          Add Prescription
        </h2>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <input
            type="text"
            placeholder="Medicine Name"
            value={medicineName}
            onChange={(e) => setMedicineName(e.target.value)}
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Dosage"
            value={dosage}
            onChange={(e) => setDosage(e.target.value)}
            style={inputStyle}
          />

          <input
            type="text"
            placeholder="Duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            style={inputStyle}
          />

          <textarea
            placeholder="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={{ ...inputStyle, minHeight: "80px", resize: "none" }}
          />

          <button type="submit" style={buttonStyle}>
            Add Prescription
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPrescription;