import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/home/Home";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import SuperAdmin from "./pages/admin/SuperAdmin";
import CreateAdmin from "./pages/admin/CreateAdmin";
import CreateUser from "./pages/admin/CreateUser";
import AdminPanel from "./pages/admin/AdminPanel";
import UserPanel from "./pages/user/UserPanel";
import AddHandover from "./pages/handover/AddHandover";
import ViewHandover from "./pages/handover/ViewHandover";
import UpdateHandover from "./pages/handover/UpdateHandover";
import DeleteHandover from "./pages/handover/DeleteHandover";
import Reports from "./pages/reports/Reports";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/super-admin" element={<SuperAdmin />} />
        <Route path="/create-admin" element={<CreateAdmin />} />
        <Route path="/create-user" element={<CreateUser />} />
        <Route path="/admin-panel" element={<AdminPanel />} />
        <Route path="/user-panel" element={<UserPanel />} />
        <Route path="/add-handover" element={<AddHandover />} />
        <Route path="/view-handover" element={<ViewHandover />} />
        <Route path="/update-handover" element={<UpdateHandover />} />
        <Route path="/delete-handover" element={<DeleteHandover />} />
        <Route path="/reports" element={<Reports />} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;
