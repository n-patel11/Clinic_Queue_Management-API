// src/Component/Navbar.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Stack
} from "@mui/material";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const navButtonStyle = {
    color: "#fff",
    textTransform: "none",
    fontWeight: 500,
  };

  return (
    <AppBar position="static" elevation={3}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        {/* Logo / Title */}
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          Clinic Management
        </Typography>

        {/* Navigation Links */}
        <Stack direction="row" spacing={2} alignItems="center">

          {role === "admin" && (
            <>
              <Button component={Link} to="/admin" sx={navButtonStyle}>
                Dashboard
              </Button>
              <Button component={Link} to="/create-user" sx={navButtonStyle}>
                Create User
              </Button>
            </>
          )}

          {role === "doctor" && (
            <>
              <Button component={Link} to="/doctor" sx={navButtonStyle}>
                Dashboard
              </Button>
              <Button component={Link} to="/doctor-queue" sx={navButtonStyle}>
                Queue
              </Button>
            </>
          )}

          {role === "receptionist" && (
            <Button component={Link} to="/receptionist" sx={navButtonStyle}>
              Dashboard
            </Button>
          )}

          {role === "patient" && (
            <>
              <Button component={Link} to="/patient" sx={navButtonStyle}>
                Dashboard
              </Button>
              <Button component={Link} to="/book-appointment" sx={navButtonStyle}>
                Book
              </Button>
              <Button component={Link} to="/my-appointments" sx={navButtonStyle}>
                My Appointments
              </Button>
            </>
          )}

          {/* Logout */}
          {token && (
            <Button
              onClick={handleLogout}
              variant="contained"
              color="error"
              sx={{ borderRadius: "20px", ml: 2 }}
            >
              Logout
            </Button>
          )}
        </Stack>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;