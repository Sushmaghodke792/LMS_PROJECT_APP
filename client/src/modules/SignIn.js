import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import SignInForm from '../components/auth/SignInForm';
import { useAuth } from '../context/AuthContext';

const dashboardPaths = {
  student: '/dashboard/student',
  faculty: '/dashboard/faculty',
  admin: '/dashboard/admin',
};

const SignIn = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (formData) => {
    setError('');

    try {
      const user = await login(formData.userId, formData.password);
      navigate(dashboardPaths[user.role]);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Sign in failed.');
    }
  };

  return (
    <Container className="py-5">
      <SignInForm onSubmit={handleSubmit} error={error} />
    </Container>
  );
};

export default SignIn;
