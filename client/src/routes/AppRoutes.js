import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import Home from '../modules/Home';
import Courses from '../modules/Courses';
import Registration from '../modules/Registration';
import ExternalData from '../modules/ExternalData';
import FAQ from '../modules/FAQ';
import Subscription from '../modules/Subscription';
import Contact from '../modules/Contact';
import Users from '../modules/Users';
import SignIn from '../modules/SignIn';
import StudentDashboard from '../modules/dashboard/StudentDashboard';
import FacultyDashboard from '../modules/dashboard/FacultyDashboard';
import AdminDashboard from '../modules/dashboard/AdminDashboard';

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Home />} />
      <Route path="courses" element={<Courses />} />
      <Route path="registration" element={<Registration />} />
      <Route path="external-data" element={<ExternalData />} />
      <Route path="faq" element={<FAQ />} />
      <Route path="subscription" element={<Subscription />} />
      <Route path="contact" element={<Contact />} />
      <Route path="users" element={<Users />} />
      <Route path="sign-in" element={<SignIn />} />
      <Route
        path="dashboard/student"
        element={
          <ProtectedRoute allowedRoles={['student']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="dashboard/faculty"
        element={
          <ProtectedRoute allowedRoles={['faculty']}>
            <FacultyDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="dashboard/admin"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Route>
  </Routes>
);

export default AppRoutes;
