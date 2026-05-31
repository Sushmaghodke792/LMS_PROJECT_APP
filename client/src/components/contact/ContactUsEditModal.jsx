import { useEffect, useState } from 'react';
import { Modal, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import {
  CONTACT_INITIAL_VALUES,
  validateContactField,
  validateContactForm,
} from '../../utils/contactValidation';

const ContactUsEditModal = ({ contact, show, onHide, onSave, loading }) => {
  const [formData, setFormData] = useState(CONTACT_INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (contact) {
      setFormData({
        name: contact.name || '',
        designation: contact.designation || '',
        location: contact.location || '',
        email: contact.email || '',
        phone: contact.phone || '',
      });
      setErrors({});
      setSubmitError('');
    }
  }, [contact]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateContactField(name, value) }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setErrors((prev) => ({ ...prev, [name]: validateContactField(name, value) }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    try {
      await onSave(contact.id, formData);
      onHide();
    } catch (err) {
      setSubmitError(err.response?.data?.error || 'Failed to update contact.');
    }
  };

  const emailValid = formData.email && !errors.email;

  return (
    <Modal show={show} onHide={onHide} centered size="lg" backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>Edit Contact #{contact?.id}</Modal.Title>
      </Modal.Header>
      <Form noValidate onSubmit={handleSubmit}>
        <Modal.Body>
          {submitError && <Alert variant="danger">{submitError}</Alert>}
          <Row className="g-3">
            <Col xs={12} md={6}>
              <Form.Group controlId="edit-contact-name">
                <Form.Label className="fw-semibold">Name</Form.Label>
                <Form.Control
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={Boolean(errors.name)}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col xs={12} md={6}>
              <Form.Group controlId="edit-contact-designation">
                <Form.Label className="fw-semibold">Designation</Form.Label>
                <Form.Control
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={Boolean(errors.designation)}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">{errors.designation}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col xs={12} md={6}>
              <Form.Group controlId="edit-contact-location">
                <Form.Label className="fw-semibold">Location</Form.Label>
                <Form.Control
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={Boolean(errors.location)}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">{errors.location}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col xs={12} md={6}>
              <Form.Group controlId="edit-contact-email">
                <Form.Label className="fw-semibold">Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={Boolean(errors.email)}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                {emailValid && (
                  <Form.Text>
                    <a
                      href={`mailto:${encodeURIComponent(formData.email)}`}
                      className="contact-email-link"
                    >
                      Open in mail client
                    </a>
                  </Form.Text>
                )}
              </Form.Group>
            </Col>
            <Col xs={12}>
              <Form.Group controlId="edit-contact-phone">
                <Form.Label className="fw-semibold">Phone</Form.Label>
                <Form.Control
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  isInvalid={Boolean(errors.phone)}
                  disabled={loading}
                />
                <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onHide} disabled={loading}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={loading}>
            {loading ? 'Saving…' : 'Save Changes'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default ContactUsEditModal;
