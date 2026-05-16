import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ErrorBoundary from "./components/ErrorBoundary";
import Index from "./pages/Index";
import Register from "./pages/Register";
import QueueStatus from "./pages/QueueStatus";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminPatients from "./pages/AdminPatients";
import AdminDoctors from "./pages/AdminDoctors";
import AdminAuditLogs from "./pages/AdminAuditLogs";
import DoctorMyQueue from "./pages/DoctorMyQueue";
import QueueMonitor from "./pages/QueueMonitor";
import AdminRegister from "./pages/AdminRegister";
import AdminUserRegister from "./pages/AdminUserRegister";
import AuthGuard from "./components/AuthGuard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/register" element={<Register />} />
            <Route path="/queue" element={<QueueStatus />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin/dashboard"
              element={<AuthGuard allowedRoles={["SUPER_ADMIN"]}><AdminDashboard /></AuthGuard>}
            />
            <Route
              path="/admin/patients"
              element={<AuthGuard allowedRoles={["SUPER_ADMIN"]}><AdminPatients /></AuthGuard>}
            />
            <Route
              path="/admin/doctors"
              element={<AuthGuard allowedRoles={["SUPER_ADMIN"]}><AdminDoctors /></AuthGuard>}
            />
            <Route
              path="/admin/audit-logs"
              element={<AuthGuard allowedRoles={["SUPER_ADMIN"]}><AdminAuditLogs /></AuthGuard>}
            />
            <Route
              path="/doctor/dashboard"
              element={<AuthGuard allowedRoles={["DOCTOR"]}><DoctorMyQueue /></AuthGuard>}
            />
            <Route
              path="/admin/my-queue"
              element={<AuthGuard allowedRoles={["DOCTOR", "SUPER_ADMIN"]}><DoctorMyQueue /></AuthGuard>}
            />
            <Route
              path="/admin/queue-monitor"
              element={<AuthGuard allowedRoles={["RECEPTIONIST", "SUPER_ADMIN"]}><QueueMonitor /></AuthGuard>}
            />
            <Route
              path="/admin/register"
              element={<AuthGuard allowedRoles={["RECEPTIONIST", "SUPER_ADMIN"]}><AdminRegister /></AuthGuard>}
            />
            <Route
              path="/admin/user-register"
              element={<AuthGuard allowedRoles={["SUPER_ADMIN"]}><AdminUserRegister /></AuthGuard>}
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
