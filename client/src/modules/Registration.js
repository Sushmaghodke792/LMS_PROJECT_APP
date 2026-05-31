import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
  Card,
} from 'react-bootstrap';
import PageHero from '../components/common/PageHero';
import { useAuth } from '../context/AuthContext';

const USER_TYPES = [
  { value: 'student', label: 'Student', description: 'Browse, purchase and subscribe to courses' },
  { value: 'faculty', label: 'Faculty', description: 'Manage students and create courses' },
  { value: 'admin', label: 'Admin', description: 'Full system and user management' },
];

const DASHBOARD_PATHS = {
  student: '/dashboard/student',
  faculty: '/dashboard/faculty',
  admin: '/dashboard/admin',
};

const DEFAULT_PASSWORDS = {
  student: 'student123',
  faculty: 'faculty123',
  admin: 'admin123',
};

const Registration = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    userType: 'student',
    courseInterest: 'MERN',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.firstName || !formData.lastName || !formData.email) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      const user = await register(formData);
      setSuccess(`Registration successful! Redirecting to ${formData.userType} dashboard...`);
      setTimeout(() => navigate(DASHBOARD_PATHS[user.role]), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    }
  };

  const roleLabel = formData.userType.charAt(0).toUpperCase() + formData.userType.slice(1);

  return (
    <>
      <PageHero
        title="Registration"
        subtitle="Create your account — select Student, Faculty, or Admin user type."
      />
      <Container className="pb-5">
        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="shadow-sm border-0">
              <Card.Body className="p-4">
                {error && <Alert variant="danger">{error}</Alert>}
                {success && <Alert variant="success">{success}</Alert>}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-4">
                    <Form.Label className="fw-semibold">User Type *</Form.Label>
                    <Row xs={1} md={3} className="g-2">
                      {USER_TYPES.map((type) => (
                        <Col key={type.value}>
                          <div
                            className={`user-type-card p-3 h-100 ${
                              formData.userType === type.value ? 'selected' : ''
                            }`}
                            onClick={() =>
                              setFormData((prev) => ({ ...prev, userType: type.value }))
                            }
                            role="button"
                          >
                            <Form.Check
                              type="radio"
                              name="userType"
                              id={`type-${type.value}`}
                              label={type.label}
                              value={type.value}
                              checked={formData.userType === type.value}
                              onChange={handleChange}
                            />
                            <small className="text-muted d-block mt-1">{type.description}</small>
                          </div>
                        </Col>
                      ))}
                    </Row>
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>User ID</Form.Label>
                    <Form.Control
                      name="userId"
                      value={formData.userId}
                      onChange={handleChange}
                      placeholder={`e.g. ${formData.userType === 'student' ? 'STU007' : formData.userType === 'faculty' ? 'FAC002' : 'ADM002'}`}
                    />
                    <Form.Text className="text-muted">Leave blank to auto-generate</Form.Text>
                  </Form.Group>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>First Name *</Form.Label>
                        <Form.Control name="firstName" value={formData.firstName} onChange={handleChange} required />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Last Name *</Form.Label>
                        <Form.Control name="lastName" value={formData.lastName} onChange={handleChange} required />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label>Email *</Form.Label>
                    <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required />
                  </Form.Group>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control type="tel" name="phone" value={formData.phone} onChange={handleChange} />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder={`Default: ${DEFAULT_PASSWORDS[formData.userType]}`}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  {formData.userType === 'student' && (
                    <Form.Group className="mb-4">
                      <Form.Label>Course Interest</Form.Label>
                      <Form.Select name="courseInterest" value={formData.courseInterest} onChange={handleChange}>
                        <option value="MEAN">MEAN Stack</option>
                        <option value="MERN">MERN Stack</option>
                        <option value="DevOps">DevOps</option>
                      </Form.Select>
                    </Form.Group>
                  )}
                  <Button type="submit" variant="primary" className="w-100">
                    Register as {roleLabel}
                  </Button>
                  <p className="text-center mt-3 mb-0 small text-muted">
                    Already have an account? <Link to="/sign-in">Sign In here</Link>
                  </p>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Registration;
