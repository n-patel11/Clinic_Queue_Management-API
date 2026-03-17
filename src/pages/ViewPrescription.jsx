import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ViewPrescription() {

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
      .then(res => setData(res));
  }, [id]);

  if (!data) {
    return (
      <div style={{ padding: "40px", textAlign: "center", fontSize: "18px" }}>
        Loading...
      </div>
    );
  }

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
          maxWidth: "700px",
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
          Prescription
        </h2>

        {data.prescription ? (
          <div style={{ lineHeight: "1.8", color: "#333" }}>
            
            <p>
              <b>Medicines:</b>{" "}
              <span style={{ color: "#000" }}>
                {data.prescription.medicines.join(", ")}
              </span>
            </p>

            <p>
              <b>Notes:</b>{" "}
              <span style={{ color: "#000" }}>
                {data.prescription.notes}
              </span>
            </p>

          </div>
        ) : (
          <p style={{ textAlign: "center", color: "#777" }}>
            No prescription available
          </p>
        )}
      </div>
    </div>
  );
}

export default ViewPrescription;