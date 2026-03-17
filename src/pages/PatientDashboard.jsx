import React from "react";
import { useNavigate } from "react-router-dom"; 

function PatientDashboard() {

  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate(); 

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#f5f7fb",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          width: "400px",
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          textAlign: "center"
        }}
      >
      

        <h2 style={{ marginBottom: "10px", color: "#333" }}>
          Welcome {user?.name}
        </h2>

        <p style={{ marginBottom: "25px", color: "#555" }}>
          Clinic: {user?.clinicName}
        </p>

        <button
          style={primaryBtn}
          onClick={() => navigate("/book-appointment")}
        >
          Book Appointment
        </button>

        <button
          style={secondaryBtn}
          onClick={() => navigate("/my-appointments")}
        >
          My Appointments
        </button>
      </div>
    </div>
  );
}


const primaryBtn = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
  border: "none",
  borderRadius: "6px",
  background: "#1976d2",
  color: "#fff",
  fontSize: "15px",
  cursor: "pointer"
};

const secondaryBtn = {
  width: "100%",
  padding: "12px",
  border: "none",
  borderRadius: "6px",
  background: "#4caf50",
  color: "#fff",
  fontSize: "15px",
  cursor: "pointer"
};

export default PatientDashboard;