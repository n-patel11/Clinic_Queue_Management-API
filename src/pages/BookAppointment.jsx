import React, { useState } from "react";

function BookAppointment() {

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch(
      "https://cmsback.sampaarsh.cloud/appointments",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          appointmentDate: date,
          timeSlot: time
        })
      }
    );

    const data = await res.json();

    if (res.ok) {
      alert("Appointment Booked ");
    } else {
      alert(data.error);
    }
  };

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
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#222"
          }}
        >
          Book Appointment
        </h2>

        <form onSubmit={handleSubmit}>

          <label style={labelStyle}>Select Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={inputStyle}
            required
          />

          <label style={labelStyle}>Select Time</label>
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            style={inputStyle}
            required
          >
            <option value="">Select Time</option>

            <option value="09:00-09:15">09:00-09:15</option>
            <option value="09:15-09:30">09:15-09:30</option>
            <option value="09:30-09:45">09:30-09:45</option>

            <option value="10:00-10:15">10:00-10:15</option>
            <option value="10:15-10:30">10:15-10:30</option>
            <option value="10:30-10:45">10:30-10:45</option>

            <option value="11:00-11:15">11:00-11:15</option>
            <option value="11:15-11:30">11:15-11:30</option>

            <option value="12:00-12:15">12:00-12:15</option>
          </select>

          <button type="submit" style={buttonStyle}>
            Book Appointment
          </button>

        </form>
      </div>
    </div>
  );
}


const labelStyle = {
  display: "block",
  marginBottom: "6px",
  marginTop: "12px",
  color: "#333",
  fontWeight: "500"
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  outline: "none",
  marginBottom: "10px",
  fontSize: "14px"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  border: "none",
  borderRadius: "6px",
  background: "#1976d2",
  color: "#fff",
  fontSize: "16px",
  cursor: "pointer"
};

export default BookAppointment;