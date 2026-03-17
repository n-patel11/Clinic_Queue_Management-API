import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function DoctorQueue() {
  const [queue, setQueue] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("https://cmsback.sampaarsh.cloud/doctor/queue", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setQueue(data))
      .catch(err => console.log(err));
  }, [token]);

  return (
    <div className="admin-container">
      <h1 className="title">Doctor Queue</h1>

      <div className="card">
        <h2>Today's Patients</h2>

        {queue.length === 0 ? (
          <p>No patients in queue</p>
        ) : (
          <div className="table-wrapper">
            <table className="modern-table">
              <thead>
                <tr>
                  <th>Token</th>
                  <th>Patient Name</th>
                  <th>Appointment ID</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {queue.map((item) => {
                  const tokenNumber =
                    item.tokenNumber || item.queueEntry?.tokenNumber;

                  const patientName =
                    item.patientName ||
                    item.appointment?.patient?.name ||
                    "N/A";

                  const appointmentId =
                    item.appointmentId || item.appointment?.id;

                  const status =
                    item.status ||
                    item.queueEntry?.status ||
                    item.appointment?.status;

                  return (
                    <tr key={item.id}>
                      <td>{tokenNumber}</td>

                      <td>{patientName}</td>

                      <td>{appointmentId}</td>

                      <td>
                        <span className={`status ${status}`}>
                          {status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="btn primary"
                          onClick={() =>
                            navigate(`/add-prescription/${appointmentId}`)
                          }
                        >
                         Add Prescription
                        </button>

                        <button
                          className="btn secondary"
                          onClick={() =>
                            navigate(`/add-report/${appointmentId}`)
                          }
                        >
                          Add Report
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default DoctorQueue;