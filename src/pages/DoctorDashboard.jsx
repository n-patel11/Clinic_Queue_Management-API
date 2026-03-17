import React from "react";
import { useNavigate } from "react-router-dom";

function DoctorDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="admin-container">
      
      <h1 className="title">Doctor Dashboard</h1>

      <div className="card doctor-card">
        <h2>👨‍⚕️ Welcome Dr. {user?.name}</h2>

        <p className="subtitle">
          Manage your patients and view today's queue easily.
        </p>

        <button
          className="primary-btn big-btn"
          onClick={() => navigate("/doctor-queue")}
        >
          View Today's Queue
        </button>
      </div>

    </div>
  );
}

export default DoctorDashboard;