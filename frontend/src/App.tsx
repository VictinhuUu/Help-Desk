import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import TicketsPage from "./pages/TicketsPage";
import TicketDetailPage from "./pages/TicketDetailPage";
import NewTicketPage from "./pages/NewTicketPage";
import ProfilePage from "./pages/ProfilePage";
import UsersPage from "./pages/admin/UsersPage";
import CategoriesPage from "./pages/admin/CategoriesPage";
import DepartmentsPage from "./pages/admin/DepartmentsPage";
import ReportsPage from "./pages/ReportsPage";
import AppLayout from "./layouts/AppLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="/app" element={<Navigate to="/app/dashboard" replace />} />
        <Route path="/app/dashboard" element={<DashboardPage />} />
        <Route path="/app/tickets" element={<TicketsPage />} />
        <Route path="/app/tickets/new" element={<NewTicketPage />} />
        <Route path="/app/tickets/:id" element={<TicketDetailPage />} />
        <Route path="/app/profile" element={<ProfilePage />} />
        <Route path="/app/reports" element={<ReportsPage />} />
        <Route path="/app/admin/users" element={<ProtectedRoute roles={["ADMIN"]}><UsersPage /></ProtectedRoute>} />
        <Route path="/app/admin/categories" element={<ProtectedRoute roles={["ADMIN"]}><CategoriesPage /></ProtectedRoute>} />
        <Route path="/app/admin/departments" element={<ProtectedRoute roles={["ADMIN"]}><DepartmentsPage /></ProtectedRoute>} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
