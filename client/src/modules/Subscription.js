import { useState } from 'react';
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Alert,
  Card,
  ListGroup,
} from 'react-bootstrap';
import PageHero from '../components/common/PageHero';

const PLANS = [
  {
    id: 'basic',
    name: 'Basic Track',
    price: '$49/mo',
    features: ['1 course access', 'Student dashboard', 'Email support'],
  },
  {
    id: 'pro',
    name: 'Pro Track',
    price: '$99/mo',
    features: ['All courses', 'Assignment submissions', 'Priority support'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    features: ['Team management', 'Faculty tools', 'Payment gateway config'],
  },
];

const Subscription = () => {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [formData, setFormData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    paymentMethod: 'credit',
  });
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage(
      `Subscription request submitted for ${selectedPlan} plan via ${formData.paymentMethod}. Payment gateway hooks ready for PayPal/RBI integration.`
    );
  };

  return (
    <>
      <PageHero
        title="Subscription & Payment"
        subtitle="Choose a plan and process payments through integrated gateway hooks."
      />
      <Container className="pb-5">
        <Row className="g-4 mb-4">
          {PLANS.map((plan) => (
            <Col md={4} key={plan.id}>
              <Card
                className={`h-100 plan-card border-0 shadow-sm ${
                  selectedPlan === plan.id ? 'plan-selected' : ''
                }`}
                onClick={() => setSelectedPlan(plan.id)}
                role="button"
              >
                <Card.Body>
                  <Card.Title>{plan.name}</Card.Title>
                  <h3 className="text-primary">{plan.price}</h3>
                  <ListGroup variant="flush">
                    {plan.features.map((feature) => (
                      <ListGroup.Item key={feature} className="px-0 border-0">
                        &#10003; {feature}
                      </ListGroup.Item>
                    ))}
                  </ListGroup>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="shadow-sm border-0">
              <Card.Body className="p-4">
                {message && <Alert variant="success">{message}</Alert>}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label>Payment Method</Form.Label>
                    <Form.Select
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleChange}
                    >
                      <option value="credit">Credit Card</option>
                      <option value="paypal">PayPal</option>
                      <option value="rbi">RBI Corporate Channel</option>
                    </Form.Select>
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Card Number</Form.Label>
                    <Form.Control
                      name="cardNumber"
                      placeholder="4242 4242 4242 4242"
                      value={formData.cardNumber}
                      onChange={handleChange}
                    />
                  </Form.Group>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Expiry</Form.Label>
                        <Form.Control
                          name="expiry"
                          placeholder="MM/YY"
                          value={formData.expiry}
                          onChange={handleChange}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>CVV</Form.Label>
                        <Form.Control
                          name="cvv"
                          placeholder="123"
                          value={formData.cvv}
                          onChange={handleChange}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Button type="submit" variant="primary" className="w-100">
                    Subscribe to {selectedPlan.charAt(0).toUpperCase() + selectedPlan.slice(1)} Plan
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default Subscription;
