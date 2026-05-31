import { useState } from 'react';
import { Form, Button, Alert, Row, Col } from 'react-bootstrap';

const UserForm = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Name and email are required.');
      return;
    }

    try {
      await onSubmit(formData);
      setFormData({ name: '', email: '' });
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Failed to add user.');
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}
      <Row className="g-3">
        <Col md={6}>
          <Form.Group>
            <Form.Label>Name</Form.Label>
            <Form.Control
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              disabled={loading}
            />
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group>
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              disabled={loading}
            />
          </Form.Group>
        </Col>
      </Row>
      <Button type="submit" variant="primary" className="mt-3" disabled={loading}>
        {loading ? 'Adding…' : 'Add User'}
      </Button>
    </Form>
  );
};

export default UserForm;
