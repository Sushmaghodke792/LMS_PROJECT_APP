import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const dashboardPaths = {
  student: '/dashboard/student',
  faculty: '/dashboard/faculty',
  admin: '/dashboard/admin',
};

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/sign-in" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={dashboardPaths[user.role] || '/'} replace />;
  }

  return children;
};

export default ProtectedRoute;
