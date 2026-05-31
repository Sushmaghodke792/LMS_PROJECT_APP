import { useState } from 'react';
import { Container, Row, Col, Card, Alert } from 'react-bootstrap';
import PageHero from '../components/common/PageHero';
import ContactUsForm from '../components/contact/ContactUsForm';
import { submitContact } from '../services/contactService';

const Contact = () => {
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (data) => {
    setSubmitting(true);
    setSubmitError('');

    try {
      await submitContact(data);
    } catch (err) {
      const message =
        err.response?.data?.error ||
        'Failed to save contact. Ensure MySQL is running and lms_portal.ContactUs exists.';
      setSubmitError(message);
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="Send us your details — saved to MySQL (lms_portal.ContactUs)."
      />
      <Container className="pb-5">
        <Row className="g-4">
          <Col lg={5}>
            <Card className="h-100 border-0 shadow-sm contact-info-card">
              <Card.Body className="p-4">
                <h5>Get in Touch</h5>
                <p className="text-muted">
                  Email: support@aiskills4you.com
                  <br />
                  Phone: +1 (800) 555-0199
                  <br />
                  Hours: Mon–Fri, 9 AM – 6 PM
                </p>
                <hr />
                <h6>Office</h6>
                <p className="text-muted mb-0">
                  123 Learning Lane
                  <br />
                  Tech City, TC 10001
                </p>
              </Card.Body>
            </Card>
          </Col>
          <Col lg={7}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-4 p-md-5">
                <h5 className="fw-semibold mb-3">Contact Us Form</h5>
                <p className="text-muted small mb-4">
                  Submissions are stored in MySQL via POST /api/contact.
                </p>
                {submitError && (
                  <Alert variant="danger" dismissible onClose={() => setSubmitError('')}>
                    {submitError}
                  </Alert>
                )}
                <ContactUsForm
                  onSubmit={handleSubmit}
                  submitting={submitting}
                />
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Contact;
