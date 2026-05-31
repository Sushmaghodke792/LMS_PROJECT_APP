import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';

const SignInForm = ({ onSubmit, error }) => {
  const [formData, setFormData] = useState({ userId: '', password: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <Row className="g-0 signin-wrapper shadow-sm rounded overflow-hidden">
      <Col lg={5} className="signin-brand d-none d-lg-flex flex-column justify-content-center p-4 text-white">
        <h2 className="fw-bold mb-3">AI Skills 4 You</h2>
        <p className="mb-4">
          Sign in to access your role-based dashboard — Student, Faculty, or Admin.
        </p>
        <ul className="signin-features list-unstyled mb-0">
          <li>Track learning progress</li>
          <li>Manage courses and users</li>
          <li>Secure SPA authentication</li>
        </ul>
      </Col>
      <Col lg={7}>
        <Card className="border-0 h-100">
          <Card.Body className="p-4 p-md-5">
            <h3 className="fw-bold mb-1 d-lg-none">Sign In</h3>
            <p className="text-muted mb-4 d-lg-none">
              Access your dashboard with User ID and password.
            </p>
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
              <Button type="submit" variant="primary" className="w-100 py-2">
                Sign In
              </Button>
            </Form>
            <p className="text-center mt-3 mb-2 small text-muted">
              <Link to="/registration">New User? Sign Up Here</Link>
            </p>
            <Alert variant="info" className="small mb-0 mt-3">
              <strong>Demo:</strong> STU001/student123 · FAC001/faculty123 · ADM001/admin123
            </Alert>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default SignInForm;
