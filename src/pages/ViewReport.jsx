import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ViewReport() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch(`https://cmsback.sampaarsh.cloud/appointments/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((res) => setData(res))
      .catch((err) => console.error(err));
  }, [id, token]);

  if (!data) {
    return (
      <div style={{ padding: "40px", textAlign: "center", fontSize: "18px" }}>
        Loading...
      </div>
    );
  }

  const report = data.report;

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
          Medical Report
        </h2>

        {report ? (
          <div style={{ lineHeight: "1.8", color: "#333" }}>
            
            <p>
              <b>Diagnosis:</b>{" "}
              <span style={{ color: "#000" }}>
                {report.diagnosis || "Not provided"}
              </span>
            </p>

            <p>
              <b>Tests:</b>{" "}
              <span style={{ color: "#000" }}>
                {Array.isArray(report.tests) && report.tests.length > 0
                  ? report.tests.join(", ")
                  : "No tests added"}
              </span>
            </p>

            <p>
              <b>Remarks:</b>{" "}
              <span style={{ color: "#000" }}>
                {report.remarks || "No remarks"}
              </span>
            </p>

          </div>
        ) : (
          <p style={{ textAlign: "center", color: "#777" }}>
            No report available yet
          </p>
        )}
      </div>
    </div>
  );
}

export default ViewReport;