import React, { useEffect, useState } from "react";

function ReceptionistDashboard() {
  const [queue, setQueue] = useState([]);
  const token = localStorage.getItem("token");

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    fetch(`https://cmsback.sampaarsh.cloud/queue?date=${today}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(res => res.json())
      .then(data => setQueue(data));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      console.log("Updating ID:", id, "Status:", status);

      const res = await fetch(
        `https://cmsback.sampaarsh.cloud/queue/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await res.json();
      console.log("Response:", data);

      if (res.ok) {
        setQueue(prev =>
          prev.map(item =>
            item.id === id ? { ...item, status } : item
          )
        );
      } else {
        alert(data.error || "Failed");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const container = {
    minHeight: "100vh",
    background: "#f5f7fb",
    padding: "30px"
  };

  const title = {
    textAlign: "center",
    marginBottom: "25px",
    color: "#000"
  };

  const card = {
    background: "#fff",
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    overflowX: "auto"
  };

  const table = {
    width: "100%",
    borderCollapse: "collapse"
  };

  const th = {
    textAlign: "left",
    padding: "12px",
    borderBottom: "2px solid #eee",
    color: "#333"
  };

  const td = {
    padding: "12px",
    borderBottom: "1px solid #eee",
    color: "#000"
  };

  const btn = (bg) => ({
    padding: "6px 10px",
    marginRight: "6px",
    border: "none",
    borderRadius: "6px",
    background: bg,
    color: "#fff",
    cursor: "pointer",
    fontSize: "12px"
  });

  return (
    <div style={container}>
      <h1 style={title}>Receptionist Dashboard</h1>

      <div style={card}>
        {queue.length === 0 ? (
          <p style={{ textAlign: "center", color: "#666" }}>No patients</p>
        ) : (
          <table style={table}>
            <thead>
              <tr>
                <th style={th}>Token</th>
                <th style={th}>Patient</th>
                <th style={th}>Status</th>
                <th style={th}>Action</th>
              </tr>
            </thead>

            <tbody>
              {queue.map(item => (
                <tr key={item.id}>
                  <td style={td}>{item.tokenNumber}</td>
                  <td style={td}>{item.appointment?.patient?.name}</td>
                  <td style={td}>{item.status}</td>

                  <td style={td}>
                    {item.status === "waiting" && (
                      <>
                        <button
                          style={btn("#3498db")}
                          onClick={() =>
                            updateStatus(item.id, "in-progress")
                          }
                        >
                          Start
                        </button>

                        <button
                          style={btn("#e74c3c")}
                          onClick={() =>
                            updateStatus(item.id, "skipped")
                          }
                        >
                          Skip
                        </button>
                      </>
                    )}

                    {item.status === "in-progress" && (
                      <button
                        style={btn("#2ecc71")}
                        onClick={() =>
                          updateStatus(item.id, "done")
                        }
                      >
                        Done
                      </button>
                    )}

                    {item.status === "done" && (
                      <span style={{ color: "#2ecc71" }}>Completed</span>
                    )}

                    {item.status === "skipped" && (
                      <span style={{ color: "#e74c3c" }}>Skipped</span>
                    )}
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

export default ReceptionistDashboard;