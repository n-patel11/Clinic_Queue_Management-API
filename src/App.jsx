// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./Component/Navbar";

// import Login from "./pages/Login";
// import AdminDashboard from "./pages/AdminDashboard";
// import DoctorDashboard from "./pages/DoctorDashboard";
// import ReceptionistDashboard from "./pages/ReceptionistDashboard";
// import PatientDashboard from "./pages/PatientDashboard";
// import DoctorQueue from "./pages/DoctorQueue";
// import AddPrescription from "./pages/AddPrescription";
// import CreateUser from "./pages/CreateUser";
// import BookAppointment from "./pages/BookAppointment";
// import MyAppointments from "./pages/MyAppointments";
// import ViewAppointment from "./pages/ViewAppointment";
// import AddReport from "./pages/AddReport";
// import ViewPrescription from "./pages/ViewPrescription";
// import ViewReport from "./pages/ViewReport";

// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Login />} />
//         <Route path="/admin" element={<AdminDashboard />} />
//         <Route path="/doctor" element={<DoctorDashboard />} />
//         <Route path="/receptionist" element={<ReceptionistDashboard />} />
//         <Route path="/patient" element={<PatientDashboard />} />
//         <Route path="/doctor-queue" element={<DoctorQueue />} />
//         <Route path="/add-prescription/:appointmentId" element={<AddPrescription />} />
//         <Route path="/create-user" element={<CreateUser />} />
//         <Route path="/book-appointment" element={<BookAppointment />} />
//         <Route path="/my-appointments" element={<MyAppointments />} />
//         <Route path="/appointment/:id" element={<ViewAppointment />} />
//         <Route path="/add-report/:appointmentId" element={<AddReport />} />
//         <Route path="/prescription/:id" element={<ViewPrescription />} />
//         <Route path="/report/:id" element={<ViewReport />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;


// src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Component/Navbar";
import ProtectedRoute from "./Component/ProtectedRoute";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import ReceptionistDashboard from "./pages/ReceptionistDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorQueue from "./pages/DoctorQueue";
import AddPrescription from "./pages/AddPrescription";
import CreateUser from "./pages/CreateUser";
import BookAppointment from "./pages/BookAppointment";
import MyAppointments from "./pages/MyAppointments";
import ViewAppointment from "./pages/ViewAppointment";
import AddReport from "./pages/AddReport";
import ViewPrescription from "./pages/ViewPrescription";
import ViewReport from "./pages/ViewReport";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />

        {/* Admin routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/create-user"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <CreateUser />
            </ProtectedRoute>
          }
        />

        {/* Doctor routes */}
        <Route
          path="/doctor"
          element={
            <ProtectedRoute allowedRoles={["doctor"]}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor-queue"
          element={
            <ProtectedRoute allowedRoles={["doctor"]}>
              <DoctorQueue />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-prescription/:appointmentId"
          element={
            <ProtectedRoute allowedRoles={["doctor"]}>
              <AddPrescription />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-report/:appointmentId"
          element={
            <ProtectedRoute allowedRoles={["doctor"]}>
              <AddReport />
            </ProtectedRoute>
          }
        />

        {/* Receptionist routes */}
        <Route
          path="/receptionist"
          element={
            <ProtectedRoute allowedRoles={["receptionist"]}>
              <ReceptionistDashboard />
            </ProtectedRoute>
          }
        />

        {/* Patient routes */}
        <Route
          path="/patient"
          element={
            <ProtectedRoute allowedRoles={["patient"]}>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/book-appointment"
          element={
            <ProtectedRoute allowedRoles={["patient"]}>
              <BookAppointment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-appointments"
          element={
            <ProtectedRoute allowedRoles={["patient"]}>
              <MyAppointments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/appointment/:id"
          element={
            <ProtectedRoute allowedRoles={["patient"]}>
              <ViewAppointment />
            </ProtectedRoute>
          }
        />
        <Route
          path="/prescription/:id"
          element={
            <ProtectedRoute allowedRoles={["patient"]}>
              <ViewPrescription />
            </ProtectedRoute>
          }
        />
        <Route
          path="/report/:id"
          element={
            <ProtectedRoute allowedRoles={["patient"]}>
              <ViewReport />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;