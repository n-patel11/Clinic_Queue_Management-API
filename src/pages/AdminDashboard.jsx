import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [clinic, setClinic] = useState(null);
  const [users, setUsers] = useState([]);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("https://cmsback.sampaarsh.cloud/admin/clinic", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setClinic(data));

    fetch("https://cmsback.sampaarsh.cloud/admin/users", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div className="admin-container">
      <h1 className="title">Admin Dashboard</h1>

      {clinic ? (
        <>
          <div className="card">
            <h2>🏥 {clinic.name}</h2>
            <p><strong>Clinic Code:</strong> {clinic.code}</p>

            <button
              className="primary-btn"
              onClick={() => navigate("/create-user")}
            >
              + Create User
            </button>
          </div>

          <div className="card">
            <h2>All Users</h2>

            {users.length === 0 ? (
              <p>No users found</p>
            ) : (
              <div className="table-wrapper">
                <table className="modern-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Phone</th>
                    </tr>
                  </thead>

                  <tbody>
                    {users.map(user => (
                      <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                          <span className={`role ${user.role}`}>
                            {user.role}
                          </span>
                        </td>
                        <td>{user.phone || "N/A"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      ) : (
        <p className="loading">Loading clinic info...</p>
      )}
    </div>
  );
}

export default AdminDashboard;