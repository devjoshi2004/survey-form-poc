import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { LOGIN_ROUTER } from '../constant/routerConstant';

interface ProtectedRouteProps {
  isAuthenticated: boolean;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ isAuthenticated }) => {
  if (!isAuthenticated) {
    return <Navigate to={LOGIN_ROUTER} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
