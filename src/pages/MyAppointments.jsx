import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("https://cmsback.sampaarsh.cloud/appointments/my", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setAppointments(data))
      .catch((err) => console.error(err));
  }, [token]);

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#f5f7fb",
        padding: "30px",
        boxSizing: "border-box"
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          background: "#fff",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#222"
          }}
        >
          My Appointments
        </h2>

        {appointments.length === 0 ? (
          <p style={{ textAlign: "center", color: "#777" }}>
            No appointments found
          </p>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              textAlign: "center"
            }}
          >
            <thead>
              <tr style={{ background: "#f0f2f5" }}>
                <th style={thStyle}>Date</th>
                <th style={thStyle}>Time</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>Token</th>
                <th style={thStyle}>Actions</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid #ddd" }}>
                  
                  <td style={tdStyle}>
                    {new Date(item.appointmentDate).toLocaleDateString()}
                  </td>

                  <td style={tdStyle}>{item.timeSlot}</td>

                  <td
                    style={{
                      ...tdStyle,
                      fontWeight: "bold",
                      color:
                        item.status === "waiting"
                          ? "#ff9800"
                          : item.status === "in_progress"
                          ? "#2196f3"
                          : item.status === "done"
                          ? "#4caf50"
                          : "#f44336",
                    }}
                  >
                    {item.status}
                  </td>

                  <td style={tdStyle}>
                    {item.queueEntry?.tokenNumber || "-"}
                  </td>

                  <td style={tdStyle}>
                    <button
                      style={btnPrimary}
                      onClick={() => navigate(`/prescription/${item.id}`)}
                    >
                      Prescription
                    </button>

                    <button
                      style={btnSecondary}
                      onClick={() => navigate(`/report/${item.id}`)}
                    >
                      Report
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const thStyle = {
  padding: "12px",
  color: "#000",
  fontWeight: "600",
};

const tdStyle = {
  padding: "12px",
  color: "#333",
};

const btnPrimary = {
  padding: "6px 12px",
  marginRight: "8px",
  border: "none",
  borderRadius: "6px",
  background: "#1976d2",
  color: "#fff",
  cursor: "pointer"
};

const btnSecondary = {
  padding: "6px 12px",
  border: "none",
  borderRadius: "6px",
  background: "#4caf50",
  color: "#fff",
  cursor: "pointer"
};

export default MyAppointments;