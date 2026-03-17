import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ViewAppointment() {
  const { id } = useParams();
  const [data, setData] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(`https://cmsback.sampaarsh.cloud/appointments/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setData(data))
      .catch(err => console.log(err));
  }, [id, token]);

  if (!data) {
    return (
      <div className="admin-container">
        <p className="loading">Loading...</p>
      </div>
    );
  }

  return (
    <div className="admin-container">
      <h1 className="title">Appointment Details</h1>

      {/* Appointment Info */}
      <div className="card">
        <h2>Appointment Info</h2>

        <p><b>Date:</b> {data.appointmentDate.split("T")[0]}</p>
        <p><b>Time:</b> {data.timeSlot}</p>

        <p>
          <b>Status:</b>{" "}
          <span className={`status ${data.status}`}>
            {data.status}
          </span>
        </p>
      </div>

      {/* Prescription */}
      <div className="card">
        <h2>Prescription</h2>

        {data.prescription ? (
          <>
            <p>
              <b>Medicines:</b>{" "}
              {data.prescription.medicines.join(", ")}
            </p>

            <p>
              <b>Notes:</b> {data.prescription.notes}
            </p>
          </>
        ) : (
          <p>No prescription yet</p>
        )}
      </div>

      {/* Report */}
      <div className="card">
        <h2>Medical Report</h2>

        {data.report ? (
          <>
            <p><b>Diagnosis:</b> {data.report.diagnosis}</p>

            <p>
              <b>Tests:</b>{" "}
              {data.report.tests.join(", ")}
            </p>

            <p><b>Remarks:</b> {data.report.remarks}</p>
          </>
        ) : (
          <p>No report yet</p>
        )}
      </div>
    </div>
  );
}

export default ViewAppointment;