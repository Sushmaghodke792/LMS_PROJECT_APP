import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import ProtectedRoute from '../components/auth/ProtectedRoute';
import Home from '../pages/Home';
import Courses from '../pages/Courses';
import Registration from '../pages/Registration';
import ExternalData from '../pages/ExternalData';
import FAQ from '../pages/FAQ';
import Subscription from '../pages/Subscription';
import Contact from '../pages/Contact';
import SignIn from '../pages/SignIn';
import StudentDashboard from '../pages/dashboard/StudentDashboard';
import FacultyDashboard from '../pages/dashboard/FacultyDashboard';
import AdminDashboard from '../pages/dashboard/AdminDashboard';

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
