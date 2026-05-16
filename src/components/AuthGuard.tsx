import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { authService } from "@/services/authService";
import type { UserRole } from "@/types";

interface AuthGuardProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
}

const AuthGuard = ({ children, allowedRoles }: AuthGuardProps) => {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }
  
  if (allowedRoles && allowedRoles.length > 0) {
    const userRole = authService.getRole();
    if (!userRole || !allowedRoles.includes(userRole)) {
      // Redirect to valid route based on role
      if (userRole === "SUPER_ADMIN" || (userRole as any) === "ADMIN") return <Navigate to="/admin/dashboard" replace />;
      if (userRole === "DOCTOR") return <Navigate to="/doctor/dashboard" replace />;
      return <Navigate to="/admin/register" replace />;
    }
  }

  return <>{children}</>;
};

export default AuthGuard;
