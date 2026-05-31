import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="lms-footer mt-auto py-4">
    <Container>
      <Row className="gy-3 align-items-center">
        <Col md={6}>
          <h5 className="text-white mb-1">AI Skills 4 You</h5>
          <p className="text-white-50 mb-0 small">
            Comprehensive training in MEAN, MERN, and DevOps.
          </p>
        </Col>
        <Col md={6} className="text-md-end">
          <div className="footer-links">
            <Link to="/courses">Courses</Link>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <p className="text-white-50 mb-0 small mt-2">
            &copy; {new Date().getFullYear()} AI Skills 4 You. All rights reserved.
          </p>
        </Col>
      </Row>
    </Container>
  </footer>
);

export default Footer;
