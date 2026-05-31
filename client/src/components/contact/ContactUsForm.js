import { useState } from 'react';
import { Row, Col, Form, Button, Alert } from 'react-bootstrap';
import {
  CONTACT_INITIAL_VALUES,
  validateContactField,
  validateContactForm,
} from '../../utils/contactValidation';

const FIELD_CONFIG = [
  { name: 'name', label: 'Name', type: 'text', placeholder: 'Your full name', col: { xs: 12, md: 6 } },
  {
    name: 'designation',
    label: 'Designation',
    type: 'text',
    placeholder: 'e.g. Software Engineer',
    col: { xs: 12, md: 6 },
  },
  {
    name: 'location',
    label: 'Location',
    type: 'text',
    placeholder: 'City, State or Country',
    col: { xs: 12, md: 6 },
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'you@example.com',
    col: { xs: 12, md: 6 },
  },
  {
    name: 'phone',
    label: 'Phone',
    type: 'tel',
    placeholder: '+1 (555) 123-4567',
    col: { xs: 12 },
  },
];

const ContactUsForm = ({ onSubmit, submitting = false }) => {
  const [formData, setFormData] = useState(CONTACT_INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateContactField(name, value),
      }));
    }
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({
      ...prev,
      [name]: validateContactField(name, value),
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitted(false);

    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);
    setTouched(
      Object.keys(CONTACT_INITIAL_VALUES).reduce((acc, key) => {
        acc[key] = true;
        return acc;
      }, {})
    );

    if (Object.keys(validationErrors).length > 0) return;

    try {
      await onSubmit?.(formData);
      setSubmitted(true);
      setFormData(CONTACT_INITIAL_VALUES);
      setTouched({});
      setErrors({});
    } catch {
      /* parent shows API error */
    }
  };

  return (
    <>
      {submitted && (
        <Alert variant="success">
          Thank you! Your contact details have been saved to the database.
        </Alert>
      )}
      <Form noValidate onSubmit={handleSubmit} className="contact-us-form">
        <Row className="g-3">
          {FIELD_CONFIG.map((field) => (
            <Col key={field.name} {...field.col}>
              <Form.Group controlId={`contact-${field.name}`}>
                <Form.Label className="fw-semibold">
                  {field.label} <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={field.placeholder}
                  isInvalid={Boolean(touched[field.name] && errors[field.name])}
                />
                <Form.Control.Feedback type="invalid">
                  {errors[field.name]}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          ))}
        </Row>
        <Button
          type="submit"
          variant="primary"
          className="w-100 w-md-auto mt-2 px-5 py-2"
          disabled={submitting}
        >
          {submitting ? 'Submitting…' : 'Submit'}
        </Button>
      </Form>
    </>
  );
};

export default ContactUsForm;
