import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import PageHero from '../components/common/PageHero';
import { useAuth } from '../context/AuthContext';

const dashboardPaths = {
  student: '/dashboard/student',
  faculty: '/dashboard/faculty',
  admin: '/dashboard/admin',
};

const SignIn = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ userId: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    try {
      const user = await login(formData.userId, formData.password);
      navigate(dashboardPaths[user.role]);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Sign in failed.');
    }
  };

  return (
    <>
      <PageHero
        title="Sign In"
        subtitle="Access your role-based dashboard with secure authentication."
      />
      <Container className="pb-5">
        <Row className="justify-content-center">
          <Col lg={5}>
            <Card className="shadow-sm border-0">
              <Card.Body className="p-4">
                {error && <Alert variant="danger">{error}</Alert>}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3" controlId="userId">
                    <Form.Label>User ID</Form.Label>
                    <Form.Control
                      name="userId"
                      value={formData.userId}
                      onChange={handleChange}
                      placeholder="e.g. STU001"
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-4" controlId="password">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      required
                    />
                  </Form.Group>
                  <Button type="submit" variant="primary" className="w-100">
                    Sign In
                  </Button>
                </Form>
                <p className="text-center mt-3 mb-2 small text-muted">
                  <Link to="/registration">New User? Sign Here</Link>
                </p>
                <Alert variant="info" className="small mb-0 mt-3">
                  Demo accounts: STU001 / student123, FAC001 / faculty123, ADM001 / admin123
                </Alert>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default SignIn;
