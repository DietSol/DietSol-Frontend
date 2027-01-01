import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Dashboard from "./pages/admin/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/layout/AdminLayout";
import ProfessionalList from "./pages/admin/professionals/ProfessionalList";
import AddProfessional from "./pages/admin/professionals/AddProfessional";
import ProfessionalDetails from "./pages/admin/professionals/ProfessionalDetails";
import EditProfessional from "./pages/admin/professionals/EditProfessional";

import StaffList from "./pages/admin/staff/StaffList";
import AddStaff from "./pages/admin/staff/AddStaff";
import EditStaff from "./pages/admin/staff/EditStaff";
import StaffDetails from "./pages/admin/staff/StaffDetails";

import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";
function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route element={<ProtectedRoute />}>
        
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="professionals" element={<ProfessionalList />} />
          <Route path="professionals/add" element={<AddProfessional />} />
          <Route path="professionals/:userId" element={<ProfessionalDetails />}/>
          <Route path="professionals/:userId/edit" element={<EditProfessional />}/>
          // staff
          <Route path="staff" element={<StaffList />} />
          <Route path="staff/add" element={<AddStaff />} />
          <Route path="staff/:staffId/edit" element={<EditStaff />} />
          <Route path="staff/:staffId" element={<StaffDetails />} />
          
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;