import { Route, Routes } from "react-router-dom";

import Footer from "./components/Footer.jsx";
import NavBar from "./components/NavBar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import ComplaintDetails from "./pages/ComplaintDetails.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import ManageComplaints from "./pages/ManageComplaints.jsx";
import ManageUsers from "./pages/ManageUsers.jsx";
import MyComplaints from "./pages/MyComplaints.jsx";
import NotFound from "./pages/NotFound.jsx";
import Register from "./pages/Register.jsx";
import SubmitComplaint from "./pages/SubmitComplaint.jsx";

const only = (role, page) => <ProtectedRoute role={role}>{page}</ProtectedRoute>;

export default function App() {
  return (
    <>
      <NavBar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={only("user", <Dashboard />)} />
          <Route path="/submit" element={only("user", <SubmitComplaint />)} />
          <Route path="/my-complaints" element={only("user", <MyComplaints />)} />
          <Route path="/complaints/:id" element={only(null, <ComplaintDetails />)} />
          <Route path="/admin" element={only("admin", <AdminDashboard />)} />
          <Route path="/admin/complaints" element={only("admin", <ManageComplaints />)} />
          <Route path="/admin/users" element={only("admin", <ManageUsers />)} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
